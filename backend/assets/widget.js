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
}, Xu = Object.prototype.hasOwnProperty, We = (e, t) => Xu.call(e, t), pe = Array.isArray, cs = (e) => nr(e) === "[object Map]", Rl = (e) => nr(e) === "[object Set]", _e = (e) => typeof e == "function", pt = (e) => typeof e == "string", Fn = (e) => typeof e == "symbol", ot = (e) => e !== null && typeof e == "object", Il = (e) => (ot(e) || _e(e)) && _e(e.then) && _e(e.catch), Ll = Object.prototype.toString, nr = (e) => Ll.call(e), Zu = (e) => nr(e).slice(8, -1), Ol = (e) => nr(e) === "[object Object]", Ao = (e) => pt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Vs = /* @__PURE__ */ wo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), sr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Ju = /-(\w)/g, Pn = sr(
  (e) => e.replace(Ju, (t, n) => n ? n.toUpperCase() : "")
), Qu = /\B([A-Z])/g, $n = sr(
  (e) => e.replace(Qu, "-$1").toLowerCase()
), Nl = sr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ir = sr(
  (e) => e ? `on${Nl(e)}` : ""
), On = (e, t) => !Object.is(e, t), Ii = (e, ...t) => {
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
function be(e) {
  if (pe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = pt(s) ? sf(s) : be(s);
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
function Fe(e) {
  let t = "";
  if (pt(e))
    t = e;
  else if (pe(e))
    for (let n = 0; n < e.length; n++) {
      const s = Fe(e[n]);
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
const Ml = (e) => !!(e && e.__v_isRef === !0), te = (e) => pt(e) ? e : e == null ? "" : pe(e) || ot(e) && (e.toString === Ll || !_e(e.toString)) ? Ml(e) ? te(e.value) : JSON.stringify(e, Dl, 2) : String(e), Dl = (e, t) => Ml(t) ? Dl(e, t.value) : cs(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Lr(s, r) + " =>"] = i, n),
    {}
  )
} : Rl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Lr(n))
} : Fn(t) ? Lr(t) : ot(t) && !pe(t) && !Ol(t) ? String(t) : t, Lr = (e, t = "") => {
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
class Fl {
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
        (_ === "length" || _ === ti || !Fn(_) && _ >= f) && a(w);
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
  const t = He(e);
  return t === e ? t : (St(t, "iterate", ti), Yt(e) ? t : t.map(At));
}
function rr(e) {
  return St(e = He(e), "iterate", ti), e;
}
const ff = {
  __proto__: null,
  [Symbol.iterator]() {
    return Nr(this, Symbol.iterator, At);
  },
  concat(...e) {
    return rs(this).concat(
      ...e.map((t) => pe(t) ? rs(t) : t)
    );
  },
  entries() {
    return Nr(this, "entries", (e) => (e[1] = At(e[1]), e));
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
    return Is(this, "pop");
  },
  push(...e) {
    return Is(this, "push", e);
  },
  reduce(e, ...t) {
    return Ia(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ia(this, "reduceRight", e, t);
  },
  shift() {
    return Is(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return mn(this, "some", e, t, void 0, arguments);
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
    return Nr(this, "values", At);
  }
};
function Nr(e, t, n) {
  const s = rr(e), i = s[t]();
  return s !== e && !Yt(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.value && (r.value = n(r.value)), r;
  }), i;
}
const hf = Array.prototype;
function mn(e, t, n, s, i, r) {
  const o = rr(e), a = o !== e && !Yt(e), l = o[t];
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
function Ia(e, t, n, s) {
  const i = rr(e);
  let r = n;
  return i !== e && (Yt(e) ? n.length > 3 && (r = function(o, a, l) {
    return n.call(this, o, a, l, e);
  }) : r = function(o, a, l) {
    return n.call(this, o, At(a), l, e);
  }), i[t](r, ...s);
}
function Pr(e, t, n) {
  const s = He(e);
  St(s, "iterate", ti);
  const i = s[t](...n);
  return (i === -1 || i === !1) && Lo(n[0]) ? (n[0] = He(n[0]), s[t](...n)) : i;
}
function Is(e, t, n = []) {
  An(), To();
  const s = He(e)[t].apply(e, n);
  return So(), Tn(), s;
}
const df = /* @__PURE__ */ wo("__proto__,__v_isRef,__isVue"), jl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Fn)
);
function pf(e) {
  Fn(e) || (e = String(e));
  const t = He(this);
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
    return (Fn(n) ? jl.has(n) : df(n)) || (i || St(t, "get", n), r) ? a : Et(a) ? o && Ao(n) ? a : a.value : ot(a) ? i ? Zl(a) : or(a) : a;
  }
}
class Kl extends Vl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    if (!this._isShallow) {
      const l = Mn(r);
      if (!Yt(s) && !Mn(s) && (r = He(r), s = He(s)), !pe(t) && Et(r) && !Et(s))
        return l ? !1 : (r.value = s, !0);
    }
    const o = pe(t) && Ao(n) ? Number(n) < t.length : We(t, n), a = Reflect.set(
      t,
      n,
      s,
      Et(t) ? t : i
    );
    return t === He(i) && (o ? On(s, r) && bn(t, "set", n, s) : bn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = We(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && bn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Fn(n) || !jl.has(n)) && St(t, "has", n), s;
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
    const i = this.__v_raw, r = He(i), o = cs(r), a = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = i[e](...s), f = n ? no : t ? Wi : At;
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
      const r = this.__v_raw, o = He(r), a = He(i);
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
      return !e && St(He(i), "iterate", Zn), Reflect.get(i, "size", i);
    },
    has(i) {
      const r = this.__v_raw, o = He(r), a = He(i);
      return e || (On(i, a) && St(o, "has", i), St(o, "has", a)), i === a ? r.has(i) : r.has(i) || r.has(a);
    },
    forEach(i, r) {
      const o = this, a = o.__v_raw, l = He(a), d = t ? no : e ? Wi : At;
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
        !t && !Yt(i) && !Mn(i) && (i = He(i));
        const r = He(this);
        return ki(r).has.call(r, i) || (r.add(i), bn(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Yt(r) && !Mn(r) && (r = He(r));
        const o = He(this), { has: a, get: l } = ki(o);
        let d = a.call(o, i);
        d || (i = He(i), d = a.call(o, i));
        const f = l.call(o, i);
        return o.set(i, r), d ? On(r, f) && bn(o, "set", i, r) : bn(o, "add", i, r), this;
      },
      delete(i) {
        const r = He(this), { has: o, get: a } = ki(r);
        let l = o.call(r, i);
        l || (i = He(i), l = o.call(r, i)), a && a.call(r, i);
        const d = r.delete(i);
        return l && bn(r, "delete", i, void 0), d;
      },
      clear() {
        const i = He(this), r = i.size !== 0, o = i.clear();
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
    We(n, i) && i in s ? n : s,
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
  return Mn(e) ? e : Io(
    e,
    !1,
    mf,
    wf,
    Gl
  );
}
function Ef(e) {
  return Io(
    e,
    !1,
    yf,
    kf,
    Yl
  );
}
function Zl(e) {
  return Io(
    e,
    !0,
    _f,
    xf,
    Xl
  );
}
function Io(e, t, n, s, i) {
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
  return Mn(e) ? us(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Mn(e) {
  return !!(e && e.__v_isReadonly);
}
function Yt(e) {
  return !!(e && e.__v_isShallow);
}
function Lo(e) {
  return e ? !!e.__v_raw : !1;
}
function He(e) {
  const t = e && e.__v_raw;
  return t ? He(t) : e;
}
function Cf(e) {
  return !We(e, "__v_skip") && Object.isExtensible(e) && Zr(e, "__v_skip", !0), e;
}
const At = (e) => ot(e) ? or(e) : e, Wi = (e) => ot(e) ? Zl(e) : e;
function Et(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function oe(e) {
  return Rf(e, !1);
}
function Rf(e, t) {
  return Et(e) ? e : new If(e, t);
}
class If {
  constructor(t, n) {
    this.dep = new Co(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : He(t), this._value = n ? t : At(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Yt(t) || Mn(t);
    t = s ? t : He(t), On(t, n) && (this._rawValue = t, this._value = s ? t : At(t), this.dep.trigger());
  }
}
function E(e) {
  return Et(e) ? e.value : e;
}
const Lf = {
  get: (e, t, n) => t === "__v_raw" ? e : E(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return Et(i) && !Et(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Jl(e) {
  return us(e) ? e : new Proxy(e, Lf);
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
function Nf(e, t, n = !1) {
  let s, i;
  return _e(e) ? s = e : (s = e.get, i = e.set), new Of(s, i, n);
}
const Ai = {}, ji = /* @__PURE__ */ new WeakMap();
let Yn;
function Pf(e, t = !1, n = Yn) {
  if (n) {
    let s = ji.get(n);
    s || ji.set(n, s = []), s.push(e);
  }
}
function Mf(e, t, n = et) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: a, call: l } = n, d = (S) => i ? S : Yt(S) || i === !1 || i === 0 ? wn(S, 1) : wn(S);
  let f, w, _, M, D = !1, G = !1;
  if (Et(e) ? (w = () => e.value, D = Yt(e)) : us(e) ? (w = () => d(e), D = !0) : pe(e) ? (G = !0, D = e.some((S) => us(S) || Yt(S)), w = () => e.map((S) => {
    if (Et(S))
      return S.value;
    if (us(S))
      return d(S);
    if (_e(S))
      return l ? l(S, 2) : S();
  })) : _e(e) ? t ? w = l ? () => l(e, 2) : e : w = () => {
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
      return l ? l(e, 3, [M]) : e(M);
    } finally {
      Yn = S;
    }
  } : w = un, t && i) {
    const S = w, R = i === !0 ? 1 / 0 : i;
    w = () => wn(S(), R);
  }
  const De = lf(), he = () => {
    f.stop(), De && De.active && xo(De.effects, f);
  };
  if (r && t) {
    const S = t;
    t = (...R) => {
      S(...R), he();
    };
  }
  let me = G ? new Array(e.length).fill(Ai) : Ai;
  const we = (S) => {
    if (!(!(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const R = f.run();
        if (i || D || (G ? R.some((V, Y) => On(V, me[Y])) : On(R, me))) {
          _ && _();
          const V = Yn;
          Yn = f;
          try {
            const Y = [
              R,
              // pass undefined as the old value when it's changed for the first time
              me === Ai ? void 0 : G && me[0] === Ai ? [] : me,
              M
            ];
            me = R, l ? l(t, 3, Y) : (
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
  return a && a(we), f = new Fl(w), f.scheduler = o ? () => o(we, !1) : we, M = (S) => Pf(S, !1, f), _ = f.onStop = () => {
    const S = ji.get(f);
    if (S) {
      if (l)
        l(S, 4);
      else
        for (const R of S) R();
      ji.delete(f);
    }
  }, t ? s ? we(!0) : me = f.run() : o ? o(we.bind(null, !0), !0) : f.run(), he.pause = f.pause.bind(f), he.resume = f.resume.bind(f), he.stop = he, he;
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
  if (_e(e)) {
    const i = oi(e, t, n, s);
    return i && Il(i) && i.catch((r) => {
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
  Df(e, n, i, s, o);
}
function Df(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ot = [];
let ln = -1;
const fs = [];
let In = null, os = 0;
const Ql = /* @__PURE__ */ Promise.resolve();
let Vi = null;
function hs(e) {
  const t = Vi || Ql;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ff(e) {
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
    !(e.flags & 2) && t >= ni(n) ? Ot.push(e) : Ot.splice(Ff(t), 0, e), e.flags |= 1, ec();
  }
}
function ec() {
  Vi || (Vi = Ql.then(nc));
}
function $f(e) {
  pe(e) ? fs.push(...e) : In && e.id === -1 ? In.splice(os + 1, 0, e) : e.flags & 1 || (fs.push(e), e.flags |= 1), ec();
}
function La(e, t, n = ln + 1) {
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
let Gt = null, sc = null;
function Ki(e) {
  const t = Gt;
  return Gt = e, sc = e && e.type.__scopeId || null, t;
}
function Bf(e, t = Gt, n) {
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
  if (Gt === null)
    return e;
  const n = hr(Gt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, a, l = et] = t[i];
    r && (_e(r) && (r = {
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
function No(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, No(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function ic(e, t) {
  return _e(e) ? (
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
      (D, G) => Ys(
        D,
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
  const r = s.shapeFlag & 4 ? hr(s.component) : s.el, o = i ? null : r, { i: a, r: l } = e, d = t && t.r, f = a.refs === et ? a.refs = {} : a.refs, w = a.setupState, _ = He(w), M = w === et ? () => !1 : (D) => We(_, D);
  if (d != null && d !== l && (pt(d) ? (f[d] = null, M(d) && (w[d] = null)) : Et(d) && (d.value = null)), _e(l))
    oi(l, a, 12, [o, f]);
  else {
    const D = pt(l), G = Et(l);
    if (D || G) {
      const De = () => {
        if (e.f) {
          const he = D ? M(l) ? w[l] : f[l] : l.value;
          i ? pe(he) && xo(he, r) : pe(he) ? he.includes(r) || he.push(r) : D ? (f[l] = [r], M(l) && (w[l] = f[l])) : (l.value = [r], e.k && (f[e.k] = l.value));
        } else D ? (f[l] = o, M(l) && (w[l] = o)) : G && (l.value = o, e.k && (f[e.k] = o));
      };
      o ? (De.id = -1, qt(De, n)) : De();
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
function ac(e, t, n = Nt) {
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
function lr(e, t, n = Nt, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      An();
      const a = li(n), l = dn(t, n, e, o);
      return a(), Tn(), l;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const Sn = (e) => (t, n = Nt) => {
  (!ii || e === "sp") && lr(e, (...s) => t(...s), n);
}, jf = Sn("bm"), cr = Sn("m"), Vf = Sn(
  "bu"
), Kf = Sn("u"), lc = Sn(
  "bum"
), ai = Sn("um"), Gf = Sn(
  "sp"
), Yf = Sn("rtg"), Xf = Sn("rtc");
function Zf(e, t = Nt) {
  lr("ec", e, t);
}
const Jf = Symbol.for("v-ndc");
function xt(e, t, n, s) {
  let i;
  const r = n, o = pe(e);
  if (o || pt(e)) {
    const a = o && us(e);
    let l = !1, d = !1;
    a && (l = !Yt(e), d = Mn(e), e = rr(e)), i = new Array(e.length);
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
const so = (e) => e ? Ic(e) ? hr(e) : so(e.parent) : null, Zs = (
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
), Mr = (e, t) => e !== et && !e.__isScriptSetup && We(e, t), Qf = {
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
        if (Mr(s, t))
          return o[t] = 1, s[t];
        if (i !== et && We(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && We(d, t)
        )
          return o[t] = 3, r[t];
        if (n !== et && We(n, t))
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
    if (n !== et && We(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      _ = l.config.globalProperties, We(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Mr(i, t) ? (i[t] = n, !0) : s !== et && We(s, t) ? (s[t] = n, !0) : We(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r }
  }, o) {
    let a;
    return !!n[o] || e !== et && We(e, o) || Mr(t, o) || (a = r[0]) && We(a, o) || We(s, o) || We(Zs, o) || We(i.config.globalProperties, o);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : We(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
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
  io = !1, t.beforeCreate && Na(t.beforeCreate, e, "bc");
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
    activated: G,
    deactivated: De,
    beforeDestroy: he,
    beforeUnmount: me,
    destroyed: we,
    unmounted: S,
    render: R,
    renderTracked: V,
    renderTriggered: Y,
    errorCaptured: Se,
    serverPrefetch: Ue,
    // public API
    expose: Ye,
    inheritAttrs: Re,
    // assets
    components: ye,
    directives: Ze,
    filters: tt
  } = t;
  if (d && th(d, s, null), o)
    for (const ge in o) {
      const le = o[ge];
      _e(le) && (s[ge] = le.bind(n));
    }
  if (i) {
    const ge = i.call(n, n);
    ot(ge) && (e.data = or(ge));
  }
  if (io = !0, r)
    for (const ge in r) {
      const le = r[ge], lt = _e(le) ? le.bind(n, n) : _e(le.get) ? le.get.bind(n, n) : un, st = !_e(le) && _e(le.set) ? le.set.bind(n) : un, ke = ue({
        get: lt,
        set: st
      });
      Object.defineProperty(s, ge, {
        enumerable: !0,
        configurable: !0,
        get: () => ke.value,
        set: (ve) => ke.value = ve
      });
    }
  if (a)
    for (const ge in a)
      cc(a[ge], s, n, ge);
  if (l) {
    const ge = _e(l) ? l.call(n) : l;
    Reflect.ownKeys(ge).forEach((le) => {
      ah(le, ge[le]);
    });
  }
  f && Na(f, e, "c");
  function fe(ge, le) {
    pe(le) ? le.forEach((lt) => ge(lt.bind(n))) : le && ge(le.bind(n));
  }
  if (fe(jf, w), fe(cr, _), fe(Vf, M), fe(Kf, D), fe(qf, G), fe(Hf, De), fe(Zf, Se), fe(Xf, V), fe(Yf, Y), fe(lc, me), fe(ai, S), fe(Gf, Ue), pe(Ye))
    if (Ye.length) {
      const ge = e.exposed || (e.exposed = {});
      Ye.forEach((le) => {
        Object.defineProperty(ge, le, {
          get: () => n[le],
          set: (lt) => n[le] = lt,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === un && (e.render = R), Re != null && (e.inheritAttrs = Re), ye && (e.components = ye), Ze && (e.directives = Ze), Ue && rc(e);
}
function th(e, t, n = un) {
  pe(e) && (e = ro(e));
  for (const s in e) {
    const i = e[s];
    let r;
    ot(i) ? "default" in i ? r = Li(
      i.from || s,
      i.default,
      !0
    ) : r = Li(i.from || s) : r = Li(i), Et(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function Na(e, t, n) {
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
    _e(r) && Kt(i, r);
  } else if (_e(e))
    Kt(i, e.bind(n));
  else if (ot(e))
    if (pe(e))
      e.forEach((r) => cc(r, t, n, s));
    else {
      const r = _e(e.handler) ? e.handler.bind(n) : t[e.handler];
      _e(r) && Kt(i, r, e);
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
  props: Ma,
  emits: Ma,
  // objects
  methods: Hs,
  computed: Hs,
  // lifecycle
  beforeCreate: Lt,
  created: Lt,
  beforeMount: Lt,
  mounted: Lt,
  beforeUpdate: Lt,
  updated: Lt,
  beforeDestroy: Lt,
  beforeUnmount: Lt,
  destroyed: Lt,
  unmounted: Lt,
  activated: Lt,
  deactivated: Lt,
  errorCaptured: Lt,
  serverPrefetch: Lt,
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
      _e(e) ? e.call(this, this) : e,
      _e(t) ? t.call(this, this) : t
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
function Lt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Hs(e, t) {
  return e ? Ct(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ma(e, t) {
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
    n[s] = Lt(e[s], t[s]);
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
    _e(s) || (s = Ct({}, s)), i != null && !ot(i) && (i = null);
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
        return o.has(f) || (f && _e(f.install) ? (o.add(f), f.install(d, ...w)) : _e(f) && (o.add(f), f(d, ...w))), d;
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
          return M.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(M, f, _), l = !0, d._container = f, f.__vue_app__ = d, hr(M.component);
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
  if (Nt) {
    let n = Nt.provides;
    const s = Nt.parent && Nt.parent.provides;
    s === n && (n = Nt.provides = Object.create(s)), n[e] = t;
  }
}
function Li(e, t, n = !1) {
  const s = Mh();
  if (s || ds) {
    let i = ds ? ds._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && _e(t) ? t.call(s && s.proxy) : t;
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
        if (ur(e.emitsOptions, _))
          continue;
        const M = t[_];
        if (l)
          if (We(r, _))
            M !== r[_] && (r[_] = M, d = !0);
          else {
            const D = Pn(_);
            i[D] = oo(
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
    gc(e, t, i, r) && (d = !0);
    let f;
    for (const w in a)
      (!t || // for camelCase
      !We(t, w) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = $n(w)) === w || !We(t, f))) && (l ? n && // for camelCase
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
        (!t || !We(t, w)) && (delete r[w], d = !0);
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
      i && We(i, f = Pn(l)) ? !r || !r.includes(f) ? n[f] = d : (a || (a = {}))[f] = d : ur(e.emitsOptions, l) || (!(l in s) || d !== s[l]) && (s[l] = d, o = !0);
    }
  if (r) {
    const l = He(n), d = a || et;
    for (let f = 0; f < r.length; f++) {
      const w = r[f];
      n[w] = oo(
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
function oo(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const a = We(o, "default");
    if (a && s === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && _e(l)) {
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
  if (!_e(e)) {
    const f = (w) => {
      l = !0;
      const [_, M] = mc(w, t, !0);
      Ct(o, _), M && a.push(...M);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !l)
    return ot(e) && s.set(e, ls), ls;
  if (pe(r))
    for (let f = 0; f < r.length; f++) {
      const w = Pn(r[f]);
      Da(w) && (o[w] = et);
    }
  else if (r)
    for (const f in r) {
      const w = Pn(f);
      if (Da(w)) {
        const _ = r[f], M = o[w] = pe(_) || _e(_) ? { type: _ } : Ct({}, _), D = M.type;
        let G = !1, De = !0;
        if (pe(D))
          for (let he = 0; he < D.length; ++he) {
            const me = D[he], we = _e(me) && me.name;
            if (we === "Boolean") {
              G = !0;
              break;
            } else we === "String" && (De = !1);
          }
        else
          G = _e(D) && D.name === "Boolean";
        M[
          0
          /* shouldCast */
        ] = G, M[
          1
          /* shouldCastTrue */
        ] = De, (G || We(M, "default")) && a.push(w);
      }
    }
  const d = [o, a];
  return ot(e) && s.set(e, d), d;
}
function Da(e) {
  return e[0] !== "$" && !Vs(e);
}
const Po = (e) => e === "_" || e === "__" || e === "_ctx" || e === "$stable", Mo = (e) => pe(e) ? e.map(cn) : [cn(e)], fh = (e, t, n) => {
  if (t._n)
    return t;
  const s = Bf((...i) => Mo(t(...i)), n);
  return s._c = !1, s;
}, _c = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Po(i)) continue;
    const r = e[i];
    if (_e(r))
      t[i] = fh(i, r, s);
    else if (r != null) {
      const o = Mo(r);
      t[i] = () => o;
    }
  }
}, yc = (e, t) => {
  const n = Mo(t);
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
    setScopeId: M = un,
    insertStaticContent: D
  } = e, G = (m, g, x, N = null, L = null, O = null, q = void 0, B = null, $ = !!g.dynamicChildren) => {
    if (m === g)
      return;
    m && !Ls(m, g) && (N = ut(m), ve(m, L, O, !0), m = null), g.patchFlag === -2 && ($ = !1, g.dynamicChildren = null);
    const { type: P, ref: se, shapeFlag: H } = g;
    switch (P) {
      case fr:
        De(m, g, x, N);
        break;
      case Dn:
        he(m, g, x, N);
        break;
      case Oi:
        m == null && me(g, x, N, q);
        break;
      case $e:
        ye(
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
        ) : H & 6 ? Ze(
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
    se != null && L ? Ys(se, m && m.ref, O, g || m, !g) : se == null && m && m.ref != null && Ys(m.ref, null, O, m, !0);
  }, De = (m, g, x, N) => {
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
  }, me = (m, g, x, N) => {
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
  }, R = (m, g, x, N, L, O, q, B, $) => {
    g.type === "svg" ? q = "svg" : g.type === "math" && (q = "mathml"), m == null ? V(
      g,
      x,
      N,
      L,
      O,
      q,
      B,
      $
    ) : Ue(
      m,
      g,
      L,
      O,
      q,
      B,
      $
    );
  }, V = (m, g, x, N, L, O, q, B) => {
    let $, P;
    const { props: se, shapeFlag: H, transition: K, dirs: J } = m;
    if ($ = m.el = o(
      m.type,
      O,
      se && se.is,
      se
    ), H & 8 ? f($, m.children) : H & 16 && Se(
      m.children,
      $,
      null,
      N,
      L,
      Dr(m, O),
      q,
      B
    ), J && Vn(m, null, N, "created"), Y($, m, m.scopeId, q, N), se) {
      for (const Ae in se)
        Ae !== "value" && !Vs(Ae) && r($, Ae, null, se[Ae], O, N);
      "value" in se && r($, "value", null, se.value, O), (P = se.onVnodeBeforeMount) && on(P, N, m);
    }
    J && Vn(m, null, N, "beforeMount");
    const ce = mh(L, K);
    ce && K.beforeEnter($), s($, g, x), ((P = se && se.onVnodeMounted) || ce || J) && qt(() => {
      P && on(P, N, m), ce && K.enter($), J && Vn(m, null, N, "mounted");
    }, L);
  }, Y = (m, g, x, N, L) => {
    if (x && M(m, x), N)
      for (let O = 0; O < N.length; O++)
        M(m, N[O]);
    if (L) {
      let O = L.subTree;
      if (g === O || Tc(O.type) && (O.ssContent === g || O.ssFallback === g)) {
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
      const se = m[P] = B ? Ln(m[P]) : cn(m[P]);
      G(
        null,
        se,
        g,
        x,
        N,
        L,
        O,
        q,
        B
      );
    }
  }, Ue = (m, g, x, N, L, O, q) => {
    const B = g.el = m.el;
    let { patchFlag: $, dynamicChildren: P, dirs: se } = g;
    $ |= m.patchFlag & 16;
    const H = m.props || et, K = g.props || et;
    let J;
    if (x && Kn(x, !1), (J = K.onVnodeBeforeUpdate) && on(J, x, g, m), se && Vn(g, m, x, "beforeUpdate"), x && Kn(x, !0), (H.innerHTML && K.innerHTML == null || H.textContent && K.textContent == null) && f(B, ""), P ? Ye(
      m.dynamicChildren,
      P,
      B,
      x,
      N,
      Dr(g, L),
      O
    ) : q || le(
      m,
      g,
      B,
      null,
      x,
      N,
      Dr(g, L),
      O,
      !1
    ), $ > 0) {
      if ($ & 16)
        Re(B, H, K, x, L);
      else if ($ & 2 && H.class !== K.class && r(B, "class", null, K.class, L), $ & 4 && r(B, "style", H.style, K.style, L), $ & 8) {
        const ce = g.dynamicProps;
        for (let Ae = 0; Ae < ce.length; Ae++) {
          const j = ce[Ae], Ve = H[j], xe = K[j];
          (xe !== Ve || j === "value") && r(B, j, Ve, xe, L, x);
        }
      }
      $ & 1 && m.children !== g.children && f(B, g.children);
    } else !q && P == null && Re(B, H, K, x, L);
    ((J = K.onVnodeUpdated) || se) && qt(() => {
      J && on(J, x, g, m), se && Vn(g, m, x, "updated");
    }, N);
  }, Ye = (m, g, x, N, L, O, q) => {
    for (let B = 0; B < g.length; B++) {
      const $ = m[B], P = g[B], se = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        $.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        ($.type === $e || // - In the case of different nodes, there is going to be a replacement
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
      if (g !== et)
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
  }, ye = (m, g, x, N, L, O, q, B, $) => {
    const P = g.el = m ? m.el : a(""), se = g.anchor = m ? m.anchor : a("");
    let { patchFlag: H, dynamicChildren: K, slotScopeIds: J } = g;
    J && (B = B ? B.concat(J) : J), m == null ? (s(P, x, N), s(se, x, N), Se(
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
      B,
      $
    )) : H > 0 && H & 64 && K && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren ? (Ye(
      m.dynamicChildren,
      K,
      x,
      L,
      O,
      q,
      B
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || L && g === L.subTree) && bc(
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
      B,
      $
    );
  }, Ze = (m, g, x, N, L, O, q, B, $) => {
    g.slotScopeIds = B, m == null ? g.shapeFlag & 512 ? L.ctx.activate(
      g,
      x,
      N,
      q,
      $
    ) : tt(
      g,
      x,
      N,
      L,
      O,
      q,
      $
    ) : at(m, g, $);
  }, tt = (m, g, x, N, L, O, q) => {
    const B = m.component = Ph(
      m,
      N,
      L
    );
    if (oc(m) && (B.ctx.renderer = Ee), Dh(B, !1, q), B.asyncDep) {
      if (L && L.registerDep(B, fe, q), !m.el) {
        const $ = B.subTree = fn(Dn);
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
  }, at = (m, g, x) => {
    const N = g.component = m.component;
    if (Th(m, g, x))
      if (N.asyncDep && !N.asyncResolved) {
        ge(N, g, x);
        return;
      } else
        N.next = g, N.update();
    else
      g.el = m.el, N.vnode = g;
  }, fe = (m, g, x, N, L, O, q) => {
    const B = () => {
      if (m.isMounted) {
        let { next: H, bu: K, u: J, parent: ce, vnode: Ae } = m;
        {
          const h = wc(m);
          if (h) {
            H && (H.el = Ae.el, ge(m, H, q)), h.asyncDep.then(() => {
              m.isUnmounted || B();
            });
            return;
          }
        }
        let j = H, Ve;
        Kn(m, !1), H ? (H.el = Ae.el, ge(m, H, q)) : H = Ae, K && Ii(K), (Ve = H.props && H.props.onVnodeBeforeUpdate) && on(Ve, ce, H, Ae), Kn(m, !0);
        const xe = $a(m), Je = m.subTree;
        m.subTree = xe, G(
          Je,
          xe,
          // parent may have changed if it's in a teleport
          w(Je.el),
          // anchor may have changed if it's in a fragment
          ut(Je),
          m,
          L,
          O
        ), H.el = xe.el, j === null && Sh(m, xe.el), J && qt(J, L), (Ve = H.props && H.props.onVnodeUpdated) && qt(
          () => on(Ve, ce, H, Ae),
          L
        );
      } else {
        let H;
        const { el: K, props: J } = g, { bm: ce, m: Ae, parent: j, root: Ve, type: xe } = m, Je = Xs(g);
        Kn(m, !1), ce && Ii(ce), !Je && (H = J && J.onVnodeBeforeMount) && on(H, j, g), Kn(m, !0);
        {
          Ve.ce && // @ts-expect-error _def is private
          Ve.ce._def.shadowRoot !== !1 && Ve.ce._injectChildStyle(xe);
          const h = m.subTree = $a(m);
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
        if (Ae && qt(Ae, L), !Je && (H = J && J.onVnodeMounted)) {
          const h = g;
          qt(
            () => on(H, j, h),
            L
          );
        }
        (g.shapeFlag & 256 || j && Xs(j.vnode) && j.vnode.shapeFlag & 256) && m.a && qt(m.a, L), m.isMounted = !0, g = x = N = null;
      }
    };
    m.scope.on();
    const $ = m.effect = new Fl(B);
    m.scope.off();
    const P = m.update = $.run.bind($), se = m.job = $.runIfDirty.bind($);
    se.i = m, se.id = m.uid, $.scheduler = () => Oo(se), Kn(m, !0), P();
  }, ge = (m, g, x) => {
    g.component = m;
    const N = m.vnode.props;
    m.vnode = g, m.next = null, ch(m, g.props, N, x), dh(m, g.children, x), An(), La(m), Tn();
  }, le = (m, g, x, N, L, O, q, B, $ = !1) => {
    const P = m && m.children, se = m ? m.shapeFlag : 0, H = g.children, { patchFlag: K, shapeFlag: J } = g;
    if (K > 0) {
      if (K & 128) {
        st(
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
      } else if (K & 256) {
        lt(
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
    J & 8 ? (se & 16 && gt(P, L, O), H !== P && f(x, H)) : se & 16 ? J & 16 ? st(
      P,
      H,
      x,
      N,
      L,
      O,
      q,
      B,
      $
    ) : gt(P, L, O, !0) : (se & 8 && f(x, ""), J & 16 && Se(
      H,
      x,
      N,
      L,
      O,
      q,
      B,
      $
    ));
  }, lt = (m, g, x, N, L, O, q, B, $) => {
    m = m || ls, g = g || ls;
    const P = m.length, se = g.length, H = Math.min(P, se);
    let K;
    for (K = 0; K < H; K++) {
      const J = g[K] = $ ? Ln(g[K]) : cn(g[K]);
      G(
        m[K],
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
    P > se ? gt(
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
  }, st = (m, g, x, N, L, O, q, B, $) => {
    let P = 0;
    const se = g.length;
    let H = m.length - 1, K = se - 1;
    for (; P <= H && P <= K; ) {
      const J = m[P], ce = g[P] = $ ? Ln(g[P]) : cn(g[P]);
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
    for (; P <= H && P <= K; ) {
      const J = m[H], ce = g[K] = $ ? Ln(g[K]) : cn(g[K]);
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
      H--, K--;
    }
    if (P > H) {
      if (P <= K) {
        const J = K + 1, ce = J < se ? g[J].el : N;
        for (; P <= K; )
          G(
            null,
            g[P] = $ ? Ln(g[P]) : cn(g[P]),
            x,
            ce,
            L,
            O,
            q,
            B,
            $
          ), P++;
      }
    } else if (P > K)
      for (; P <= H; )
        ve(m[P], L, O, !0), P++;
    else {
      const J = P, ce = P, Ae = /* @__PURE__ */ new Map();
      for (P = ce; P <= K; P++) {
        const T = g[P] = $ ? Ln(g[P]) : cn(g[P]);
        T.key != null && Ae.set(T.key, P);
      }
      let j, Ve = 0;
      const xe = K - ce + 1;
      let Je = !1, h = 0;
      const v = new Array(xe);
      for (P = 0; P < xe; P++) v[P] = 0;
      for (P = J; P <= H; P++) {
        const T = m[P];
        if (Ve >= xe) {
          ve(T, L, O, !0);
          continue;
        }
        let F;
        if (T.key != null)
          F = Ae.get(T.key);
        else
          for (j = ce; j <= K; j++)
            if (v[j - ce] === 0 && Ls(T, g[j])) {
              F = j;
              break;
            }
        F === void 0 ? ve(T, L, O, !0) : (v[F - ce] = P + 1, F >= h ? h = F : Je = !0, G(
          T,
          g[F],
          x,
          null,
          L,
          O,
          q,
          B,
          $
        ), Ve++);
      }
      const C = Je ? _h(v) : ls;
      for (j = C.length - 1, P = xe - 1; P >= 0; P--) {
        const T = ce + P, F = g[T], Q = g[T + 1], Z = T + 1 < se ? (
          // #13559, fallback to el placeholder for unresolved async component
          Q.el || Q.placeholder
        ) : N;
        v[P] === 0 ? G(
          null,
          F,
          x,
          Z,
          L,
          O,
          q,
          B,
          $
        ) : Je && (j < 0 || P !== C[j] ? ke(F, x, Z, 2) : j--);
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
    if (q === $e) {
      s(O, g, x);
      for (let H = 0; H < $.length; H++)
        ke($[H], g, x, N);
      s(m.anchor, g, x);
      return;
    }
    if (q === Oi) {
      we(m, g, x);
      return;
    }
    if (N !== 2 && P & 1 && B)
      if (N === 0)
        B.beforeEnter(O), s(O, g, x), qt(() => B.enter(O), L);
      else {
        const { leave: H, delayLeave: K, afterLeave: J } = B, ce = () => {
          m.ctx.isUnmounted ? i(O) : s(O, g, x);
        }, Ae = () => {
          H(O, () => {
            ce(), J && J();
          });
        };
        K ? K(O, ce, Ae) : Ae();
      }
    else
      s(O, g, x);
  }, ve = (m, g, x, N = !1, L = !1) => {
    const {
      type: O,
      props: q,
      ref: B,
      children: $,
      dynamicChildren: P,
      shapeFlag: se,
      patchFlag: H,
      dirs: K,
      cacheIndex: J
    } = m;
    if (H === -2 && (L = !1), B != null && (An(), Ys(B, null, x, m, !0), Tn()), J != null && (g.renderCache[J] = void 0), se & 256) {
      g.ctx.deactivate(m);
      return;
    }
    const ce = se & 1 && K, Ae = !Xs(m);
    let j;
    if (Ae && (j = q && q.onVnodeBeforeUnmount) && on(j, g, m), se & 6)
      Ie(m.component, x, N);
    else {
      if (se & 128) {
        m.suspense.unmount(x, N);
        return;
      }
      ce && Vn(m, null, g, "beforeUnmount"), se & 64 ? m.type.remove(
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
      (O !== $e || H > 0 && H & 64) ? gt(
        P,
        g,
        x,
        !1,
        !0
      ) : (O === $e && H & 384 || !L && se & 16) && gt($, g, x), N && ze(m);
    }
    (Ae && (j = q && q.onVnodeUnmounted) || ce) && qt(() => {
      j && on(j, g, m), ce && Vn(m, null, g, "unmounted");
    }, x);
  }, ze = (m) => {
    const { type: g, el: x, anchor: N, transition: L } = m;
    if (g === $e) {
      rt(x, N);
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
      const { leave: q, delayLeave: B } = L, $ = () => q(x, O);
      B ? B(m.el, O, $) : $();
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
      um: B,
      m: $,
      a: P,
      parent: se,
      slots: { __: H }
    } = m;
    Fa($), Fa(P), N && Ii(N), se && pe(H) && H.forEach((K) => {
      se.renderCache[K] = void 0;
    }), L.stop(), O && (O.flags |= 8, ve(q, m, g, x)), B && qt(B, g), qt(() => {
      m.isUnmounted = !0;
    }, g), g && g.pendingBranch && !g.isUnmounted && m.asyncDep && !m.asyncResolved && m.suspenseId === g.pendingId && (g.deps--, g.deps === 0 && g.resolve());
  }, gt = (m, g, x, N = !1, L = !1, O = 0) => {
    for (let q = O; q < m.length; q++)
      ve(m[q], g, x, N, L);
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
    m == null ? g._vnode && ve(g._vnode, null, null, !0) : G(
      g._vnode || null,
      m,
      g,
      null,
      null,
      null,
      x
    ), g._vnode = m, mt || (mt = !0, La(), tc(), mt = !1);
  }, Ee = {
    p: G,
    um: ve,
    m: ke,
    r: ze,
    mt: tt,
    mc: Se,
    pc: le,
    pbc: Ye,
    n: ut,
    o: e
  };
  return {
    render: z,
    hydrate: void 0,
    createApp: oh(z)
  };
}
function Dr({ type: e, props: t }, n) {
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
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[r] = Ln(i[r]), a.el = o.el), !n && a.patchFlag !== -2 && bc(o, a)), a.type === fr && (a.el = o.el), a.type === Dn && !a.el && (a.el = o.el);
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
function Fa(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const yh = Symbol.for("v-scx"), vh = () => Li(yh);
function Kt(e, t, n) {
  return kc(e, t, n);
}
function kc(e, t, n = et) {
  const { immediate: s, deep: i, flush: r, once: o } = n, a = Ct({}, n), l = t && s || !t && r !== "post";
  let d;
  if (ii) {
    if (r === "sync") {
      const M = vh();
      d = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!l) {
      const M = () => {
      };
      return M.stop = un, M.resume = un, M.pause = un, M;
    }
  }
  const f = Nt;
  a.call = (M, D, G) => dn(M, f, D, G);
  let w = !1;
  r === "post" ? a.scheduler = (M) => {
    qt(M, f && f.suspense);
  } : r !== "sync" && (w = !0, a.scheduler = (M, D) => {
    D ? M() : Oo(M);
  }), a.augmentJob = (M) => {
    t && (M.flags |= 4), w && (M.flags |= 2, f && (M.id = f.uid, M.i = f));
  };
  const _ = Mf(e, t, a);
  return ii && (d ? d.push(_) : l && _()), _;
}
function bh(e, t, n) {
  const s = this.proxy, i = pt(e) ? e.includes(".") ? xc(s, e) : () => s[e] : e.bind(s, s);
  let r;
  _e(t) ? r = t : (r = t.handler, n = t);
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
  let a, l = s[a = Ir(t)] || // also try camelCase event handler (#2249)
  s[a = Ir(Pn(t))];
  !l && r && (l = s[a = Ir($n(t))]), l && dn(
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
  if (!_e(e)) {
    const l = (d) => {
      const f = Ac(d, t, !0);
      f && (a = !0, Ct(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !r && !a ? (ot(e) && s.set(e, null), null) : (pe(r) ? r.forEach((l) => o[l] = null) : Ct(o, r), ot(e) && s.set(e, o), o);
}
function ur(e, t) {
  return !e || !tr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), We(e, t[0].toLowerCase() + t.slice(1)) || We(e, $n(t)) || We(e, t));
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
    setupState: M,
    ctx: D,
    inheritAttrs: G
  } = e, De = Ki(e);
  let he, me;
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
      ), me = a;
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
      ), me = t.props ? a : xh(a);
    }
  } catch (S) {
    Js.length = 0, ar(S, e, 1), he = fn(Dn);
  }
  let we = he;
  if (me && G !== !1) {
    const S = Object.keys(me), { shapeFlag: R } = we;
    S.length && R & 7 && (r && S.some(ko) && (me = Ah(
      me,
      r
    )), we = gs(we, me, !1, !0));
  }
  return n.dirs && (we = gs(we, null, !1, !0), we.dirs = we.dirs ? we.dirs.concat(n.dirs) : n.dirs), n.transition && No(we, n.transition), he = we, Ki(De), he;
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
const $e = Symbol.for("v-fgt"), fr = Symbol.for("v-txt"), Dn = Symbol.for("v-cmt"), Oi = Symbol.for("v-stc"), Js = [];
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
function A(e, t, n, s, i, r) {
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
function Ls(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Rc = ({ key: e }) => e ?? null, Ni = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? pt(e) || Et(e) || _e(e) ? { i: Gt, r: e, k: t, f: !!n } : e : null);
function y(e, t = null, n = null, s = 0, i = null, r = e === $e ? 0 : 1, o = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Rc(t),
    ref: t && Ni(t),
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
    ctx: Gt
  };
  return a ? (Do(l, n), r & 128 && e.normalize(l)) : n && (l.shapeFlag |= pt(n) ? 8 : 16), si > 0 && // avoid a block node from tracking itself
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
  if ((!e || e === Jf) && (e = Dn), Cc(e)) {
    const a = gs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Do(a, n), si > 0 && !r && Ht && (a.shapeFlag & 6 ? Ht[Ht.indexOf(e)] = a : Ht.push(a)), a.patchFlag = -2, a;
  }
  if (Uh(e) && (e = e.__vccOpts), t) {
    t = Ih(t);
    let { class: a, style: l } = t;
    a && !pt(a) && (t.class = Fe(a)), ot(l) && (Lo(l) && !pe(l) && (l = Ct({}, l)), t.style = be(l));
  }
  const o = pt(e) ? 1 : Tc(e) ? 128 : zf(e) ? 64 : ot(e) ? 4 : _e(e) ? 2 : 0;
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
function Ih(e) {
  return e ? Lo(e) || pc(e) ? Ct({}, e) : e : null;
}
function gs(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: a, transition: l } = e, d = t ? Lh(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Rc(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? pe(r) ? r.concat(Ni(t)) : [r, Ni(t)] : Ni(t)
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
    ssContent: e.ssContent && gs(e.ssContent),
    ssFallback: e.ssFallback && gs(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return l && s && No(
    f,
    l.clone(f)
  ), f;
}
function _n(e = " ", t = 0) {
  return fn(fr, null, e, t);
}
function Fr(e, t) {
  const n = fn(Oi, null, e);
  return n.staticCount = t, n;
}
function ne(e = "", t = !1) {
  return t ? (k(), Ec(Dn, null, e)) : fn(Dn, null, e);
}
function cn(e) {
  return e == null || typeof e == "boolean" ? fn(Dn) : pe(e) ? fn(
    $e,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Cc(e) ? Ln(e) : fn(fr, null, String(e));
}
function Ln(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : gs(e);
}
function Do(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (pe(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Do(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !pc(t) ? t._ctx = Gt : i === 3 && Gt && (Gt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else _e(t) ? (t = { default: t, _ctx: Gt }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [_n(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Lh(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Fe([t.class, s.class]));
      else if (i === "style")
        t.style = be([t.style, s.style]);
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
let Nh = 0;
function Ph(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Oh, r = {
    uid: Nh++,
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
let Nt = null;
const Mh = () => Nt || Gt;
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
    (n) => Nt = n
  ), ao = t(
    "__VUE_SSR_SETTERS__",
    (n) => ii = n
  );
}
const li = (e) => {
  const t = Nt;
  return Yi(e), e.scope.on(), () => {
    e.scope.off(), Yi(t);
  };
}, za = () => {
  Nt && Nt.scope.off(), Yi(null);
};
function Ic(e) {
  return e.vnode.shapeFlag & 4;
}
let ii = !1;
function Dh(e, t = !1, n = !1) {
  t && ao(t);
  const { props: s, children: i } = e.vnode, r = Ic(e);
  lh(e, s, r, t), hh(e, i, n || t);
  const o = r ? Fh(e, t) : void 0;
  return t && ao(!1), o;
}
function Fh(e, t) {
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
    ), a = Il(o);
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
    Lc(e);
}
function qa(e, t, n) {
  _e(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ot(t) && (e.setupState = Jl(t)), Lc(e);
}
function Lc(e, t, n) {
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
  return _e(e) && "__vccOpts" in e;
}
const ue = (e, t) => Nf(e, t, ii), zh = "3.5.18";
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
const Xi = Symbol("_vod"), Nc = Symbol("_vsh"), Kh = {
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
  e.style.display = t ? e[Xi] : "none", e[Nc] = !t;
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
  Xi in e && (e[Xi] = r ? s.display : "", e[Nc] && (s.display = "none"));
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
  s = Nl(s);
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
    r ? "" : Fn(n) ? String(n) : n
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
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ja(t) && _e(n));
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
  return pe(t) ? (n) => Ii(t, n) : t;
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
}, Mi = (e, t) => {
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
    !_e(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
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
}, Ns = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e), _d = (e) => {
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
function Fo() {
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
var Qn = Fo();
function Pc(e) {
  Qn = e;
}
var Qs = { exec: () => null };
function je(e, t = "") {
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
}, yd = /^(?:[ \t]*(?:\n|$))+/, vd = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, bd = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, ci = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, wd = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, $o = /(?:[*+-]|\d{1,9}[.)])/, Mc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Dc = je(Mc).replace(/bull/g, $o).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), kd = je(Mc).replace(/bull/g, $o).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Bo = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, xd = /^[^\n]+/, Uo = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Ad = je(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Uo).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Td = je(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, $o).getRegex(), dr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", zo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Sd = je(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", zo).replace("tag", dr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Fc = je(Bo).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex(), Ed = je(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Fc).getRegex(), qo = {
  blockquote: Ed,
  code: vd,
  def: Ad,
  fences: bd,
  heading: wd,
  hr: ci,
  html: Sd,
  lheading: Dc,
  list: Td,
  newline: yd,
  paragraph: Fc,
  table: Qs,
  text: xd
}, nl = je(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex(), Cd = {
  ...qo,
  lheading: kd,
  table: nl,
  paragraph: je(Bo).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", nl).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex()
}, Rd = {
  ...qo,
  html: je(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", zo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: Qs,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: je(Bo).replace("hr", ci).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Dc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Id = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Ld = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, $c = /^( {2,}|\\)\n(?!\s*$)/, Od = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, pr = /[\p{P}\p{S}]/u, Ho = /[\s\p{P}\p{S}]/u, Bc = /[^\s\p{P}\p{S}]/u, Nd = je(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Ho).getRegex(), Uc = /(?!~)[\p{P}\p{S}]/u, Pd = /(?!~)[\s\p{P}\p{S}]/u, Md = /(?:[^\s\p{P}\p{S}]|~)/u, Dd = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, zc = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Fd = je(zc, "u").replace(/punct/g, pr).getRegex(), $d = je(zc, "u").replace(/punct/g, Uc).getRegex(), qc = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Bd = je(qc, "gu").replace(/notPunctSpace/g, Bc).replace(/punctSpace/g, Ho).replace(/punct/g, pr).getRegex(), Ud = je(qc, "gu").replace(/notPunctSpace/g, Md).replace(/punctSpace/g, Pd).replace(/punct/g, Uc).getRegex(), zd = je(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Bc).replace(/punctSpace/g, Ho).replace(/punct/g, pr).getRegex(), qd = je(/\\(punct)/, "gu").replace(/punct/g, pr).getRegex(), Hd = je(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Wd = je(zo).replace("(?:-->|$)", "-->").getRegex(), jd = je(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Wd).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Zi = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Vd = je(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Zi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Hc = je(/^!?\[(label)\]\[(ref)\]/).replace("label", Zi).replace("ref", Uo).getRegex(), Wc = je(/^!?\[(ref)\](?:\[\])?/).replace("ref", Uo).getRegex(), Kd = je("reflink|nolink(?!\\()", "g").replace("reflink", Hc).replace("nolink", Wc).getRegex(), Wo = {
  _backpedal: Qs,
  // only used for GFM url
  anyPunctuation: qd,
  autolink: Hd,
  blockSkip: Dd,
  br: $c,
  code: Ld,
  del: Qs,
  emStrongLDelim: Fd,
  emStrongRDelimAst: Bd,
  emStrongRDelimUnd: zd,
  escape: Id,
  link: Vd,
  nolink: Wc,
  punctuation: Nd,
  reflink: Hc,
  reflinkSearch: Kd,
  tag: jd,
  text: Od,
  url: Qs
}, Gd = {
  ...Wo,
  link: je(/^!?\[(label)\]\((.*?)\)/).replace("label", Zi).getRegex(),
  reflink: je(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Zi).getRegex()
}, co = {
  ...Wo,
  emStrongRDelimAst: Ud,
  emStrongLDelim: $d,
  url: je(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Yd = {
  ...co,
  br: je($c).replace("{2,}", "*").getRegex(),
  text: je(co.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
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
function Ms(e, t, n) {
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
        text: this.options.pedantic ? n : Ms(n, `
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
          const M = _, D = M.raw + `
` + n.join(`
`), G = this.blockquote(D);
          r[r.length - 1] = G, s = s.substring(0, s.length - M.raw.length) + G.raw, i = i.substring(0, i.length - M.text.length) + G.text;
          break;
        } else if ((_ == null ? void 0 : _.type) === "list") {
          const M = _, D = M.raw + `
` + n.join(`
`), G = this.list(D);
          r[r.length - 1] = G, s = s.substring(0, s.length - _.raw.length) + G.raw, i = i.substring(0, i.length - M.raw.length) + G.raw, n = D.substring(r.at(-1).raw.length).split(`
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
          const he = this.rules.other.nextBulletRegex(D), me = this.rules.other.hrRegex(D), we = this.rules.other.fencesBeginRegex(D), S = this.rules.other.headingBeginRegex(D), R = this.rules.other.htmlBeginRegex(D);
          for (; e; ) {
            const V = e.split(`
`, 1)[0];
            let Y;
            if (_ = V, this.options.pedantic ? (_ = _.replace(this.rules.other.listReplaceNesting, "  "), Y = _) : Y = _.replace(this.rules.other.tabCharGlobal, "    "), we.test(_) || S.test(_) || R.test(_) || he.test(_) || me.test(_))
              break;
            if (Y.search(this.rules.other.nonSpaceChar) >= D || !_.trim())
              f += `
` + Y.slice(D);
            else {
              if (M || w.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || we.test(w) || S.test(w) || me.test(w))
                break;
              f += `
` + _;
            }
            !M && !_.trim() && (M = !0), d += V + `
`, e = e.substring(V.length + 1), w = Y.slice(D);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(d) && (o = !0));
        let G = null, De;
        this.options.gfm && (G = this.rules.other.listIsTask.exec(f), G && (De = G[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: d,
          task: !!G,
          checked: De,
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
        const r = Ms(n.slice(0, -1), "\\");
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
        const M = t.slice(1);
        let D;
        this.options.extensions.startInline.forEach((G) => {
          D = G.call({ lexer: this }, M), typeof D == "number" && D >= 0 && (_ = Math.min(_, D));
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
}, Xr, Di = (Xr = class {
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
    Qe(this, "defaults", Fo());
    Qe(this, "options", this.setOptions);
    Qe(this, "parse", this.parseMarkdown(!0));
    Qe(this, "parseInline", this.parseMarkdown(!1));
    Qe(this, "Parser", xn);
    Qe(this, "Renderer", Qi);
    Qe(this, "TextRenderer", jo);
    Qe(this, "Lexer", kn);
    Qe(this, "Tokenizer", Ji);
    Qe(this, "Hooks", Di);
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
function Be(e, t) {
  return Jn.parse(e, t);
}
Be.options = Be.setOptions = function(e) {
  return Jn.setOptions(e), Be.defaults = Jn.defaults, Pc(Be.defaults), Be;
};
Be.getDefaults = Fo;
Be.defaults = Qn;
Be.use = function(...e) {
  return Jn.use(...e), Be.defaults = Jn.defaults, Pc(Be.defaults), Be;
};
Be.walkTokens = function(e, t) {
  return Jn.walkTokens(e, t);
};
Be.parseInline = Jn.parseInline;
Be.Parser = xn;
Be.parser = xn.parse;
Be.Renderer = Qi;
Be.TextRenderer = jo;
Be.Lexer = kn;
Be.lexer = kn.lex;
Be.Tokenizer = Ji;
Be.Hooks = Di;
Be.parse = Be;
Be.options;
Be.setOptions;
Be.use;
Be.walkTokens;
Be.parseInline;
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
  freeze: Mt,
  seal: Xt,
  create: Vc
} = Object, {
  apply: ho,
  construct: po
} = typeof Reflect < "u" && Reflect;
Mt || (Mt = function(t) {
  return t;
});
Xt || (Xt = function(t) {
  return t;
});
ho || (ho = function(t, n, s) {
  return t.apply(n, s);
});
po || (po = function(t, n) {
  return new t(...n);
});
const Si = Dt(Array.prototype.forEach), sp = Dt(Array.prototype.lastIndexOf), ll = Dt(Array.prototype.pop), Ds = Dt(Array.prototype.push), ip = Dt(Array.prototype.splice), Fi = Dt(String.prototype.toLowerCase), zr = Dt(String.prototype.toString), cl = Dt(String.prototype.match), Fs = Dt(String.prototype.replace), rp = Dt(String.prototype.indexOf), op = Dt(String.prototype.trim), Qt = Dt(Object.prototype.hasOwnProperty), It = Dt(RegExp.prototype.test), $s = ap(TypeError);
function Dt(e) {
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
function Ce(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Fi;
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
        return Dt(s.get);
      if (typeof s.value == "function")
        return Dt(s.value);
    }
    e = tp(e);
  }
  function n() {
    return null;
  }
  return n;
}
const ul = Mt(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), qr = Mt(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), Hr = Mt(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), cp = Mt(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), Wr = Mt(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), up = Mt(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), fl = Mt(["#text"]), hl = Mt(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), jr = Mt(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), dl = Mt(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Ei = Mt(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), fp = Xt(/\{\{[\w\W]*|[\w\W]*\}\}/gm), hp = Xt(/<%[\w\W]*|[\w\W]*%>/gm), dp = Xt(/\$\{[\w\W]*/gm), pp = Xt(/^data-[\-\w.\u00B7-\uFFFF]+$/), gp = Xt(/^aria-[\-\w]+$/), Kc = Xt(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), mp = Xt(/^(?:\w+script|data):/i), _p = Xt(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Gc = Xt(/^html$/i), yp = Xt(/^[a-z][.\w]*(-[.\w]+)+$/i);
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
  const t = (ie) => Yc(ie);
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
  } = e, D = l.prototype, G = Bs(D, "cloneNode"), De = Bs(D, "remove"), he = Bs(D, "nextSibling"), me = Bs(D, "childNodes"), we = Bs(D, "parentNode");
  if (typeof o == "function") {
    const ie = n.createElement("template");
    ie.content && ie.content.ownerDocument && (n = ie.content.ownerDocument);
  }
  let S, R = "";
  const {
    implementation: V,
    createNodeIterator: Y,
    createDocumentFragment: Se,
    getElementsByTagName: Ue
  } = n, {
    importNode: Ye
  } = s;
  let Re = gl();
  t.isSupported = typeof jc == "function" && typeof we == "function" && V && V.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: ye,
    ERB_EXPR: Ze,
    TMPLIT_EXPR: tt,
    DATA_ATTR: at,
    ARIA_ATTR: fe,
    IS_SCRIPT_OR_DATA: ge,
    ATTR_WHITESPACE: le,
    CUSTOM_ELEMENT: lt
  } = pl;
  let {
    IS_ALLOWED_URI: st
  } = pl, ke = null;
  const ve = Ce({}, [...ul, ...qr, ...Hr, ...Wr, ...fl]);
  let ze = null;
  const rt = Ce({}, [...hl, ...jr, ...dl, ...Ei]);
  let Ie = Object.seal(Vc(null, {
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
  })), gt = null, ut = null, mt = !0, z = !0, Ee = !1, ae = !0, m = !1, g = !0, x = !1, N = !1, L = !1, O = !1, q = !1, B = !1, $ = !0, P = !1;
  const se = "user-content-";
  let H = !0, K = !1, J = {}, ce = null;
  const Ae = Ce({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let j = null;
  const Ve = Ce({}, ["audio", "video", "img", "source", "image", "track"]);
  let xe = null;
  const Je = Ce({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), h = "http://www.w3.org/1998/Math/MathML", v = "http://www.w3.org/2000/svg", C = "http://www.w3.org/1999/xhtml";
  let T = C, F = !1, Q = null;
  const Z = Ce({}, [h, v, C], zr);
  let de = Ce({}, ["mi", "mo", "mn", "ms", "mtext"]), Te = Ce({}, ["annotation-xml"]);
  const Ke = Ce({}, ["title", "style", "font", "a", "script"]);
  let Ne = null;
  const _t = ["application/xhtml+xml", "text/html"], wt = "text/html";
  let Pe = null, ft = null;
  const ui = n.createElement("form"), Ft = function(b) {
    return b instanceof RegExp || b instanceof Function;
  }, _s = function() {
    let b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(ft && ft === b)) {
      if ((!b || typeof b != "object") && (b = {}), b = yn(b), Ne = // eslint-disable-next-line unicorn/prefer-includes
      _t.indexOf(b.PARSER_MEDIA_TYPE) === -1 ? wt : b.PARSER_MEDIA_TYPE, Pe = Ne === "application/xhtml+xml" ? zr : Fi, ke = Qt(b, "ALLOWED_TAGS") ? Ce({}, b.ALLOWED_TAGS, Pe) : ve, ze = Qt(b, "ALLOWED_ATTR") ? Ce({}, b.ALLOWED_ATTR, Pe) : rt, Q = Qt(b, "ALLOWED_NAMESPACES") ? Ce({}, b.ALLOWED_NAMESPACES, zr) : Z, xe = Qt(b, "ADD_URI_SAFE_ATTR") ? Ce(yn(Je), b.ADD_URI_SAFE_ATTR, Pe) : Je, j = Qt(b, "ADD_DATA_URI_TAGS") ? Ce(yn(Ve), b.ADD_DATA_URI_TAGS, Pe) : Ve, ce = Qt(b, "FORBID_CONTENTS") ? Ce({}, b.FORBID_CONTENTS, Pe) : Ae, gt = Qt(b, "FORBID_TAGS") ? Ce({}, b.FORBID_TAGS, Pe) : yn({}), ut = Qt(b, "FORBID_ATTR") ? Ce({}, b.FORBID_ATTR, Pe) : yn({}), J = Qt(b, "USE_PROFILES") ? b.USE_PROFILES : !1, mt = b.ALLOW_ARIA_ATTR !== !1, z = b.ALLOW_DATA_ATTR !== !1, Ee = b.ALLOW_UNKNOWN_PROTOCOLS || !1, ae = b.ALLOW_SELF_CLOSE_IN_ATTR !== !1, m = b.SAFE_FOR_TEMPLATES || !1, g = b.SAFE_FOR_XML !== !1, x = b.WHOLE_DOCUMENT || !1, O = b.RETURN_DOM || !1, q = b.RETURN_DOM_FRAGMENT || !1, B = b.RETURN_TRUSTED_TYPE || !1, L = b.FORCE_BODY || !1, $ = b.SANITIZE_DOM !== !1, P = b.SANITIZE_NAMED_PROPS || !1, H = b.KEEP_CONTENT !== !1, K = b.IN_PLACE || !1, st = b.ALLOWED_URI_REGEXP || Kc, T = b.NAMESPACE || C, de = b.MATHML_TEXT_INTEGRATION_POINTS || de, Te = b.HTML_INTEGRATION_POINTS || Te, Ie = b.CUSTOM_ELEMENT_HANDLING || {}, b.CUSTOM_ELEMENT_HANDLING && Ft(b.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (Ie.tagNameCheck = b.CUSTOM_ELEMENT_HANDLING.tagNameCheck), b.CUSTOM_ELEMENT_HANDLING && Ft(b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (Ie.attributeNameCheck = b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), b.CUSTOM_ELEMENT_HANDLING && typeof b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (Ie.allowCustomizedBuiltInElements = b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), m && (z = !1), q && (O = !0), J && (ke = Ce({}, fl), ze = [], J.html === !0 && (Ce(ke, ul), Ce(ze, hl)), J.svg === !0 && (Ce(ke, qr), Ce(ze, jr), Ce(ze, Ei)), J.svgFilters === !0 && (Ce(ke, Hr), Ce(ze, jr), Ce(ze, Ei)), J.mathMl === !0 && (Ce(ke, Wr), Ce(ze, dl), Ce(ze, Ei))), b.ADD_TAGS && (ke === ve && (ke = yn(ke)), Ce(ke, b.ADD_TAGS, Pe)), b.ADD_ATTR && (ze === rt && (ze = yn(ze)), Ce(ze, b.ADD_ATTR, Pe)), b.ADD_URI_SAFE_ATTR && Ce(xe, b.ADD_URI_SAFE_ATTR, Pe), b.FORBID_CONTENTS && (ce === Ae && (ce = yn(ce)), Ce(ce, b.FORBID_CONTENTS, Pe)), H && (ke["#text"] = !0), x && Ce(ke, ["html", "head", "body"]), ke.table && (Ce(ke, ["tbody"]), delete gt.tbody), b.TRUSTED_TYPES_POLICY) {
        if (typeof b.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw $s('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof b.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw $s('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        S = b.TRUSTED_TYPES_POLICY, R = S.createHTML("");
      } else
        S === void 0 && (S = bp(M, i)), S !== null && typeof R == "string" && (R = S.createHTML(""));
      Mt && Mt(b), ft = b;
    }
  }, ys = Ce({}, [...qr, ...Hr, ...cp]), Ut = Ce({}, [...Wr, ...up]), _r = function(b) {
    let U = we(b);
    (!U || !U.tagName) && (U = {
      namespaceURI: T,
      tagName: "template"
    });
    const X = Fi(b.tagName), Xe = Fi(U.tagName);
    return Q[b.namespaceURI] ? b.namespaceURI === v ? U.namespaceURI === C ? X === "svg" : U.namespaceURI === h ? X === "svg" && (Xe === "annotation-xml" || de[Xe]) : !!ys[X] : b.namespaceURI === h ? U.namespaceURI === C ? X === "math" : U.namespaceURI === v ? X === "math" && Te[Xe] : !!Ut[X] : b.namespaceURI === C ? U.namespaceURI === v && !Te[Xe] || U.namespaceURI === h && !de[Xe] ? !1 : !Ut[X] && (Ke[X] || !ys[X]) : !!(Ne === "application/xhtml+xml" && Q[b.namespaceURI]) : !1;
  }, Tt = function(b) {
    Ds(t.removed, {
      element: b
    });
    try {
      we(b).removeChild(b);
    } catch {
      De(b);
    }
  }, nn = function(b, U) {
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
          Tt(U);
        } catch {
        }
      else
        try {
          U.setAttribute(b, "");
        } catch {
        }
  }, fi = function(b) {
    let U = null, X = null;
    if (L)
      b = "<remove></remove>" + b;
    else {
      const ct = cl(b, /^[\r\n\t ]+/);
      X = ct && ct[0];
    }
    Ne === "application/xhtml+xml" && T === C && (b = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + b + "</body></html>");
    const Xe = S ? S.createHTML(b) : b;
    if (T === C)
      try {
        U = new _().parseFromString(Xe, Ne);
      } catch {
      }
    if (!U || !U.documentElement) {
      U = V.createDocument(T, "template", null);
      try {
        U.documentElement.innerHTML = F ? R : Xe;
      } catch {
      }
    }
    const it = U.body || U.documentElement;
    return b && X && it.insertBefore(n.createTextNode(X), it.childNodes[0] || null), T === C ? Ue.call(U, x ? "html" : "body")[0] : x ? U.documentElement : it;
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
  function Wt(ie, b, U) {
    Si(ie, (X) => {
      X.call(t, b, U, ft);
    });
  }
  const bs = function(b) {
    let U = null;
    if (Wt(Re.beforeSanitizeElements, b, null), es(b))
      return Tt(b), !0;
    const X = Pe(b.nodeName);
    if (Wt(Re.uponSanitizeElement, b, {
      tagName: X,
      allowedTags: ke
    }), g && b.hasChildNodes() && !vs(b.firstElementChild) && It(/<[/\w!]/g, b.innerHTML) && It(/<[/\w!]/g, b.textContent) || b.nodeType === Us.progressingInstruction || g && b.nodeType === Us.comment && It(/<[/\w]/g, b.data))
      return Tt(b), !0;
    if (!ke[X] || gt[X]) {
      if (!gt[X] && ks(X) && (Ie.tagNameCheck instanceof RegExp && It(Ie.tagNameCheck, X) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(X)))
        return !1;
      if (H && !ce[X]) {
        const Xe = we(b) || b.parentNode, it = me(b) || b.childNodes;
        if (it && Xe) {
          const ct = it.length;
          for (let yt = ct - 1; yt >= 0; --yt) {
            const Zt = G(it[yt], !0);
            Zt.__removalCount = (b.__removalCount || 0) + 1, Xe.insertBefore(Zt, he(b));
          }
        }
      }
      return Tt(b), !0;
    }
    return b instanceof l && !_r(b) || (X === "noscript" || X === "noembed" || X === "noframes") && It(/<\/no(script|embed|frames)/i, b.innerHTML) ? (Tt(b), !0) : (m && b.nodeType === Us.text && (U = b.textContent, Si([ye, Ze, tt], (Xe) => {
      U = Fs(U, Xe, " ");
    }), b.textContent !== U && (Ds(t.removed, {
      element: b.cloneNode()
    }), b.textContent = U)), Wt(Re.afterSanitizeElements, b, null), !1);
  }, ws = function(b, U, X) {
    if ($ && (U === "id" || U === "name") && (X in n || X in ui))
      return !1;
    if (!(z && !ut[U] && It(at, U))) {
      if (!(mt && It(fe, U))) {
        if (!ze[U] || ut[U]) {
          if (
            // First condition does a very basic check if a) it's basically a valid custom element tagname AND
            // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
            !(ks(b) && (Ie.tagNameCheck instanceof RegExp && It(Ie.tagNameCheck, b) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(b)) && (Ie.attributeNameCheck instanceof RegExp && It(Ie.attributeNameCheck, U) || Ie.attributeNameCheck instanceof Function && Ie.attributeNameCheck(U)) || // Alternative, second condition checks if it's an `is`-attribute, AND
            // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            U === "is" && Ie.allowCustomizedBuiltInElements && (Ie.tagNameCheck instanceof RegExp && It(Ie.tagNameCheck, X) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(X)))
          ) return !1;
        } else if (!xe[U]) {
          if (!It(st, Fs(X, le, ""))) {
            if (!((U === "src" || U === "xlink:href" || U === "href") && b !== "script" && rp(X, "data:") === 0 && j[b])) {
              if (!(Ee && !It(ge, Fs(X, le, "")))) {
                if (X)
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
    Wt(Re.beforeSanitizeAttributes, b, null);
    const {
      attributes: U
    } = b;
    if (!U || es(b))
      return;
    const X = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: ze,
      forceKeepAttr: void 0
    };
    let Xe = U.length;
    for (; Xe--; ) {
      const it = U[Xe], {
        name: ct,
        namespaceURI: yt,
        value: Zt
      } = it, Un = Pe(ct), ts = Zt;
      let ht = ct === "value" ? ts : op(ts);
      if (X.attrName = Un, X.attrValue = ht, X.keepAttr = !0, X.forceKeepAttr = void 0, Wt(Re.uponSanitizeAttribute, b, X), ht = X.attrValue, P && (Un === "id" || Un === "name") && (nn(ct, b), ht = se + ht), g && It(/((--!?|])>)|<\/(style|title)/i, ht)) {
        nn(ct, b);
        continue;
      }
      if (X.forceKeepAttr)
        continue;
      if (!X.keepAttr) {
        nn(ct, b);
        continue;
      }
      if (!ae && It(/\/>/i, ht)) {
        nn(ct, b);
        continue;
      }
      m && Si([ye, Ze, tt], (pi) => {
        ht = Fs(ht, pi, " ");
      });
      const di = Pe(b.nodeName);
      if (!ws(di, Un, ht)) {
        nn(ct, b);
        continue;
      }
      if (S && typeof M == "object" && typeof M.getAttributeType == "function" && !yt)
        switch (M.getAttributeType(di, Un)) {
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
    Wt(Re.afterSanitizeAttributes, b, null);
  }, xs = function ie(b) {
    let U = null;
    const X = Bn(b);
    for (Wt(Re.beforeSanitizeShadowDOM, b, null); U = X.nextNode(); )
      Wt(Re.uponSanitizeShadowNode, U, null), bs(U), hi(U), U.content instanceof r && ie(U.content);
    Wt(Re.afterSanitizeShadowDOM, b, null);
  };
  return t.sanitize = function(ie) {
    let b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, U = null, X = null, Xe = null, it = null;
    if (F = !ie, F && (ie = "<!-->"), typeof ie != "string" && !vs(ie))
      if (typeof ie.toString == "function") {
        if (ie = ie.toString(), typeof ie != "string")
          throw $s("dirty is not a string, aborting");
      } else
        throw $s("toString is not a function");
    if (!t.isSupported)
      return ie;
    if (N || _s(b), t.removed = [], typeof ie == "string" && (K = !1), K) {
      if (ie.nodeName) {
        const Zt = Pe(ie.nodeName);
        if (!ke[Zt] || gt[Zt])
          throw $s("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (ie instanceof a)
      U = fi("<!---->"), X = U.ownerDocument.importNode(ie, !0), X.nodeType === Us.element && X.nodeName === "BODY" || X.nodeName === "HTML" ? U = X : U.appendChild(X);
    else {
      if (!O && !m && !x && // eslint-disable-next-line unicorn/prefer-includes
      ie.indexOf("<") === -1)
        return S && B ? S.createHTML(ie) : ie;
      if (U = fi(ie), !U)
        return O ? null : B ? R : "";
    }
    U && L && Tt(U.firstChild);
    const ct = Bn(K ? ie : U);
    for (; Xe = ct.nextNode(); )
      bs(Xe), hi(Xe), Xe.content instanceof r && xs(Xe.content);
    if (K)
      return ie;
    if (O) {
      if (q)
        for (it = Se.call(U.ownerDocument); U.firstChild; )
          it.appendChild(U.firstChild);
      else
        it = U;
      return (ze.shadowroot || ze.shadowrootmode) && (it = Ye.call(s, it, !0)), it;
    }
    let yt = x ? U.outerHTML : U.innerHTML;
    return x && ke["!doctype"] && U.ownerDocument && U.ownerDocument.doctype && U.ownerDocument.doctype.name && It(Gc, U.ownerDocument.doctype.name) && (yt = "<!DOCTYPE " + U.ownerDocument.doctype.name + `>
` + yt), m && Si([ye, Ze, tt], (Zt) => {
      yt = Fs(yt, Zt, " ");
    }), S && B ? S.createHTML(yt) : yt;
  }, t.setConfig = function() {
    let ie = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s(ie), N = !0;
  }, t.clearConfig = function() {
    ft = null, N = !1;
  }, t.isValidAttribute = function(ie, b, U) {
    ft || _s({});
    const X = Pe(ie), Xe = Pe(b);
    return ws(X, Xe, U);
  }, t.addHook = function(ie, b) {
    typeof b == "function" && Ds(Re[ie], b);
  }, t.removeHook = function(ie, b) {
    if (b !== void 0) {
      const U = sp(Re[ie], b);
      return U === -1 ? void 0 : ip(Re[ie], U, 1)[0];
    }
    return ll(Re[ie]);
  }, t.removeHooks = function(ie) {
    Re[ie] = [];
  }, t.removeAllHooks = function() {
    Re = gl();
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
Be.setOptions({
  renderer: new Be.Renderer(),
  gfm: !0,
  breaks: !0
});
const $i = (e) => wp(Be(e || "")), kp = { class: "askai" }, xp = { class: "askai__bar" }, Ap = ["value", "placeholder", "disabled", "aria-label", "onKeydown"], Tp = ["disabled", "title", "aria-label"], Sp = {
  key: 0,
  class: "askai__new-hint"
}, Ep = { class: "askai__intro" }, Cp = { class: "askai__title" }, Rp = {
  key: 0,
  class: "askai__subtitle"
}, Ip = {
  key: 0,
  class: "askai__suggestions"
}, Lp = ["disabled", "onClick"], Op = ["aria-live"], Np = {
  key: 0,
  class: "askai__question"
}, Pp = {
  key: 1,
  class: "askai__system"
}, Mp = ["innerHTML"], Dp = {
  key: 0,
  class: "askai__sources"
}, Fp = ["title"], $p = {
  key: 0,
  class: "askai__thinking",
  role: "status",
  "aria-live": "polite"
}, Bp = { class: "askai__thinking-text" }, Up = { class: "askai__foot" }, zp = { key: 0 }, qp = /* @__PURE__ */ ic({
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
    }, M = typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform || ""), D = (S) => {
      if (S.key === "Escape") {
        S.preventDefault(), s("close");
        return;
      }
      const R = M ? S.metaKey && !S.ctrlKey : S.ctrlKey && !S.metaKey;
      n.hotkey && R && !S.altKey && (S.key === "k" || S.key === "K") && (S.preventDefault(), s("close"));
    }, G = () => {
      hs(() => {
        var S;
        return (S = i.value) == null ? void 0 : S.focus();
      });
    };
    let De = 0;
    const he = () => {
      if (!o.value) return;
      const S = o.value.closest(".askai"), R = r.value;
      if (!S || !R) return;
      const V = S.offsetHeight - R.offsetHeight, Y = getComputedStyle(R), Se = parseFloat(Y.paddingTop) + parseFloat(Y.paddingBottom), Ue = Math.ceil(V + Se + o.value.getBoundingClientRect().height);
      Math.abs(Ue - De) < 3 || (De = Ue, window.parent.postMessage({ type: "WIDGET_RESIZE", height: Ue }, "*"));
    };
    let me = null;
    const we = ue(
      () => l.value.reduce((S, { message: R, index: V }) => S + n.displayText(V, R.message || "").length, 0)
    );
    return Kt(
      () => [l.value.length, we.value, n.loading],
      () => hs(() => {
        r.value && (r.value.scrollTop = r.value.scrollHeight);
      })
    ), Kt(() => n.active, (S) => {
      S && G();
    }), cr(() => {
      n.active && G(), window.addEventListener("keydown", D), o.value && typeof ResizeObserver < "u" && (me = new ResizeObserver(() => he()), me.observe(o.value)), he();
    }), lc(() => {
      window.removeEventListener("keydown", D), me == null || me.disconnect(), me = null;
    }), (S, R) => (k(), A("div", kp, [
      y("div", xp, [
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
          onKeydown: Mi(Xn(w, ["prevent"]), ["enter"])
        }, null, 40, Ap),
        S.canStartNewChat ? (k(), A("button", {
          key: 0,
          type: "button",
          class: Fe(["askai__new", { "askai__new--armed": S.newChatArmed }]),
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
          S.newChatArmed ? (k(), A("span", Sp, "Click again to confirm")) : ne("", !0)
        ], 42, Tp)) : ne("", !0),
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
          d.value ? (k(), A($e, { key: 1 }, [
            (k(!0), A($e, null, xt(l.value, ({ message: V, index: Y }) => (k(), A("div", {
              key: Y,
              class: "askai__turn",
              "aria-live": S.isStreaming(Y) ? "off" : "polite"
            }, [
              V.message_type === "user" ? (k(), A("p", Np, te(V.message), 1)) : V.message_type === "system" ? (k(), A("p", Pp, te(V.message), 1)) : (k(), A($e, { key: 2 }, [
                y("div", {
                  class: Fe(["askai__answer", { "askai__answer--streaming": S.isStreaming(Y) }]),
                  innerHTML: E($i)(S.isStreaming(Y) ? S.displayText(Y, V.message || "") : V.message || "")
                }, null, 10, Mp),
                S.showCitations && !S.isStreaming(Y) && V.sources && V.sources.length ? (k(), A("div", Dp, [
                  R[8] || (R[8] = y("span", { class: "askai__label" }, "Sources", -1)),
                  (k(!0), A($e, null, xt(V.sources, (Se, Ue) => (k(), A("span", {
                    key: Ue,
                    class: "askai__source",
                    title: S.citationTooltip(Se)
                  }, te(S.citationLabel(Se)), 9, Fp))), 128))
                ])) : ne("", !0)
              ], 64))
            ], 8, Op))), 128)),
            S.loading ? (k(), A("div", $p, [
              R[9] || (R[9] = y("span", { class: "askai__dot" }, null, -1)),
              R[10] || (R[10] = y("span", { class: "askai__dot" }, null, -1)),
              R[11] || (R[11] = y("span", { class: "askai__dot" }, null, -1)),
              y("span", Bp, te(S.showCitations ? "Searching the knowledge base" : "Thinking"), 1)
            ])) : ne("", !0)
          ], 64)) : (k(), A($e, { key: 0 }, [
            y("div", Ep, [
              y("h2", Cp, te(S.welcomeTitle || `Ask ${S.agentName}`), 1),
              S.welcomeSubtitle ? (k(), A("p", Rp, te(S.welcomeSubtitle), 1)) : ne("", !0)
            ]),
            S.suggestions.length && !S.draft.trim() ? (k(), A("div", Ip, [
              R[7] || (R[7] = y("p", { class: "askai__label" }, "Suggested", -1)),
              (k(!0), A($e, null, xt(S.suggestions, (V) => (k(), A("button", {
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
              ], 8, Lp))), 128))
            ])) : ne("", !0)
          ], 64))
        ], 512)
      ], 512),
      y("div", Up, [
        S.disclaimer ? (k(), A("span", zp, te(S.disclaimer), 1)) : ne("", !0),
        R[12] || (R[12] = y("a", {
          class: "askai__brand",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Powered by Growmiq mini", -1))
      ])
    ]));
  }
}), Xc = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, Hp = /* @__PURE__ */ Xc(qp, [["__scopeId", "data-v-213b5b9d"]]), Ws = [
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
], Wp = (e) => (e || "").split("").reduce((t, n) => t + n.charCodeAt(0), 0) % Ws.length, jp = (e) => {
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
}, Vp = (e, t) => {
  const n = typeof t == "number" && Number.isFinite(t) ? t : Wp(e);
  return jp(n);
}, ml = (e) => {
  var t;
  return !!((t = e == null ? void 0 : e.attributes) != null && t.end_chat);
}, _l = "AI can make mistakes. Check important info.";
function Kp(e, t = !1) {
  return e !== !1 && !t;
}
const Zc = (e) => !!e && (/^https?:\/\//i.test(e) || e.startsWith("data:")), Gp = (e, t) => e ? Zc(e) || e.startsWith("blob:") ? e : `${t.replace(/\/api\/v1\/?$/, "")}${e.startsWith("/") ? "" : "/"}${e}` : "";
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
  return Gp(e, ri.API_URL);
}
function Yp(e) {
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
function Jp(e, t) {
  const n = oe([]), s = oe(!1), i = oe(null), r = (R) => {
    if (R === 0) return "0 Bytes";
    const V = 1024, Y = ["Bytes", "KB", "MB", "GB"], Se = Math.floor(Math.log(R) / Math.log(V));
    return parseFloat((R / Math.pow(V, Se)).toFixed(2)) + " " + Y[Se];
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
  }, M = async (R) => {
    var Se;
    const V = (Se = R.clipboardData) == null ? void 0 : Se.items;
    if (!V) return;
    const Y = [];
    for (const Ue of Array.from(V))
      if (Ue.kind === "file") {
        const Ye = Ue.getAsFile();
        Ye && Y.push(Ye);
      }
    Y.length > 0 && await G(Y);
  }, D = async (R, V = 500) => new Promise((Y, Se) => {
    const Ue = new FileReader();
    Ue.onload = (Ye) => {
      var ye;
      const Re = new Image();
      Re.onload = () => {
        const Ze = document.createElement("canvas");
        let tt = Re.width, at = Re.height;
        const fe = 1920;
        (tt > fe || at > fe) && (tt > at ? (at = at / tt * fe, tt = fe) : (tt = tt / at * fe, at = fe)), Ze.width = tt, Ze.height = at;
        const ge = Ze.getContext("2d");
        if (!ge) {
          Se(new Error("Failed to get canvas context"));
          return;
        }
        ge.drawImage(Re, 0, 0, tt, at);
        let le = 0.9;
        const lt = () => {
          Ze.toBlob((st) => {
            if (!st) {
              Se(new Error("Failed to compress image"));
              return;
            }
            if (st.size / 1024 > V && le > 0.3)
              le -= 0.1, lt();
            else {
              const ve = new FileReader();
              ve.onload = () => {
                const ze = ve.result.split(",")[1];
                Y({ blob: st, base64: ze });
              }, ve.readAsDataURL(st);
            }
          }, R.type === "image/png" ? "image/png" : "image/jpeg", le);
        };
        lt();
      }, Re.onerror = () => Se(new Error("Failed to load image")), Re.src = (ye = Ye.target) == null ? void 0 : ye.result;
    }, Ue.onerror = () => Se(new Error("Failed to read file")), Ue.readAsDataURL(R);
  }), G = async (R) => {
    if (n.value.length >= 3) {
      alert("Maximum 3 files allowed per message");
      return;
    }
    const Ye = 3 - n.value.length, Re = R.slice(0, Ye);
    R.length > Ye && alert(`Only ${Ye} more file(s) can be uploaded. Maximum 3 files per message.`);
    for (const ye of Re)
      try {
        if (n.value.some((fe) => fe.filename === ye.name)) {
          console.warn(`File ${ye.name} is already selected`), alert(`File "${ye.name}" is already selected`);
          continue;
        }
        const tt = ye.type.startsWith("image/"), at = tt ? 5242880 : 10485760;
        if (ye.size > at) {
          const fe = at / 1048576;
          console.error(`File ${ye.name} is too large. Maximum size is ${fe}MB`), alert(`File "${ye.name}" is too large. Maximum size for ${tt ? "images" : "documents"} is ${fe}MB`);
          continue;
        }
        if (tt)
          try {
            const { blob: fe, base64: ge } = await D(ye, 500), le = fe.size;
            console.log(`Compressed ${ye.name}: ${(ye.size / 1024).toFixed(2)}KB → ${(le / 1024).toFixed(2)}KB`), n.value.push({
              content: ge,
              filename: ye.name,
              type: ye.type,
              size: le,
              url: URL.createObjectURL(fe),
              file_url: URL.createObjectURL(fe)
            });
          } catch (fe) {
            console.error("Image compression failed, uploading original:", fe);
            const ge = new FileReader();
            ge.onload = (le) => {
              var ke;
              const st = ((ke = le.target) == null ? void 0 : ke.result).split(",")[1];
              n.value.push({
                content: st,
                filename: ye.name,
                type: ye.type,
                size: ye.size,
                url: URL.createObjectURL(ye),
                file_url: URL.createObjectURL(ye)
              });
            }, ge.readAsDataURL(ye);
          }
        else {
          const fe = new FileReader();
          fe.onload = (ge) => {
            var st;
            const lt = ((st = ge.target) == null ? void 0 : st.result).split(",")[1];
            n.value.push({
              content: lt,
              filename: ye.name,
              type: ye.type || "application/octet-stream",
              size: ye.size,
              url: "",
              file_url: ""
            });
          }, fe.readAsDataURL(ye);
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
          const Se = {};
          e.value && (Se.Authorization = `Bearer ${e.value}`);
          const Ue = await fetch(`${ri.API_URL}/files/upload/${Y}`, {
            method: "DELETE",
            headers: Se
          });
          if (Ue.ok)
            console.log("File deleted successfully from backend.");
          else {
            const Ye = await Ue.json();
            console.error("Failed to delete file:", Ye.detail);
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
function Qp(e, t) {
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
const eg = (e) => {
  let t = e.length * 0.75, n = e.length, s, i = 0, r, o, a, l;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  const d = new ArrayBuffer(t), f = new Uint8Array(d);
  for (s = 0; s < n; s += 4)
    r = js[e.charCodeAt(s)], o = js[e.charCodeAt(s + 1)], a = js[e.charCodeAt(s + 2)], l = js[e.charCodeAt(s + 3)], f[i++] = r << 2 | o >> 4, f[i++] = (o & 15) << 4 | a >> 2, f[i++] = (a & 3) << 6 | l & 63;
  return d;
}, tg = typeof ArrayBuffer == "function", Go = (e, t) => {
  if (typeof e != "string")
    return {
      type: "message",
      data: tu(e, t)
    };
  const n = e.charAt(0);
  return n === "b" ? {
    type: "message",
    data: ng(e.substring(1), t)
  } : Bi[n] ? e.length > 1 ? {
    type: Bi[n],
    data: e.substring(1)
  } : {
    type: Bi[n]
  } : go;
}, ng = (e, t) => {
  if (tg) {
    const n = eg(e);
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
}, nu = "", sg = (e, t) => {
  const n = e.length, s = new Array(n);
  let i = 0;
  e.forEach((r, o) => {
    Ko(r, !1, (a) => {
      s[o] = a, ++i === n && t(s.join(nu));
    });
  });
}, ig = (e, t) => {
  const n = e.split(nu), s = [];
  for (let i = 0; i < n.length; i++) {
    const r = Go(n[i], t);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function rg() {
  return new TransformStream({
    transform(e, t) {
      Qp(e, (n) => {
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
function og(e, t) {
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
  if (e) return ag(e);
}
function ag(e) {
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
const gr = typeof Promise == "function" && typeof Promise.resolve == "function" ? (t) => Promise.resolve().then(t) : (t, n) => n(t, 0), jt = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), lg = "arraybuffer";
function iu(e, ...t) {
  return t.reduce((n, s) => (e.hasOwnProperty(s) && (n[s] = e[s]), n), {});
}
const cg = jt.setTimeout, ug = jt.clearTimeout;
function mr(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = cg.bind(jt), e.clearTimeoutFn = ug.bind(jt)) : (e.setTimeoutFn = jt.setTimeout.bind(jt), e.clearTimeoutFn = jt.clearTimeout.bind(jt));
}
const fg = 1.33;
function hg(e) {
  return typeof e == "string" ? dg(e) : Math.ceil((e.byteLength || e.size) * fg);
}
function dg(e) {
  let t = 0, n = 0;
  for (let s = 0, i = e.length; s < i; s++)
    t = e.charCodeAt(s), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (s++, n += 4);
  return n;
}
function ru() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function pg(e) {
  let t = "";
  for (let n in e)
    e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t;
}
function gg(e) {
  let t = {}, n = e.split("&");
  for (let s = 0, i = n.length; s < i; s++) {
    let r = n[s].split("=");
    t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
  }
  return t;
}
class mg extends Error {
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
    return super.emitReserved("error", new mg(t, n, s)), this;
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
    const n = pg(t);
    return n.length ? "?" + n : "";
  }
}
class _g extends Yo {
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
    ig(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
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
    this.writable = !1, sg(t, (n) => {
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
const yg = ou;
function vg() {
}
class bg extends _g {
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
      if (this._xhr.onreadystatechange = vg, t)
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
    const e = "onpagehide" in jt ? "pagehide" : "unload";
    addEventListener(e, kl, !1);
  }
}
function kl() {
  for (let e in hn.requests)
    hn.requests.hasOwnProperty(e) && hn.requests[e].abort();
}
const wg = function() {
  const e = au({
    xdomain: !1
  });
  return e && e.responseType !== null;
}();
class kg extends bg {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = wg && !n;
  }
  request(t = {}) {
    return Object.assign(t, { xd: this.xd }, this.opts), new hn(au, this.uri(), t);
  }
}
function au(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || yg))
      return new XMLHttpRequest();
  } catch {
  }
  if (!t)
    try {
      return new jt[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const lu = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class xg extends Yo {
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
const Gr = jt.WebSocket || jt.MozWebSocket;
class Ag extends xg {
  createSocket(t, n, s) {
    return lu ? new Gr(t, n, s) : n ? new Gr(t, n) : new Gr(t);
  }
  doWrite(t, n) {
    this.ws.send(n);
  }
}
class Tg extends Yo {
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
        const n = og(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = t.readable.pipeThrough(n).getReader(), i = rg();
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
const Sg = {
  websocket: Ag,
  webtransport: Tg,
  polling: kg
}, Eg = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, Cg = [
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
  let i = Eg.exec(e || ""), r = {}, o = 14;
  for (; o--; )
    r[Cg[o]] = i[o] || "";
  return n != -1 && s != -1 && (r.source = t, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = Rg(r, r.path), r.queryKey = Ig(r, r.query), r;
}
function Rg(e, t) {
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
class Nn extends dt {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(t, n) {
    if (super(), this.binaryType = lg, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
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
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = gg(this.opts.query)), _o && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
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
      if (i && (n += hg(i)), s > 0 && n > this._maxPayload)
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
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), _o && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const s = Ui.indexOf(this._offlineEventListener);
        s !== -1 && Ui.splice(s, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", t, n), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
}
Nn.protocol = su;
class Lg extends Nn {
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
let Og = class extends Lg {
  constructor(t, n = {}) {
    const s = typeof t == "object" ? t : n;
    (!s.transports || s.transports && typeof s.transports[0] == "string") && (s.transports = (s.transports || ["polling", "websocket", "webtransport"]).map((i) => Sg[i]).filter((i) => !!i)), super(t, s);
  }
};
function Ng(e, t = "", n) {
  let s = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), s = mo(e)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + t, s.href = s.protocol + "://" + r + (n && n.port === s.port ? "" : ":" + s.port), s;
}
const Pg = typeof ArrayBuffer == "function", Mg = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer, cu = Object.prototype.toString, Dg = typeof Blob == "function" || typeof Blob < "u" && cu.call(Blob) === "[object BlobConstructor]", Fg = typeof File == "function" || typeof File < "u" && cu.call(File) === "[object FileConstructor]";
function Xo(e) {
  return Pg && (e instanceof ArrayBuffer || Mg(e)) || Dg && e instanceof Blob || Fg && e instanceof File;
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
function $g(e) {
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
function Bg(e, t) {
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
const Ug = [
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
class zg {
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
    return (t.type === Oe.EVENT || t.type === Oe.ACK) && zi(t) ? this.encodeAsBinary({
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
    const n = $g(t), s = this.encodeAsString(n.packet), i = n.buffers;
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
      const s = n.type === Oe.BINARY_EVENT;
      s || n.type === Oe.BINARY_ACK ? (n.type = s ? Oe.EVENT : Oe.ACK, this.reconstructor = new qg(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n);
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
      case Oe.CONNECT:
        return xl(n);
      case Oe.DISCONNECT:
        return n === void 0;
      case Oe.CONNECT_ERROR:
        return typeof n == "string" || xl(n);
      case Oe.EVENT:
      case Oe.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && Ug.indexOf(n[0]) === -1);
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
class qg {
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
      const n = Bg(this.reconPack, this.buffers);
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
const Hg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Zo,
  Encoder: zg,
  get PacketType() {
    return Oe;
  }
}, Symbol.toStringTag, { value: "Module" }));
function en(e, t, n) {
  return e.on(t, n), function() {
    e.off(t, n);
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
    if (Wg.hasOwnProperty(t))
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
class bo extends dt {
  constructor(t, n) {
    var s;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, mr(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((s = n.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new ms({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || Hg;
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
    this.engine = new Og(this.uri, this.opts);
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
  const n = Ng(e, t.path || "/socket.io"), s = n.source, i = n.id, r = n.path, o = zs[i] && r in zs[i].nsps, a = t.forceNew || t["force new connection"] || t.multiplex === !1 || o;
  let l;
  return a ? l = new bo(s, t) : (zs[i] || (zs[i] = new bo(s, t)), l = zs[i]), n.query && !t.query && (t.query = n.queryKey), l.socket(n.path, t);
}
Object.assign(qi, {
  Manager: bo,
  Socket: uu,
  io: qi,
  connect: qi
});
function jg() {
  const e = oe([]), t = oe(!1), n = oe(""), s = oe(!1), i = oe(!1), r = oe(!1), o = oe("connecting"), a = oe(0), l = 5, d = oe({}), f = oe(null), w = oe("");
  let _ = null, M = null, D = null, G = null, De, he;
  const me = (z) => {
    De = z, z && localStorage.setItem("ctid", z);
  }, we = (z) => {
    he = z;
  }, S = (z) => {
    var m;
    const Ee = De || localStorage.getItem("ctid"), ae = {};
    Ee && (ae.conversation_token = Ee), he && (ae.widget_id = he);
    try {
      ae.page_url = window.parent !== window && ((m = window.parent.location) != null && m.href) ? window.parent.location.href : document.referrer || window.location.href;
    } catch {
      ae.page_url = document.referrer || "";
    }
    return _ = qi(`${ri.WS_URL}/widget`, {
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
    }), _.on("error", Ye), _.on("chat_history", Re), _.on("rating_submitted", ye), _.on("display_form", Ze), _.on("form_submitted", tt), _.on("workflow_state", at), _.on("workflow_proceeded", fe), _;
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
    M = z;
  }, Se = (z) => {
    D = z;
  }, Ue = (z) => {
    G = z;
  }, Ye = (z) => {
    t.value = !1, n.value = _d(z), s.value = !0, setTimeout(() => {
      s.value = !1, n.value = "";
    }, 5e3);
  }, Re = (z) => {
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
  }, ye = (z) => {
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
  }, tt = (z) => {
    console.log("Form submitted confirmation received, clearing currentForm"), f.value = null, z.success && console.log("Form submitted successfully");
  }, at = (z) => {
    console.log("Workflow state received in composable:", z), (z.type === "form" || z.type === "display_form") && (console.log("Setting currentForm from workflow state:", z.form_data), f.value = z.form_data), D && D(z);
  }, fe = (z) => {
    console.log("Workflow proceeded in composable:", z), G && G(z);
  }, ge = async (z, Ee) => {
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
  }, st = async () => {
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
    ae.length > 0 && (m.attachments = ae.map((g, x) => {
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
      files: ae
      // Send files with base64 content
    }), r.value = !0;
  }, ve = () => {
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
        ve(), Ee();
        return;
      }
      let ae = !1;
      const m = () => {
        ae || (ae = !0, clearTimeout(g), _ == null || _.off("chat_ended", m), ve(), Ee());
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
      _ && (_.removeAllListeners(), _.disconnect(), _ = null), M = null, D = null, G = null;
    },
    humanAgent: d,
    onTakeover: Y,
    submitRating: ge,
    currentForm: f,
    submitForm: le,
    getWorkflowState: lt,
    proceedWorkflow: st,
    onWorkflowState: Se,
    onWorkflowProceeded: Ue,
    currentSessionId: w,
    setToken: me,
    setWidgetId: we,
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
function Vg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Yr = { exports: {} }, Al;
function Kg() {
  return Al || (Al = 1, function(e) {
    (function() {
      function t(h, v, C) {
        return h.call.apply(h.bind, arguments);
      }
      function n(h, v, C) {
        if (!h) throw Error();
        if (2 < arguments.length) {
          var T = Array.prototype.slice.call(arguments, 2);
          return function() {
            var F = Array.prototype.slice.call(arguments);
            return Array.prototype.unshift.apply(F, T), h.apply(v, F);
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
      function a(h, v, C, T) {
        if (v = h.c.createElement(v), C) for (var F in C) C.hasOwnProperty(F) && (F == "style" ? v.style.cssText = C[F] : v.setAttribute(F, C[F]));
        return T && v.appendChild(h.c.createTextNode(T)), v;
      }
      function l(h, v, C) {
        h = h.c.getElementsByTagName(v)[0], h || (h = document.documentElement), h.insertBefore(C, h.lastChild);
      }
      function d(h) {
        h.parentNode && h.parentNode.removeChild(h);
      }
      function f(h, v, C) {
        v = v || [], C = C || [];
        for (var T = h.className.split(/\s+/), F = 0; F < v.length; F += 1) {
          for (var Q = !1, Z = 0; Z < T.length; Z += 1) if (v[F] === T[Z]) {
            Q = !0;
            break;
          }
          Q || T.push(v[F]);
        }
        for (v = [], F = 0; F < T.length; F += 1) {
          for (Q = !1, Z = 0; Z < C.length; Z += 1) if (T[F] === C[Z]) {
            Q = !0;
            break;
          }
          Q || v.push(T[F]);
        }
        h.className = v.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
      }
      function w(h, v) {
        for (var C = h.className.split(/\s+/), T = 0, F = C.length; T < F; T++) if (C[T] == v) return !0;
        return !1;
      }
      function _(h) {
        return h.o.location.hostname || h.a.location.hostname;
      }
      function M(h, v, C) {
        function T() {
          de && F && Q && (de(Z), de = null);
        }
        v = a(h, "link", { rel: "stylesheet", href: v, media: "all" });
        var F = !1, Q = !0, Z = null, de = C || null;
        o ? (v.onload = function() {
          F = !0, T();
        }, v.onerror = function() {
          F = !0, Z = Error("Stylesheet failed to load"), T();
        }) : setTimeout(function() {
          F = !0, T();
        }, 0), l(h, "head", v);
      }
      function D(h, v, C, T) {
        var F = h.c.getElementsByTagName("head")[0];
        if (F) {
          var Q = a(h, "script", { src: v }), Z = !1;
          return Q.onload = Q.onreadystatechange = function() {
            Z || this.readyState && this.readyState != "loaded" && this.readyState != "complete" || (Z = !0, C && C(null), Q.onload = Q.onreadystatechange = null, Q.parentNode.tagName == "HEAD" && F.removeChild(Q));
          }, F.appendChild(Q), setTimeout(function() {
            Z || (Z = !0, C && C(Error("Script load timeout")));
          }, T || 5e3), Q;
        }
        return null;
      }
      function G() {
        this.a = 0, this.c = null;
      }
      function De(h) {
        return h.a++, function() {
          h.a--, me(h);
        };
      }
      function he(h, v) {
        h.c = v, me(h);
      }
      function me(h) {
        h.a == 0 && h.c && (h.c(), h.c = null);
      }
      function we(h) {
        this.a = h || "-";
      }
      we.prototype.c = function(h) {
        for (var v = [], C = 0; C < arguments.length; C++) v.push(arguments[C].replace(/[\W_]+/g, "").toLowerCase());
        return v.join(this.a);
      };
      function S(h, v) {
        this.c = h, this.f = 4, this.a = "n";
        var C = (v || "n4").match(/^([nio])([1-9])$/i);
        C && (this.a = C[1], this.f = parseInt(C[2], 10));
      }
      function R(h) {
        return Se(h) + " " + (h.f + "00") + " 300px " + V(h.c);
      }
      function V(h) {
        var v = [];
        h = h.split(/,\s*/);
        for (var C = 0; C < h.length; C++) {
          var T = h[C].replace(/['"]/g, "");
          T.indexOf(" ") != -1 || /^\d/.test(T) ? v.push("'" + T + "'") : v.push(T);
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
      function Ue(h) {
        var v = 4, C = "n", T = null;
        return h && ((T = h.match(/(normal|oblique|italic)/i)) && T[1] && (C = T[1].substr(0, 1).toLowerCase()), (T = h.match(/([1-9]00|normal|bold)/i)) && T[1] && (/bold/i.test(T[1]) ? v = 7 : /[1-9]00/.test(T[1]) && (v = parseInt(T[1].substr(0, 1), 10)))), C + v;
      }
      function Ye(h, v) {
        this.c = h, this.f = h.o.document.documentElement, this.h = v, this.a = new we("-"), this.j = v.events !== !1, this.g = v.classes !== !1;
      }
      function Re(h) {
        h.g && f(h.f, [h.a.c("wf", "loading")]), Ze(h, "loading");
      }
      function ye(h) {
        if (h.g) {
          var v = w(h.f, h.a.c("wf", "active")), C = [], T = [h.a.c("wf", "loading")];
          v || C.push(h.a.c("wf", "inactive")), f(h.f, C, T);
        }
        Ze(h, "inactive");
      }
      function Ze(h, v, C) {
        h.j && h.h[v] && (C ? h.h[v](C.c, Y(C)) : h.h[v]());
      }
      function tt() {
        this.c = {};
      }
      function at(h, v, C) {
        var T = [], F;
        for (F in v) if (v.hasOwnProperty(F)) {
          var Q = h.c[F];
          Q && T.push(Q(v[F], C));
        }
        return T;
      }
      function fe(h, v) {
        this.c = h, this.f = v, this.a = a(this.c, "span", { "aria-hidden": "true" }, this.f);
      }
      function ge(h) {
        l(h.c, "body", h.a);
      }
      function le(h) {
        return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + V(h.c) + ";" + ("font-style:" + Se(h) + ";font-weight:" + (h.f + "00") + ";");
      }
      function lt(h, v, C, T, F, Q) {
        this.g = h, this.j = v, this.a = T, this.c = C, this.f = F || 3e3, this.h = Q || void 0;
      }
      lt.prototype.start = function() {
        var h = this.c.o.document, v = this, C = i(), T = new Promise(function(Z, de) {
          function Te() {
            i() - C >= v.f ? de() : h.fonts.load(R(v.a), v.h).then(function(Ke) {
              1 <= Ke.length ? Z() : setTimeout(Te, 25);
            }, function() {
              de();
            });
          }
          Te();
        }), F = null, Q = new Promise(function(Z, de) {
          F = setTimeout(de, v.f);
        });
        Promise.race([Q, T]).then(function() {
          F && (clearTimeout(F), F = null), v.g(v.a);
        }, function() {
          v.j(v.a);
        });
      };
      function st(h, v, C, T, F, Q, Z) {
        this.v = h, this.B = v, this.c = C, this.a = T, this.s = Z || "BESbswy", this.f = {}, this.w = F || 3e3, this.u = Q || null, this.m = this.j = this.h = this.g = null, this.g = new fe(this.c, this.s), this.h = new fe(this.c, this.s), this.j = new fe(this.c, this.s), this.m = new fe(this.c, this.s), h = new S(this.a.c + ",serif", Y(this.a)), h = le(h), this.g.a.style.cssText = h, h = new S(this.a.c + ",sans-serif", Y(this.a)), h = le(h), this.h.a.style.cssText = h, h = new S("serif", Y(this.a)), h = le(h), this.j.a.style.cssText = h, h = new S("sans-serif", Y(this.a)), h = le(h), this.m.a.style.cssText = h, ge(this.g), ge(this.h), ge(this.j), ge(this.m);
      }
      var ke = { D: "serif", C: "sans-serif" }, ve = null;
      function ze() {
        if (ve === null) {
          var h = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
          ve = !!h && (536 > parseInt(h[1], 10) || parseInt(h[1], 10) === 536 && 11 >= parseInt(h[2], 10));
        }
        return ve;
      }
      st.prototype.start = function() {
        this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, this.A = i(), Ie(this);
      };
      function rt(h, v, C) {
        for (var T in ke) if (ke.hasOwnProperty(T) && v === h.f[ke[T]] && C === h.f[ke[T]]) return !0;
        return !1;
      }
      function Ie(h) {
        var v = h.g.a.offsetWidth, C = h.h.a.offsetWidth, T;
        (T = v === h.f.serif && C === h.f["sans-serif"]) || (T = ze() && rt(h, v, C)), T ? i() - h.A >= h.w ? ze() && rt(h, v, C) && (h.u === null || h.u.hasOwnProperty(h.a.c)) ? ut(h, h.v) : ut(h, h.B) : gt(h) : ut(h, h.v);
      }
      function gt(h) {
        setTimeout(s(function() {
          Ie(this);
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
        v.g && f(v.f, [v.a.c("wf", h.c, Y(h).toString(), "active")], [v.a.c("wf", h.c, Y(h).toString(), "loading"), v.a.c("wf", h.c, Y(h).toString(), "inactive")]), Ze(v, "fontactive", h), this.m = !0, Ee(this);
      }, mt.prototype.h = function(h) {
        var v = this.a;
        if (v.g) {
          var C = w(v.f, v.a.c("wf", h.c, Y(h).toString(), "active")), T = [], F = [v.a.c("wf", h.c, Y(h).toString(), "loading")];
          C || T.push(v.a.c("wf", h.c, Y(h).toString(), "inactive")), f(v.f, T, F);
        }
        Ze(v, "fontinactive", h), Ee(this);
      };
      function Ee(h) {
        --h.f == 0 && h.j && (h.m ? (h = h.a, h.g && f(h.f, [h.a.c("wf", "active")], [h.a.c("wf", "loading"), h.a.c("wf", "inactive")]), Ze(h, "active")) : ye(h.a));
      }
      function ae(h) {
        this.j = h, this.a = new tt(), this.h = 0, this.f = this.g = !0;
      }
      ae.prototype.load = function(h) {
        this.c = new r(this.j, h.context || this.j), this.g = h.events !== !1, this.f = h.classes !== !1, g(this, new Ye(this.c, h), h);
      };
      function m(h, v, C, T, F) {
        var Q = --h.h == 0;
        (h.f || h.g) && setTimeout(function() {
          var Z = F || null, de = T || null || {};
          if (C.length === 0 && Q) ye(v.a);
          else {
            v.f += C.length, Q && (v.j = Q);
            var Te, Ke = [];
            for (Te = 0; Te < C.length; Te++) {
              var Ne = C[Te], _t = de[Ne.c], wt = v.a, Pe = Ne;
              if (wt.g && f(wt.f, [wt.a.c("wf", Pe.c, Y(Pe).toString(), "loading")]), Ze(wt, "fontloading", Pe), wt = null, z === null) if (window.FontFace) {
                var Pe = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), ft = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                z = Pe ? 42 < parseInt(Pe[1], 10) : !ft;
              } else z = !1;
              z ? wt = new lt(s(v.g, v), s(v.h, v), v.c, Ne, v.s, _t) : wt = new st(s(v.g, v), s(v.h, v), v.c, Ne, v.s, Z, _t), Ke.push(wt);
            }
            for (Te = 0; Te < Ke.length; Te++) Ke[Te].start();
          }
        }, 0);
      }
      function g(h, v, C) {
        var F = [], T = C.timeout;
        Re(v);
        var F = at(h.a, C, h.c), Q = new mt(h.c, v, T);
        for (h.h = F.length, v = 0, C = F.length; v < C; v++) F[v].load(function(Z, de, Te) {
          m(h, Q, Z, de, Te);
        });
      }
      function x(h, v) {
        this.c = h, this.a = v;
      }
      x.prototype.load = function(h) {
        function v() {
          if (Q["__mti_fntLst" + T]) {
            var Z = Q["__mti_fntLst" + T](), de = [], Te;
            if (Z) for (var Ke = 0; Ke < Z.length; Ke++) {
              var Ne = Z[Ke].fontfamily;
              Z[Ke].fontStyle != null && Z[Ke].fontWeight != null ? (Te = Z[Ke].fontStyle + Z[Ke].fontWeight, de.push(new S(Ne, Te))) : de.push(new S(Ne));
            }
            h(de);
          } else setTimeout(function() {
            v();
          }, 50);
        }
        var C = this, T = C.a.projectId, F = C.a.version;
        if (T) {
          var Q = C.c.o;
          D(this.c, (C.a.api || "https://fast.fonts.net/jsapi") + "/" + T + ".js" + (F ? "?v=" + F : ""), function(Z) {
            Z ? h([]) : (Q["__MonotypeConfiguration__" + T] = function() {
              return C.a;
            }, v());
          }).id = "__MonotypeAPIScript__" + T;
        } else h([]);
      };
      function N(h, v) {
        this.c = h, this.a = v;
      }
      N.prototype.load = function(h) {
        var v, C, T = this.a.urls || [], F = this.a.families || [], Q = this.a.testStrings || {}, Z = new G();
        for (v = 0, C = T.length; v < C; v++) M(this.c, T[v], De(Z));
        var de = [];
        for (v = 0, C = F.length; v < C; v++) if (T = F[v].split(":"), T[1]) for (var Te = T[1].split(","), Ke = 0; Ke < Te.length; Ke += 1) de.push(new S(T[0], Te[Ke]));
        else de.push(new S(T[0]));
        he(Z, function() {
          h(de, Q);
        });
      };
      function L(h, v) {
        h ? this.c = h : this.c = O, this.a = [], this.f = [], this.g = v || "";
      }
      var O = "https://fonts.googleapis.com/css";
      function q(h, v) {
        for (var C = v.length, T = 0; T < C; T++) {
          var F = v[T].split(":");
          F.length == 3 && h.f.push(F.pop());
          var Q = "";
          F.length == 2 && F[1] != "" && (Q = ":"), h.a.push(F.join(Q));
        }
      }
      function B(h) {
        if (h.a.length == 0) throw Error("No fonts to load!");
        if (h.c.indexOf("kit=") != -1) return h.c;
        for (var v = h.a.length, C = [], T = 0; T < v; T++) C.push(h.a[T].replace(/ /g, "+"));
        return v = h.c + "?family=" + C.join("%7C"), 0 < h.f.length && (v += "&subset=" + h.f.join(",")), 0 < h.g.length && (v += "&text=" + encodeURIComponent(h.g)), v;
      }
      function $(h) {
        this.f = h, this.a = [], this.c = {};
      }
      var P = { latin: "BESbswy", "latin-ext": "çöüğş", cyrillic: "йяЖ", greek: "αβΣ", khmer: "កខគ", Hanuman: "កខគ" }, se = { thin: "1", extralight: "2", "extra-light": "2", ultralight: "2", "ultra-light": "2", light: "3", regular: "4", book: "4", medium: "5", "semi-bold": "6", semibold: "6", "demi-bold": "6", demibold: "6", bold: "7", "extra-bold": "8", extrabold: "8", "ultra-bold": "8", ultrabold: "8", black: "9", heavy: "9", l: "3", r: "4", b: "7" }, H = { i: "i", italic: "i", n: "n", normal: "n" }, K = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
      function J(h) {
        for (var v = h.f.length, C = 0; C < v; C++) {
          var T = h.f[C].split(":"), F = T[0].replace(/\+/g, " "), Q = ["n4"];
          if (2 <= T.length) {
            var Z, de = T[1];
            if (Z = [], de) for (var de = de.split(","), Te = de.length, Ke = 0; Ke < Te; Ke++) {
              var Ne;
              if (Ne = de[Ke], Ne.match(/^[\w-]+$/)) {
                var _t = K.exec(Ne.toLowerCase());
                if (_t == null) Ne = "";
                else {
                  if (Ne = _t[2], Ne = Ne == null || Ne == "" ? "n" : H[Ne], _t = _t[1], _t == null || _t == "") _t = "4";
                  else var wt = se[_t], _t = wt || (isNaN(_t) ? "4" : _t.substr(0, 1));
                  Ne = [Ne, _t].join("");
                }
              } else Ne = "";
              Ne && Z.push(Ne);
            }
            0 < Z.length && (Q = Z), T.length == 3 && (T = T[2], Z = [], T = T ? T.split(",") : Z, 0 < T.length && (T = P[T[0]]) && (h.c[F] = T));
          }
          for (h.c[F] || (T = P[F]) && (h.c[F] = T), T = 0; T < Q.length; T += 1) h.a.push(new S(F, Q[T]));
        }
      }
      function ce(h, v) {
        this.c = h, this.a = v;
      }
      var Ae = { Arimo: !0, Cousine: !0, Tinos: !0 };
      ce.prototype.load = function(h) {
        var v = new G(), C = this.c, T = new L(this.a.api, this.a.text), F = this.a.families;
        q(T, F);
        var Q = new $(F);
        J(Q), M(C, B(T), De(v)), he(v, function() {
          h(Q.a, Q.c, Ae);
        });
      };
      function j(h, v) {
        this.c = h, this.a = v;
      }
      j.prototype.load = function(h) {
        var v = this.a.id, C = this.c.o;
        v ? D(this.c, (this.a.api || "https://use.typekit.net") + "/" + v + ".js", function(T) {
          if (T) h([]);
          else if (C.Typekit && C.Typekit.config && C.Typekit.config.fn) {
            T = C.Typekit.config.fn;
            for (var F = [], Q = 0; Q < T.length; Q += 2) for (var Z = T[Q], de = T[Q + 1], Te = 0; Te < de.length; Te++) F.push(new S(Z, de[Te]));
            try {
              C.Typekit.load({ events: !1, classes: !1, async: !0 });
            } catch {
            }
            h(F);
          }
        }, 2e3) : h([]);
      };
      function Ve(h, v) {
        this.c = h, this.f = v, this.a = [];
      }
      Ve.prototype.load = function(h) {
        var v = this.f.id, C = this.c.o, T = this;
        v ? (C.__webfontfontdeckmodule__ || (C.__webfontfontdeckmodule__ = {}), C.__webfontfontdeckmodule__[v] = function(F, Q) {
          for (var Z = 0, de = Q.fonts.length; Z < de; ++Z) {
            var Te = Q.fonts[Z];
            T.a.push(new S(Te.name, Ue("font-weight:" + Te.weight + ";font-style:" + Te.style)));
          }
          h(T.a);
        }, D(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + _(this.c) + "/" + v + ".js", function(F) {
          F && h([]);
        })) : h([]);
      };
      var xe = new ae(window);
      xe.a.c.custom = function(h, v) {
        return new N(v, h);
      }, xe.a.c.fontdeck = function(h, v) {
        return new Ve(v, h);
      }, xe.a.c.monotype = function(h, v) {
        return new x(v, h);
      }, xe.a.c.typekit = function(h, v) {
        return new j(v, h);
      }, xe.a.c.google = function(h, v) {
        return new ce(v, h);
      };
      var Je = { load: s(xe.load, xe) };
      e.exports ? e.exports = Je : (window.WebFont = Je, window.WebFontConfig && xe.load(window.WebFontConfig));
    })();
  }(Yr)), Yr.exports;
}
var Gg = Kg();
const Yg = /* @__PURE__ */ Vg(Gg), Tl = [
  "Space Grotesk:400,500,600,700",
  "Instrument Sans:400,500,600",
  "JetBrains Mono:400,500,600"
], Xg = (e) => {
  const t = [...Tl], n = (e == null ? void 0 : e.split(",")[0].trim().replace(/['"]/g, "")) || "", s = Tl.some(
    (i) => i.toLowerCase().startsWith(n.toLowerCase())
  );
  n && !s && t.push(n), Yg.load({
    google: { families: t },
    active: () => {
      if (!e) return;
      const i = document.querySelector(".chat-container");
      i && (i.style.fontFamily = e.includes(",") ? e : `"${e}", system-ui, sans-serif`);
    }
  });
};
function Zg() {
  const e = oe({}), t = oe(""), n = (i) => {
    var r;
    e.value = i, i.photo_url && (e.value.photo_url = i.photo_url), Xg(i.font_family), window.parent.postMessage({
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
const Jg = 13, Qg = 24;
function em(e, t) {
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
    t == null || t(), o(D === " " ? Qg : Jg);
  };
  Kt(() => e.value.length, (f, w) => {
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
  return ai(() => {
    i && clearTimeout(i);
  }), { displayText: l, isStreaming: d };
}
function tm(e) {
  const t = oe(!0);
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
  }), cr(() => window.addEventListener("message", i)), ai(() => window.removeEventListener("message", i));
}
const nm = {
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
}, sm = {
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
}, im = {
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
}, rm = {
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
}, om = {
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
}, am = {
  GLASS: nm,
  AURORA: sm,
  TERMINAL: im,
  CALM_MINT: rm,
  PLAYFUL: om,
  SUNRISE: Hi,
  CHATBOT: Hi,
  ASK_ANYTHING: Hi
}, lm = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", Sl = "'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
function cm(e) {
  return Math.max(4, Math.round(e * 0.3));
}
function El(e) {
  const t = (e || "").replace("#", "");
  if (t.length < 6) return "#0B0C10";
  const n = parseInt(t.slice(0, 2), 16), s = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
  return (0.299 * n + 0.587 * s + 0.114 * i) / 255 > 0.62 ? "#0B0C10" : "#FFFFFF";
}
function um(e) {
  return am[e || ""] || Hi;
}
const fm = "#212529";
function hm(e, t) {
  const n = um(e), s = (t == null ? void 0 : t.chat_background_color) || "", i = /^#[0-9a-fA-F]{6}$/.test(s), r = s || n.card, o = (t == null ? void 0 : t.chat_text_color) || "", l = /^#[0-9a-fA-F]{6}$/.test(o) && o.toLowerCase() !== fm ? o : i ? ps(s) ? "#FFFFFF" : "#111111" : n.text, d = i ? ps(s) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" : n.muted, f = i ? md(s, 20) : n.agentBg, w = (t == null ? void 0 : t.accent_color) || n.accent, _ = i ? !ps(s) : n.light, M = El(w) === "#0B0C10", D = _ === M ? d : w, G = n.mono ? lm : t != null && t.font_family ? `${t.font_family}, ${Sl}` : Sl;
  return {
    "--cm-card": r,
    "--cm-text": l,
    "--cm-muted": d,
    "--cm-agent-bg": f,
    "--cm-accent": w,
    "--cm-on-accent": El(w),
    "--cm-presence": D,
    "--cm-border": n.border,
    "--cm-glow": n.glow,
    "--cm-radius": `${n.radius}px`,
    "--cm-bubble": `${n.bubble}px`,
    "--cm-bubble-tail": `${cm(n.bubble)}px`,
    "--cm-field-radius": n.mono ? "7px" : "12px",
    "--cm-avatar-radius": n.mono ? "28%" : "50%",
    "--cm-hairline": n.light ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.08)",
    "--cm-body-font": G
  };
}
function dm() {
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
const pm = {
  key: 0,
  class: "widget-unavailable-overlay"
}, gm = {
  key: 1,
  class: "auth-error-overlay"
}, mm = { class: "auth-error-card" }, _m = { class: "auth-error-message" }, ym = {
  key: 0,
  class: "initializing-overlay"
}, vm = {
  key: 0,
  class: "connecting-message"
}, bm = {
  key: 1,
  class: "failed-message"
}, wm = { class: "welcome-content" }, km = { class: "welcome-header" }, xm = ["src", "alt"], Am = { class: "welcome-title" }, Tm = { class: "welcome-subtitle" }, Sm = { class: "welcome-input-container" }, Em = {
  key: 0,
  class: "email-input"
}, Cm = ["disabled"], Rm = { class: "welcome-message-input" }, Im = ["placeholder", "disabled"], Lm = ["disabled"], Om = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Nm = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Pm = { class: "landing-page-content" }, Mm = { class: "landing-page-header" }, Dm = { class: "landing-page-heading" }, Fm = { class: "landing-page-text" }, $m = { class: "landing-page-actions" }, Bm = { class: "form-fullscreen-content" }, Um = {
  key: 0,
  class: "form-header"
}, zm = {
  key: 0,
  class: "form-title"
}, qm = {
  key: 1,
  class: "form-description"
}, Hm = { class: "form-fields" }, Wm = ["for"], jm = {
  key: 0,
  class: "required-indicator"
}, Vm = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "autocomplete", "inputmode"], Km = ["id", "placeholder", "required", "min", "max", "value", "onInput"], Gm = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput"], Ym = ["id", "required", "value", "onChange"], Xm = { value: "" }, Zm = ["value"], Jm = {
  key: 4,
  class: "checkbox-field"
}, Qm = ["id", "required", "checked", "onChange"], e_ = { class: "checkbox-label" }, t_ = {
  key: 5,
  class: "radio-group"
}, n_ = ["name", "value", "required", "checked", "onChange"], s_ = { class: "radio-label" }, i_ = {
  key: 6,
  class: "field-error"
}, r_ = { class: "form-actions" }, o_ = ["disabled"], a_ = {
  key: 0,
  class: "loading-spinner-inline"
}, l_ = { key: 1 }, c_ = { class: "header-content" }, u_ = ["src", "alt"], f_ = { class: "header-info" }, h_ = { class: "header-actions" }, d_ = ["title", "aria-label"], p_ = ["disabled", "title", "aria-label"], g_ = {
  key: 0,
  class: "new-chat-hint"
}, m_ = { key: 0 }, __ = { class: "ask-anything-header" }, y_ = ["src", "alt"], v_ = { class: "header-info" }, b_ = {
  key: 3,
  class: "loading-history"
}, w_ = { class: "cm-email-gate-title" }, k_ = ["disabled"], x_ = {
  key: 0,
  class: "cm-email-gate-error"
}, A_ = ["disabled"], T_ = {
  key: 0,
  class: "cm-welcome-block"
}, S_ = { class: "message agent-message cm-welcome-row" }, E_ = ["src", "alt"], C_ = {
  key: 0,
  class: "cm-msg-avatar",
  "aria-hidden": "true"
}, R_ = ["src"], I_ = ["src"], L_ = { class: "message-col" }, O_ = {
  key: 0,
  class: "rating-content"
}, N_ = { class: "rating-prompt" }, P_ = ["onMouseover", "onMouseleave", "onClick", "disabled"], M_ = {
  key: 0,
  class: "feedback-wrapper"
}, D_ = { class: "feedback-section" }, F_ = ["onUpdate:modelValue", "disabled"], $_ = { class: "feedback-counter" }, B_ = ["onClick", "disabled"], U_ = {
  key: 1,
  class: "submitted-feedback-wrapper"
}, z_ = { class: "submitted-feedback" }, q_ = { class: "submitted-feedback-text" }, H_ = {
  key: 2,
  class: "submitted-message"
}, W_ = {
  key: 1,
  class: "form-content"
}, j_ = {
  key: 0,
  class: "form-header"
}, V_ = {
  key: 0,
  class: "form-title"
}, K_ = {
  key: 1,
  class: "form-description"
}, G_ = { class: "form-fields" }, Y_ = ["for"], X_ = {
  key: 0,
  class: "required-indicator"
}, Z_ = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "disabled", "autocomplete", "inputmode"], J_ = ["id", "placeholder", "required", "min", "max", "value", "onInput", "disabled"], Q_ = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "disabled"], ey = ["id", "required", "value", "onChange", "disabled"], ty = { value: "" }, ny = ["value"], sy = {
  key: 4,
  class: "checkbox-field"
}, iy = ["id", "checked", "onChange", "disabled"], ry = ["for"], oy = {
  key: 5,
  class: "radio-field"
}, ay = ["id", "name", "value", "checked", "onChange", "disabled"], ly = ["for"], cy = {
  key: 6,
  class: "field-error"
}, uy = { class: "form-actions" }, fy = ["onClick", "disabled"], hy = {
  key: 2,
  class: "user-input-content"
}, dy = {
  key: 0,
  class: "user-input-prompt"
}, py = {
  key: 1,
  class: "user-input-form"
}, gy = ["onUpdate:modelValue", "onKeydown"], my = ["onClick", "disabled"], _y = {
  key: 2,
  class: "user-input-submitted"
}, yy = {
  key: 0,
  class: "user-input-confirmation"
}, vy = {
  key: 3,
  class: "product-message-container"
}, by = ["innerHTML"], wy = {
  key: 1,
  class: "products-carousel"
}, ky = { class: "carousel-items" }, xy = {
  key: 0,
  class: "product-image-compact"
}, Ay = ["src", "alt"], Ty = { class: "product-info-compact" }, Sy = { class: "product-text-area" }, Ey = { class: "product-title-compact" }, Cy = {
  key: 0,
  class: "product-variant-compact"
}, Ry = { class: "product-price-compact" }, Iy = { class: "product-actions-compact" }, Ly = ["onClick"], Oy = {
  key: 2,
  class: "no-products-message"
}, Ny = {
  key: 3,
  class: "no-products-message"
}, Py = ["innerHTML"], My = ["innerHTML"], Dy = {
  key: 2,
  class: "message-attachments"
}, Fy = {
  key: 0,
  class: "attachment-image-container"
}, $y = ["src", "alt", "onClick"], By = { class: "attachment-image-info" }, Uy = ["href"], zy = { class: "attachment-size" }, qy = ["href"], Hy = { class: "attachment-size" }, Wy = {
  key: 0,
  class: "citation-chips"
}, jy = ["title"], Vy = { class: "message-info" }, Ky = {
  key: 0,
  class: "agent-name"
}, Gy = {
  key: 5,
  class: "cm-quick-actions-bar"
}, Yy = ["disabled", "onClick"], Xy = {
  key: 0,
  class: "file-previews-widget"
}, Zy = {
  class: "file-preview-content-widget",
  style: { cursor: "pointer" }
}, Jy = ["src", "alt", "onClick"], Qy = ["onClick"], ev = { class: "file-preview-info-widget" }, tv = { class: "file-preview-name-widget" }, nv = { class: "file-preview-size-widget" }, sv = ["onClick"], iv = {
  key: 1,
  class: "upload-progress-widget"
}, rv = { class: "message-input" }, ov = ["placeholder", "disabled"], av = ["disabled", "title"], lv = ["disabled"], cv = {
  key: 7,
  class: "new-conversation-section"
}, uv = { class: "conversation-ended-message" }, fv = {
  key: 8,
  class: "rating-dialog"
}, hv = { class: "rating-content" }, dv = { class: "star-rating" }, pv = ["onClick"], gv = { class: "rating-actions" }, mv = ["disabled"], _v = {
  key: 0,
  class: "preview-modal-image-container"
}, yv = ["src", "alt"], vv = { class: "preview-modal-filename" }, bv = {
  key: 3,
  class: "widget-loading"
}, qs = "ctid", Cl = 3, wv = "image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls", kv = /* @__PURE__ */ ic({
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
    } = Zg(), { formatCurrency: a } = dm(), {
      messages: l,
      loading: d,
      errorMessage: f,
      showError: w,
      loadingHistory: _,
      hasStartedChat: M,
      connectionStatus: D,
      sendMessage: G,
      endChat: De,
      loadChatHistory: he,
      connect: me,
      reconnect: we,
      cleanup: S,
      humanAgent: R,
      onTakeover: V,
      submitRating: Y,
      submitForm: Se,
      currentForm: Ue,
      getWorkflowState: Ye,
      proceedWorkflow: Re,
      onWorkflowState: ye,
      onWorkflowProceeded: Ze,
      currentSessionId: tt,
      setToken: at,
      setWidgetId: fe,
      startVoice: ge,
      sendVoiceAudio: le,
      stopVoice: lt
    } = jg(), { displayText: st, isStreaming: ke } = em(l, () => hs(() => gi()));
    tm(l);
    const ve = oe(""), ze = oe(!0), rt = oe(""), Ie = oe(!1), gt = (c) => {
      const p = c.target;
      ve.value = p.value;
    };
    let ut = null;
    const mt = () => {
      ut && ut.disconnect(), ut = new MutationObserver((p) => {
        let u = !1, W = !1;
        p.forEach((re) => {
          if (re.type === "childList") {
            const ee = Array.from(re.addedNodes).some(
              (Ge) => {
                var Le;
                return Ge.nodeType === Node.ELEMENT_NODE && (Ge.matches("input, textarea") || ((Le = Ge.querySelector) == null ? void 0 : Le.call(Ge, "input, textarea")));
              }
            ), Me = Array.from(re.removedNodes).some(
              (Ge) => {
                var Le;
                return Ge.nodeType === Node.ELEMENT_NODE && (Ge.matches("input, textarea") || ((Le = Ge.querySelector) == null ? void 0 : Le.call(Ge, "input, textarea")));
              }
            );
            ee && (W = !0, u = !0), Me && (u = !0);
          }
        }), u && (clearTimeout(mt.timeoutId), mt.timeoutId = setTimeout(() => {
          Ee();
        }, W ? 50 : 100));
      });
      const c = document.querySelector(".widget-container") || document.body;
      ut.observe(c, {
        childList: !0,
        subtree: !0
      });
    };
    mt.timeoutId = null;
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
      ve.value = p.value;
    }, x = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), it());
    }, N = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), it());
    }, L = (c) => {
      const p = c.target, u = document.querySelector(".header-menu-container");
      document.querySelector(".header-menu-btn");
      const W = document.querySelector(".header-dropdown-menu");
      W && !(u != null && u.contains(p)) && (W.style.display = "none");
    }, O = oe(!0), q = (c) => !c || c === "undefined" || c === "null" || typeof c == "string" && c.trim() === "" ? null : c, B = oe(q(((ma = window.__INITIAL_DATA__) == null ? void 0 : ma.initialToken) || localStorage.getItem(qs)));
    ue(() => !!B.value);
    const $ = oe(null), P = oe(!1), se = oe(!1), H = oe(!1), K = oe(!1), J = oe("Ready to talk"), ce = oe("");
    let Ae = null, j = null, Ve = null, xe = null, Je = null, h = null, v = 0;
    const C = /* @__PURE__ */ new Set();
    let T = 0, F = !1, Q = [], Z = null;
    t.initialAuthError && ($.value = t.initialAuthError, P.value = !0, O.value = !1), o();
    const de = window.__INITIAL_DATA__;
    if (de != null && de.initialToken) {
      const c = q(de.initialToken);
      c && (B.value = c, window.parent.postMessage({
        type: "TOKEN_UPDATE",
        token: c
      }, "*"), Ie.value = !0);
    }
    const Te = oe(!1);
    (de == null ? void 0 : de.allowAttachments) !== void 0 && (Te.value = de.allowAttachments);
    const Ke = oe(null), {
      chatStyles: Ne,
      chatIconStyles: _t,
      agentBubbleStyles: wt,
      userBubbleStyles: Pe,
      messageNameStyles: ft,
      headerBorderStyles: ui,
      photoUrl: Ft,
      shadowStyle: _s
    } = Yp(s), ys = oe(null), {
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
      closePreview: ie,
      openFilePicker: b,
      isImage: U
    } = Jp(B, ys);
    ue(() => l.value.some(
      (c) => c.message_type === "form" && (!c.isSubmitted || c.isSubmitted === !1)
    ));
    const X = ue(() => {
      var c;
      return M.value && Ie.value || !Tr.value ? D.value === "connected" && !d.value : Ns(rt.value.trim()) && D.value === "connected" && !d.value || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.workflow);
    }), Xe = ue(() => D.value === "connected" ? zt.value ? "Ask me anything..." : "Type a message..." : "Connecting..."), it = async () => {
      if (!ve.value.trim() && Ut.value.length === 0) return;
      !M.value && rt.value && await Ts();
      const c = Ut.value.map((u) => ({
        content: u.content,
        // base64 content
        filename: u.filename,
        content_type: u.type,
        size: u.size
      }));
      await G(ve.value, rt.value, c), Ut.value.forEach((u) => {
        u.url && u.url.startsWith("blob:") && URL.revokeObjectURL(u.url), u.file_url && u.file_url.startsWith("blob:") && URL.revokeObjectURL(u.file_url);
      }), ve.value = "", Ut.value = [];
      const p = document.querySelector('input[placeholder*="Type a message"]');
      p && (p.value = ""), setTimeout(() => {
        Ee();
      }, 500);
    }, ct = (c) => {
      X.value && (ve.value = c, it());
    }, yt = () => {
      window.parent.postMessage({ type: "WIDGET_MINIMIZE" }, "*");
    }, Zt = (c, p, u = 16e3) => {
      const W = p / u, re = new Int16Array(Math.max(1, Math.floor(c.length / W)));
      for (let ee = 0; ee < re.length; ee++) {
        const Me = Math.floor(ee * W), Ge = Math.min(c.length, Math.floor((ee + 1) * W));
        let Le = 0;
        for (let gn = Me; gn < Ge; gn++) Le += c[gn];
        const jn = Math.max(-1, Math.min(1, Le / Math.max(1, Ge - Me)));
        re[ee] = jn < 0 ? jn * 32768 : jn * 32767;
      }
      return re.buffer;
    }, Un = async (c) => {
      if (!j || !K.value) return;
      const p = new Int16Array(c), u = j.createBuffer(1, p.length, 24e3), W = u.getChannelData(0);
      for (let ee = 0; ee < p.length; ee++) W[ee] = p[ee] / 32768;
      const re = j.createBufferSource();
      re.buffer = u, re.connect(Ve || j.destination), C.add(re), re.onended = () => {
        C.delete(re), re.disconnect();
      }, v = Math.max(v, j.currentTime + 0.03), re.start(v), v += u.duration;
    }, ts = () => {
      C.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), C.clear(), v = (j == null ? void 0 : j.currentTime) || 0;
    }, ht = () => {
      Q.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), Z == null || Z.disconnect(), Q = [], Z = null;
    }, di = () => {
      if (!j) return;
      ht(), Z = j.createGain();
      const c = j.currentTime;
      Z.gain.setValueAtTime(1e-4, c);
      for (let p = 0.05; p < 15; p += 3)
        for (const u of [p, p + 0.66])
          Z.gain.setValueAtTime(1e-4, c + u), Z.gain.linearRampToValueAtTime(0.18, c + u + 0.012), Z.gain.setValueAtTime(0.18, c + u + 0.4), Z.gain.linearRampToValueAtTime(1e-4, c + u + 0.42);
      Q = [440, 480].map((p) => {
        const u = j.createOscillator();
        return u.frequency.value = p, u.connect(Z), u.start(), u;
      }), Z.connect(j.destination);
    }, pi = () => {
      if (!j) return;
      const c = j.currentTime, p = (u, W, re) => {
        const ee = j.createOscillator(), Me = j.createGain();
        ee.frequency.value = u, Me.gain.setValueAtTime(1e-4, c + W), Me.gain.linearRampToValueAtTime(0.18, c + W + 0.01), Me.gain.setValueAtTime(0.18, c + W + re - 0.02), Me.gain.linearRampToValueAtTime(1e-4, c + W + re), ee.connect(Me), Me.connect(j.destination), ee.start(c + W), ee.stop(c + W + re + 0.01), ee.addEventListener("ended", () => {
          ee.disconnect(), Me.disconnect();
        }, { once: !0 });
      };
      p(880, 0, 0.15), p(660, 0.16, 0.26), v = Math.max(v, c + 0.44);
    }, As = () => {
      T++, F = !1, lt(Jo), ht(), ts(), Je && (Je.onaudioprocess = null), Je == null || Je.disconnect(), h == null || h.disconnect(), Ve == null || Ve.disconnect(), xe == null || xe.disconnect(), Ae == null || Ae.getTracks().forEach((c) => c.stop()), j == null || j.close(), Je = null, h = null, Ae = null, j = null, Ve = null, xe = null, v = 0, F = !1, K.value = !1, J.value = "Ready to talk";
    }, Jo = {
      voice_ready: () => {
        !K.value || F || (ht(), pi(), F = !0, J.value = "Listening…");
      },
      voice_listening: () => {
        F = !0, J.value = "Listening…";
      },
      voice_transcript: (c) => {
        ce.value = (c == null ? void 0 : c.text) || "", (c == null ? void 0 : c.role) === "assistant" ? (J.value = c != null && c.finished ? "Listening…" : "Speaking…", c != null && c.finished && (F = !0)) : J.value = "Thinking…";
      },
      voice_interrupted: () => {
        ts(), J.value = "Listening…";
      },
      voice_audio: async (c) => {
        const p = c instanceof ArrayBuffer ? c : c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength);
        await Un(p);
      },
      voice_error: (c) => {
        J.value = (c == null ? void 0 : c.message) || "Voice call ended unexpectedly";
      },
      voice_ended: () => {
        (Ae || j) && As();
      }
    }, pu = async () => {
      if (K.value) {
        As();
        return;
      }
      if (!n.value || !B.value) {
        J.value = "Open the chat first, then try again.";
        return;
      }
      K.value = !0;
      const c = ++T;
      try {
        j = new AudioContext({ latencyHint: "interactive" });
        const p = j.resume(), u = j.createBufferSource();
        if (u.buffer = j.createBuffer(1, 1, j.sampleRate), u.connect(j.destination), u.onended = () => u.disconnect(), u.start(), await p, c !== T) return;
        Ve = j.createGain(), Ve.gain.value = 1.15, xe = j.createDynamicsCompressor(), xe.threshold.value = -3, xe.knee.value = 6, xe.ratio.value = 4, xe.attack.value = 3e-3, xe.release.value = 0.15, Ve.connect(xe), xe.connect(j.destination), J.value = "Requesting microphone…";
        const W = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0 } });
        if (c !== T) {
          W.getTracks().forEach((re) => re.stop());
          return;
        }
        if (Ae = W, await j.resume(), c !== T) return;
        v = j.currentTime, F = !1, K.value = !0, J.value = "Ringing…", di(), h = j.createMediaStreamSource(Ae), Je = j.createScriptProcessor(4096, 1, 1), Je.onaudioprocess = (re) => {
          !j || !F || le(Zt(re.inputBuffer.getChannelData(0), j.sampleRate));
        }, h.connect(Je), Je.connect(j.destination), ge(Jo);
      } catch (p) {
        if (c !== T) return;
        console.error("Unable to start voice call", p), As(), J.value = "Microphone or voice connection unavailable.";
      }
    }, Qo = (c) => {
      c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), it());
    }, Ts = async () => {
      var c, p, u, W, re;
      try {
        if (!n.value)
          return console.error("Widget ID is not available"), $.value = "Widget ID is not available. Please refresh and try again.", P.value = !0, !1;
        const ee = new URL(`${ri.API_URL}/widgets/${n.value}`);
        rt.value.trim() && Ns(rt.value.trim()) && ee.searchParams.append("email", rt.value.trim());
        const Me = {
          Accept: "application/json",
          "Content-Type": "application/json"
        };
        B.value && (Me.Authorization = `Bearer ${B.value}`);
        const Ge = await fetch(ee, {
          headers: Me
        });
        if (Ge.status === 401) {
          Ie.value = !1;
          try {
            const is = (await Ge.json()).detail || "";
            (is.includes("generate-token") || is.includes("API key") || is.includes("Token required")) && (se.value = !0, $.value = "Widget authentication not configured. Please contact the website administrator.", P.value = !0, localStorage.removeItem(qs), B.value = null);
          } catch {
            $.value = "Authentication required. Your token has expired or is invalid. Please refresh the page.", P.value = !0, localStorage.removeItem(qs), B.value = null;
          }
          return !1;
        }
        if (!Ge.ok) {
          try {
            const gn = await Ge.json();
            $.value = gn.detail || `Error: ${Ge.statusText}`;
          } catch {
            $.value = `Error: ${Ge.statusText}. Please try again.`;
          }
          return P.value = !0, !1;
        }
        const Le = await Ge.json();
        return Le.token && (B.value = Le.token, localStorage.setItem(qs, Le.token), window.parent.postMessage({ type: "TOKEN_UPDATE", token: Le.token }, "*")), Ie.value = !0, $.value = null, P.value = !1, at(B.value || void 0), await me() ? (await gu(), (c = Le.agent) != null && c.customization && r(Le.agent.customization), Le.agent && !(Le != null && Le.human_agent) && (i.value = Le.agent.name), Le != null && Le.human_agent && (R.value = Le.human_agent), ((p = Le.agent) == null ? void 0 : p.allow_attachments) !== void 0 && (Te.value = Le.agent.allow_attachments), H.value = !!((u = Le.agent) != null && u.voice_enabled), ((W = Le.agent) == null ? void 0 : W.workflow) !== void 0 && (window.__INITIAL_DATA__ = window.__INITIAL_DATA__ || {}, window.__INITIAL_DATA__.workflow = Le.agent.workflow), (re = Le.agent) != null && re.workflow && await Ye(), !0) : (console.error("Failed to connect to chat service"), $.value = "Failed to connect to chat service. Please try again.", P.value = !0, !1);
      } catch (ee) {
        return console.error("Error checking authorization:", ee), $.value = "An unexpected error occurred. Please try again.", P.value = !0, Ie.value = !1, !1;
      } finally {
        O.value = !1;
      }
    }, gu = async () => {
      !M.value && Ie.value && (M.value = !0, await he());
    }, gi = () => {
      Ke.value && (Ke.value.scrollTop = Ke.value.scrollHeight);
    };
    Kt(() => l.value, (c) => {
      hs(() => {
        gi();
      });
    }, { deep: !0 }), Kt(D, (c, p) => {
      c === "connected" && p !== "connected" && setTimeout(Ee, 100);
    }), Kt(() => l.value.length, (c, p) => {
      c > 0 && p === 0 && setTimeout(Ee, 100);
    });
    let ea = null;
    Kt(() => l.value, (c) => {
      const p = c[c.length - 1];
      !ml(p) || p === ea || (ea = p, _u(p));
    }, { deep: !0 });
    const mu = async () => {
      await we() && await Ts();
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
      var p, u, W, re, ee;
      if (ml(c)) {
        try {
          if (c.session_id && B.value && n.value) {
            const Me = new URL(`${ri.API_URL}/widgets/${n.value}/end-chat`);
            Me.searchParams.append("session_id", c.session_id), (p = c.attributes) != null && p.end_chat_reason && Me.searchParams.append("reason", c.attributes.end_chat_reason), (u = c.attributes) != null && u.end_chat_description && Me.searchParams.append("description", c.attributes.end_chat_description);
            const Ge = await fetch(Me, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${B.value}`,
                "Content-Type": "application/json"
              }
            });
            if (Ge.ok) {
              const Le = await Ge.json();
              console.info(`✓ Chat session closed on backend: ${Le.session_id}`);
            } else
              console.warn(`Failed to close session on backend: ${Ge.status}`);
          }
        } catch (Me) {
          console.error("Error calling end-chat API:", Me);
        }
        if ((W = c.attributes) != null && W.end_chat && ((re = c.attributes) != null && re.request_rating)) {
          const Me = c.agent_name || ((ee = R.value) == null ? void 0 : ee.human_agent_name) || i.value || "our agent";
          l.value.push({
            message: `Rate the chat session that you had with ${Me}`,
            message_type: "rating",
            created_at: (/* @__PURE__ */ new Date()).toISOString(),
            session_id: c.session_id,
            agent_name: Me,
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
        const W = l.value.find((re) => re.message_type === "rating");
        W && (W.isSubmitted = !0, W.finalRating = p, W.finalFeedback = u);
      } catch (W) {
        console.error("Failed to submit rating:", W);
      } finally {
        rn.value = !1;
      }
    }, ku = (c) => {
      const p = {};
      for (const u of c.fields) {
        const W = vt.value[u.name], re = vr(u, W);
        re && (p[u.name] = re);
      }
      return bt.value = p, Object.keys(p).length === 0;
    }, xu = async (c) => {
      if (!(kt.value || !ku(c)))
        try {
          kt.value = !0, await Se(vt.value);
          const u = l.value.findIndex(
            (W) => W.message_type === "form" && (!W.isSubmitted || W.isSubmitted === !1)
          );
          u !== -1 && l.value.splice(u, 1), vt.value = {}, bt.value = {};
        } catch (u) {
          console.error("Failed to submit form:", u);
        } finally {
          kt.value = !1;
        }
    }, $t = (c, p) => {
      var u, W;
      if (vt.value[c] = p, p && p.toString().trim() !== "") {
        let re = null;
        if ((u = Rt.value) != null && u.fields && (re = Rt.value.fields.find((ee) => ee.name === c)), !re && ((W = Ue.value) != null && W.fields) && (re = Ue.value.fields.find((ee) => ee.name === c)), re) {
          const ee = vr(re, p);
          ee ? (bt.value[c] = ee, console.log(`Validation error for ${c}:`, ee)) : delete bt.value[c];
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
      if (c.type === "email" && !Ns(p))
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
            const u = vt.value[p.name], W = vr(p, u);
            W && (bt.value[p.name] = W, c = !0, console.log(`Validation error for field ${p.name}:`, W));
          }
          if (c) {
            kt.value = !1, console.log("Validation failed, not submitting");
            return;
          }
          await Se(vt.value), qn.value = !1, Rt.value = null, vt.value = {};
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
      return p = p.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (W, re, ee) => {
        const Me = `__MARKDOWN_LINK_${u.length}__`;
        return console.log("Found markdown link:", W, "-> placeholder:", Me), u.push(W), Me;
      }), console.log("After replacing markdown links with placeholders:", p), console.log("Markdown links array:", u), p = p.replace(/https?:\/\/[^\s\)]+/g, "[link removed]"), console.log("After removing standalone URLs:", p), u.forEach((W, re) => {
        p = p.replace(`__MARKDOWN_LINK_${re}__`, W), console.log(`Restored markdown link ${re}:`, W);
      }), p = p.replace(/\n\s*\n\s*\n/g, `

`).trim(), p;
    }, sa = oe(!1);
    oe(!1);
    const ia = ue(() => {
      var c;
      return !!((c = R.value) != null && c.human_agent_name);
    }), Cu = ue(() => Te.value && ia.value && Ut.value.length < Cl), Ru = async () => {
      try {
        zn.value = !1, Ss.value = null, await Re();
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
        let W = 0;
        const re = 50;
        for (; !((c = window.__INITIAL_DATA__) != null && c.widgetId) && W < re; )
          await new Promise((Me) => setTimeout(Me, 100)), W++;
        return (p = window.__INITIAL_DATA__) != null && p.widgetId ? (fe(window.__INITIAL_DATA__.widgetId), await Ts() ? ((u = window.__INITIAL_DATA__) != null && u.workflow && Ie.value && await Ye(), !0) : (D.value = "connected", !1)) : (console.error("Widget data not available after waiting"), !1);
      } catch (W) {
        return console.error("Failed to initialize widget:", W), !1;
      }
    };
    window.addEventListener("message", (c) => {
      c.source === window.parent && (!c.data || typeof c.data.type != "string" || (c.data.type === "SCROLL_TO_BOTTOM" && gi(), c.data.type === "TOKEN_RECEIVED" && localStorage.setItem(qs, c.data.token), c.data.type === "WIDGET_VISIBILITY" && (pa.value = !!c.data.open), c.data.type === "WIDGET_DISPLAY" && (Sr.value = {
        mode: c.data.mode,
        width: c.data.width,
        height: c.data.height,
        hotkey: c.data.hotkey
      }), c.data.type === "PREFILL_MESSAGE" && typeof c.data.text == "string" && (ve.value = c.data.text.slice(0, 2e3), hs(() => {
        const p = document.querySelector(
          ".message-input input, .welcome-message-field"
        );
        p == null || p.focus();
      }))));
    });
    const Iu = () => {
      V(async () => {
        await Ts();
      }), ye((c) => {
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
              (re) => re.message_type === "form" && !re.isSubmitted
            ) === -1 && l.value.push(u), zn.value = !1, qn.value = !1;
          }
        else
          zn.value = !1, qn.value = !1;
      }), Ze((c) => {
        console.log("Workflow proceeded:", c);
      });
    }, Lu = async () => {
      try {
        await wr(), await Ye();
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
          await De(), R.value = {}, ve.value = "", Ut.value = [], await wr();
        } catch (c) {
          console.error("Failed to start a new chat:", c);
        } finally {
          ns.value = !1;
        }
      }
    }, Nu = async () => {
      Es.value = !1, l.value = [], R.value = {}, await Lu();
    };
    cr(async () => {
      await wr(), Iu(), mt(), document.addEventListener("click", L), (() => {
        const p = l.value.length > 0, u = D.value === "connected", W = document.querySelector('input[type="text"], textarea') !== null;
        return p || u || W;
      })() && setTimeout(Ee, 100);
    }), ai(() => {
      As(), window.removeEventListener("message", (c) => {
        c.data.type === "SCROLL_TO_BOTTOM" && gi();
      }), document.removeEventListener("click", L), ut && (ut.disconnect(), ut = null), mt.timeoutId && (clearTimeout(mt.timeoutId), mt.timeoutId = null), ae(), S();
    });
    const ss = ue(() => s.value.chat_style === "AURORA"), zt = ue(() => s.value.chat_style === "ASK_ANYTHING" || ss.value), aa = ue(() => s.value.customization_metadata), vi = ue(() => {
      var p;
      const c = (p = aa.value) == null ? void 0 : p.avatar_style;
      return c === "orb" ? !0 : c === "photo" ? !1 : ss.value && !s.value.photo_url;
    }), Cs = ue(() => {
      var c;
      return Vp(i.value || "", (c = aa.value) == null ? void 0 : c.orb_variant);
    }), Pu = {
      GLASS: "theme-glass",
      TERMINAL: "theme-terminal",
      PLAYFUL: "theme-playful",
      CALM_MINT: "theme-calm",
      SUNRISE: "theme-sunrise"
    }, Mu = ue(() => Pu[s.value.chat_style] || ""), Du = ue(() => hm(s.value.chat_style, {
      chat_background_color: s.value.chat_background_color,
      chat_text_color: s.value.chat_text_color,
      accent_color: s.value.accent_color,
      font_family: s.value.font_family
    })), kr = ue(
      () => Array.isArray(s.value.quick_actions) ? s.value.quick_actions.filter((c) => !!c && c.trim().length > 0) : []
    ), la = ue(() => (s.value.welcome_message || "").trim()), ca = ue(
      () => !zt.value && l.value.length === 0 && !_.value && !Wn.value
    ), Fu = ue(
      () => ca.value && la.value.length > 0
    ), $u = ue(
      () => ca.value && !Es.value && kr.value.length > 0
    ), bi = ue(() => s.value.show_citations === !0), ua = ue(() => Kp(s.value.show_ai_disclaimer, ia.value)), Bu = (c) => /^[0-9a-f]{16,}$/i.test(c) || /^[0-9a-f-]{32,}$/i.test(c), xr = (c) => {
      const p = (c || "").trim().toLowerCase();
      return !p || p === "unknown" ? "Knowledge base" : p.charAt(0).toUpperCase() + p.slice(1);
    }, Ar = (c) => {
      let p = ((c == null ? void 0 : c.name) || "").trim();
      return !p || (p = p.replace(/^[0-9a-f]{16,}[_-]/i, "").replace(/\.(pdf|txt|md|html?|docx?|csv|json)$/i, ""), !p || Bu(p)) ? xr(c == null ? void 0 : c.type) : p;
    }, fa = (c) => {
      const p = Ar(c), u = xr(c == null ? void 0 : c.type);
      return p === u ? u : `${p} · ${u}`;
    }, Tr = ue(() => s.value.collect_email === !0 && !zt.value), ha = oe(!1), Cn = oe(""), Rs = oe(!1), Wn = ue(() => !M.value && Tr.value && !ha.value), da = async () => {
      const c = rt.value.trim();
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
      return zt.value ? !0 : (((p = wi.value) == null ? void 0 : p.mode) === "ask-ai" || ((u = wi.value) == null ? void 0 : u.mode) === "search-bar") && !Te.value;
    }), Cr = ue(
      () => Wu.value && ze.value && !zn.value && !qn.value && !Wn.value && !Es.value && !Hu.value
    );
    Kt(Cr, (c) => {
      window.parent.postMessage({ type: "WIDGET_SURFACE", palette: c }, "*");
    }, { immediate: !0 });
    const ju = ue(
      () => s.value.welcome_subtitle || `Ask a question — ${i.value || "the assistant"} answers from what it knows.`
    ), Vu = ue(() => {
      var c;
      return ((c = Sr.value) == null ? void 0 : c.hotkey) !== !1;
    });
    return (c, p) => P.value && se.value ? (k(), A("div", pm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: yt
      }, "×"),
      p[20] || (p[20] = Fr('<div class="widget-unavailable-card" data-v-d4a20064><div class="widget-unavailable-icon-wrapper" data-v-d4a20064><svg class="widget-unavailable-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-d4a20064><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-d4a20064></path><path d="M9 12l2 2 4-4" data-v-d4a20064></path></svg></div><h2 class="widget-unavailable-title" data-v-d4a20064>Chat Unavailable</h2><p class="widget-unavailable-message" data-v-d4a20064> This chat widget is not currently configured. Please contact the website administrator to enable chat support. </p><div class="widget-unavailable-footer" data-v-d4a20064><a class="cm-powered-link" href="https://chat.growmiq.io/" target="_blank" rel="noopener" data-v-d4a20064><span class="cm-powered-prefix" data-v-d4a20064>Powered by </span><strong class="cm-brand" data-v-d4a20064>Growmiq mini</strong></a></div></div>', 1))
    ])) : P.value ? (k(), A("div", gm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: yt
      }, "×"),
      y("div", mm, [
        p[21] || (p[21] = Fr('<div class="auth-error-header" data-v-d4a20064><svg class="auth-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-d4a20064><circle cx="12" cy="12" r="10" data-v-d4a20064></circle><line x1="12" y1="8" x2="12" y2="12" data-v-d4a20064></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-d4a20064></line></svg><h2 data-v-d4a20064>Authentication Error</h2></div>', 1)),
        y("p", _m, te($.value), 1),
        y("button", {
          class: "auth-error-refresh-btn",
          onClick: p[0] || (p[0] = () => c.window.location.reload())
        }, " Refresh Page ")
      ])
    ])) : n.value && !P.value ? (k(), A("div", {
      key: 2,
      class: Fe(["chat-container cm-surface", [{ collapsed: !ze.value, "ask-anything-style": zt.value, aurora: ss.value }, Mu.value]]),
      style: be({ ...E(_s), ...zu.value, ...Du.value })
    }, [
      O.value ? (k(), A("div", ym, p[22] || (p[22] = [
        Fr('<div class="loading-spinner" data-v-d4a20064><div class="dot" data-v-d4a20064></div><div class="dot" data-v-d4a20064></div><div class="dot" data-v-d4a20064></div></div><div class="loading-text" data-v-d4a20064>Initializing chat...</div>', 2)
      ]))) : ne("", !0),
      !O.value && E(D) !== "connected" ? (k(), A("div", {
        key: 1,
        class: Fe(["connection-status", E(D)])
      }, [
        E(D) === "connecting" ? (k(), A("div", vm, p[23] || (p[23] = [
          _n(" Connecting to chat service... ", -1),
          y("div", { class: "loading-dots" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : E(D) === "failed" ? (k(), A("div", bm, [
          p[24] || (p[24] = _n(" Connection failed. ", -1)),
          y("button", {
            onClick: mu,
            class: "reconnect-button"
          }, " Click here to reconnect ")
        ])) : ne("", !0)
      ], 2)) : ne("", !0),
      E(w) ? (k(), A("div", {
        key: 2,
        class: "error-alert",
        style: be(E(_t))
      }, te(E(f)), 5)) : ne("", !0),
      Cr.value ? (k(), Ec(Hp, {
        key: 3,
        messages: E(l),
        draft: ve.value,
        "agent-name": E(i),
        suggestions: kr.value,
        "welcome-title": E(s).welcome_title,
        "welcome-subtitle": ju.value,
        placeholder: Xe.value,
        "input-enabled": X.value,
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
        "is-streaming": E(ke),
        "onUpdate:draft": p[1] || (p[1] = (u) => ve.value = u),
        onSend: it,
        onAsk: ct,
        onClose: yt
      }, null, 8, ["messages", "draft", "agent-name", "suggestions", "welcome-title", "welcome-subtitle", "placeholder", "input-enabled", "loading", "show-citations", "disclaimer", "active", "hotkey", "can-start-new-chat", "starting-new-chat", "new-chat-armed", "display-text", "is-streaming"])) : ga.value ? (k(), A("div", {
        key: 4,
        class: Fe(["welcome-message-section", { aurora: ss.value }]),
        style: be(E(Ne))
      }, [
        y("div", wm, [
          y("div", km, [
            vi.value ? (k(), A("div", {
              key: 0,
              class: "welcome-orb",
              style: be(Cs.value)
            }, null, 4)) : E(Ft) ? (k(), A("img", {
              key: 1,
              src: E(Ft),
              alt: E(i),
              class: "welcome-avatar"
            }, null, 8, xm)) : ne("", !0),
            y("h1", Am, te(E(s).welcome_title || `Welcome to ${E(i)}`), 1),
            y("p", Tm, te(E(s).welcome_subtitle || "I'm here to help you with anything you need. What can I assist you with today?"), 1)
          ])
        ]),
        y("div", Sm, [
          !E(M) && !Ie.value && Tr.value ? (k(), A("div", Em, [
            Rn(y("input", {
              "onUpdate:modelValue": p[2] || (p[2] = (u) => rt.value = u),
              type: "email",
              placeholder: "Enter your email address",
              disabled: E(d) || E(D) !== "connected",
              class: Fe([{
                invalid: rt.value.trim() && !E(Ns)(rt.value.trim()),
                disabled: E(D) !== "connected"
              }, "welcome-email-input"])
            }, null, 10, Cm), [
              [Gn, rt.value]
            ])
          ])) : ne("", !0),
          y("div", Rm, [
            Rn(y("input", {
              "onUpdate:modelValue": p[3] || (p[3] = (u) => ve.value = u),
              type: "text",
              placeholder: Xe.value,
              onKeypress: Qo,
              onInput: gt,
              onChange: gt,
              disabled: !X.value,
              class: Fe([{ disabled: !X.value }, "welcome-message-field"])
            }, null, 42, Im), [
              [Gn, ve.value]
            ]),
            y("button", {
              class: Fe(["welcome-send-button", { "aurora-send": ss.value }]),
              style: be(E(Pe)),
              onClick: it,
              disabled: !ve.value.trim() || !X.value
            }, [
              ss.value ? (k(), A("svg", Om, p[25] || (p[25] = [
                y("path", {
                  d: "M12 19V5M12 5L5 12M12 5L19 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ]))) : (k(), A("svg", Nm, p[26] || (p[26] = [
                y("path", {
                  d: "M5 12L3 21L21 12L3 3L5 12ZM5 12L13 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ])))
            ], 14, Lm)
          ])
        ]),
        y("div", {
          class: "powered-by-welcome",
          style: be(E(ft))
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
      zn.value && Ss.value ? (k(), A("div", {
        key: 5,
        class: "landing-page-fullscreen",
        style: be(E(Ne))
      }, [
        y("div", Pm, [
          y("div", Mm, [
            y("h2", Dm, te(Ss.value.heading), 1),
            y("div", Fm, te(Ss.value.content), 1)
          ]),
          y("div", $m, [
            y("button", {
              class: "landing-page-button",
              onClick: Ru
            }, te(na.value), 1)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: be(E(ft))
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
      ], 4)) : qn.value && Rt.value ? (k(), A("div", {
        key: 6,
        class: "form-fullscreen",
        style: be(E(Ne))
      }, [
        y("div", Bm, [
          Rt.value.title || Rt.value.description ? (k(), A("div", Um, [
            Rt.value.title ? (k(), A("h2", zm, te(Rt.value.title), 1)) : ne("", !0),
            Rt.value.description ? (k(), A("p", qm, te(Rt.value.description), 1)) : ne("", !0)
          ])) : ne("", !0),
          y("div", Hm, [
            (k(!0), A($e, null, xt(Rt.value.fields, (u) => {
              var W, re;
              return k(), A("div", {
                key: u.name,
                class: "form-field"
              }, [
                y("label", {
                  for: `fullscreen-form-${u.name}`,
                  class: "field-label"
                }, [
                  _n(te(u.label) + " ", 1),
                  u.required ? (k(), A("span", jm, "*")) : ne("", !0)
                ], 8, Wm),
                u.type === "text" || u.type === "email" || u.type === "tel" ? (k(), A("input", {
                  key: 0,
                  id: `fullscreen-form-${u.name}`,
                  type: u.type,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (ee) => $t(u.name, ee.target.value),
                  onBlur: (ee) => $t(u.name, ee.target.value),
                  class: Fe(["form-input", { error: bt.value[u.name] }]),
                  autocomplete: u.type === "email" ? "email" : u.type === "tel" ? "tel" : "off",
                  inputmode: u.type === "tel" ? "tel" : u.type === "email" ? "email" : "text"
                }, null, 42, Vm)) : u.type === "number" ? (k(), A("input", {
                  key: 1,
                  id: `fullscreen-form-${u.name}`,
                  type: "number",
                  placeholder: u.placeholder || "",
                  required: u.required,
                  min: u.minLength,
                  max: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (ee) => $t(u.name, ee.target.value),
                  class: Fe(["form-input", { error: bt.value[u.name] }])
                }, null, 42, Km)) : u.type === "textarea" ? (k(), A("textarea", {
                  key: 2,
                  id: `fullscreen-form-${u.name}`,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (ee) => $t(u.name, ee.target.value),
                  class: Fe(["form-textarea", { error: bt.value[u.name] }]),
                  rows: "4"
                }, null, 42, Gm)) : u.type === "select" ? (k(), A("select", {
                  key: 3,
                  id: `fullscreen-form-${u.name}`,
                  required: u.required,
                  value: vt.value[u.name] || "",
                  onChange: (ee) => $t(u.name, ee.target.value),
                  class: Fe(["form-select", { error: bt.value[u.name] }])
                }, [
                  y("option", Xm, te(u.placeholder || "Please select..."), 1),
                  (k(!0), A($e, null, xt((Array.isArray(u.options) ? u.options : ((W = u.options) == null ? void 0 : W.split(`
`)) || []).filter((ee) => ee.trim()), (ee) => (k(), A("option", {
                    key: ee,
                    value: ee.trim()
                  }, te(ee.trim()), 9, Zm))), 128))
                ], 42, Ym)) : u.type === "checkbox" ? (k(), A("label", Jm, [
                  y("input", {
                    id: `fullscreen-form-${u.name}`,
                    type: "checkbox",
                    required: u.required,
                    checked: vt.value[u.name] || !1,
                    onChange: (ee) => $t(u.name, ee.target.checked),
                    class: "form-checkbox"
                  }, null, 40, Qm),
                  y("span", e_, te(u.label), 1)
                ])) : u.type === "radio" ? (k(), A("div", t_, [
                  (k(!0), A($e, null, xt((Array.isArray(u.options) ? u.options : ((re = u.options) == null ? void 0 : re.split(`
`)) || []).filter((ee) => ee.trim()), (ee) => (k(), A("label", {
                    key: ee,
                    class: "radio-field"
                  }, [
                    y("input", {
                      type: "radio",
                      name: `fullscreen-form-${u.name}`,
                      value: ee.trim(),
                      required: u.required,
                      checked: vt.value[u.name] === ee.trim(),
                      onChange: (Me) => $t(u.name, ee.trim()),
                      class: "form-radio"
                    }, null, 40, n_),
                    y("span", s_, te(ee.trim()), 1)
                  ]))), 128))
                ])) : ne("", !0),
                bt.value[u.name] ? (k(), A("div", i_, te(bt.value[u.name]), 1)) : ne("", !0)
              ]);
            }), 128))
          ]),
          y("div", r_, [
            y("button", {
              onClick: p[4] || (p[4] = () => {
                console.log("Submit button clicked!"), Tu();
              }),
              disabled: kt.value,
              class: "submit-form-button",
              style: be(E(Pe))
            }, [
              kt.value ? (k(), A("span", a_, p[29] || (p[29] = [
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1)
              ]))) : (k(), A("span", l_, te(Rt.value.submit_button_text || "Submit"), 1))
            ], 12, o_)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: be(E(ft))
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
      ], 4)) : !ga.value && ze.value && !Cr.value ? (k(), A("div", {
        key: 7,
        class: Fe(["chat-panel", { "ask-anything-chat": zt.value }]),
        style: be(E(Ne))
      }, [
        zt.value ? ne("", !0) : (k(), A("div", {
          key: 0,
          class: "chat-header",
          style: be(E(ui))
        }, [
          y("div", {
            class: "cm-header-sheen",
            style: be({ background: "linear-gradient(90deg, transparent, " + (E(s).accent_color || "#C9F24E") + ", transparent)" })
          }, null, 4),
          y("div", c_, [
            !Hn.value && (vi.value || !E(Ft)) ? (k(), A("div", {
              key: 0,
              class: "header-orb",
              style: be(Cs.value)
            }, null, 4)) : Hn.value || E(Ft) ? (k(), A("img", {
              key: 1,
              src: Hn.value || E(Ft),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, u_)) : ne("", !0),
            y("div", f_, [
              y("h3", {
                style: be(E(ft))
              }, te(E(R).human_agent_name || E(i)), 5),
              p[31] || (p[31] = y("div", { class: "status" }, [
                y("span", { class: "status-indicator online" }),
                y("span", { class: "status-text cm-presence" }, "Online · replies instantly")
              ], -1))
            ])
          ]),
          y("div", h_, [
            H.value ? (k(), A("button", {
              key: 0,
              type: "button",
              class: Fe(["header-call", { active: K.value }]),
              style: be(E(ft)),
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
            ]), 14, d_)) : ne("", !0),
            ra.value ? (k(), A("button", {
              key: 1,
              type: "button",
              class: Fe(["header-new-chat", { armed: En.value }]),
              style: be(E(ft)),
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
              En.value ? (k(), A("span", g_, "Click again to start a new chat")) : ne("", !0)
            ], 46, p_)) : ne("", !0),
            y("button", {
              type: "button",
              class: "header-minimize",
              style: be(E(ft)),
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
        K.value ? (k(), A("div", {
          key: 1,
          class: "voice-call-strip",
          style: be(E(ft))
        }, [
          p[35] || (p[35] = y("span", { class: "voice-pulse" }, null, -1)),
          y("div", null, [
            y("strong", null, te(J.value), 1),
            ce.value ? (k(), A("small", m_, te(ce.value), 1)) : ne("", !0)
          ]),
          y("button", {
            type: "button",
            onClick: As,
            "aria-label": "End voice call"
          }, "End")
        ], 4)) : ne("", !0),
        zt.value ? (k(), A("div", {
          key: 2,
          class: "ask-anything-top",
          style: be(E(ui))
        }, [
          y("div", __, [
            Hn.value || E(Ft) ? (k(), A("img", {
              key: 0,
              src: Hn.value || E(Ft),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, y_)) : ne("", !0),
            y("div", v_, [
              y("h3", {
                style: be(E(ft))
              }, te(E(i)), 5),
              y("p", {
                class: "ask-anything-subtitle",
                style: be(E(ft))
              }, te(E(s).welcome_subtitle || "Ask me anything. I'm here to help."), 5)
            ])
          ])
        ], 4)) : ne("", !0),
        E(_) ? (k(), A("div", b_, p[36] || (p[36] = [
          y("div", { class: "loading-spinner" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : ne("", !0),
        Wn.value ? (k(), A("div", {
          key: 4,
          class: "cm-email-gate",
          style: be(E(Ne))
        }, [
          y("div", {
            class: "cm-email-gate-orb",
            style: be(Cs.value)
          }, null, 4),
          y("h3", w_, te(E(s).welcome_title || "Before we start"), 1),
          p[37] || (p[37] = y("p", { class: "cm-email-gate-text" }, "Enter your email and we'll continue the chat.", -1)),
          Rn(y("input", {
            "onUpdate:modelValue": p[5] || (p[5] = (u) => rt.value = u),
            type: "email",
            inputmode: "email",
            autocomplete: "email",
            placeholder: "you@example.com",
            class: Fe(["cm-email-gate-input", { invalid: !!Cn.value }]),
            disabled: Rs.value,
            onKeyup: Mi(da, ["enter"]),
            onInput: p[6] || (p[6] = (u) => Cn.value = "")
          }, null, 42, k_), [
            [Gn, rt.value]
          ]),
          Cn.value ? (k(), A("p", x_, te(Cn.value), 1)) : ne("", !0),
          y("button", {
            type: "button",
            class: "cm-email-gate-btn",
            style: be(E(Pe)),
            disabled: Rs.value,
            onClick: da
          }, te(Rs.value ? "Please wait…" : "Continue to chat"), 13, A_)
        ], 4)) : ne("", !0),
        Rn(y("div", {
          class: "chat-messages",
          ref_key: "messagesContainer",
          ref: Ke
        }, [
          Fu.value ? (k(), A("div", T_, [
            y("div", S_, [
              vi.value || !E(Ft) ? (k(), A("div", {
                key: 0,
                class: "cm-welcome-orb",
                style: be(Cs.value)
              }, null, 4)) : (k(), A("img", {
                key: 1,
                src: E(Ft),
                alt: E(i),
                class: "cm-welcome-avatar"
              }, null, 8, E_)),
              y("div", {
                class: "message-bubble cm-welcome-bubble",
                style: be(E(wt))
              }, te(la.value), 5)
            ])
          ])) : ne("", !0),
          (k(!0), A($e, null, xt(E(l), (u, W) => {
            var re, ee, Me, Ge, Le, jn, gn, is, _a, ya, va, ba, wa, ka, xa, Aa, Ta, Sa, Ea;
            return k(), A("div", {
              key: W,
              class: Fe([
                "message",
                u.message_type === "bot" || u.message_type === "agent" ? "agent-message" : u.message_type === "system" ? "system-message" : u.message_type === "rating" ? "rating-message" : u.message_type === "form" ? "form-message" : u.message_type === "product" || u.shopify_output ? "product-message" : "user-message"
              ])
            }, [
              u.message_type === "bot" || u.message_type === "agent" ? (k(), A("div", C_, [
                Hn.value ? (k(), A("img", {
                  key: 0,
                  src: Hn.value,
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, R_)) : !vi.value && E(Ft) ? (k(), A("img", {
                  key: 1,
                  src: E(Ft),
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, I_)) : (k(), A("div", {
                  key: 2,
                  class: "cm-msg-avatar-orb",
                  style: be(Cs.value)
                }, null, 4))
              ])) : ne("", !0),
              y("div", L_, [
                y("div", {
                  class: "message-bubble",
                  style: be(u.message_type === "system" || u.message_type === "rating" || u.message_type === "form" || u.message_type === "product" || u.shopify_output ? {} : u.message_type === "user" ? E(Pe) : E(wt))
                }, [
                  u.message_type === "rating" ? (k(), A("div", O_, [
                    y("p", N_, "Rate the chat session that you had with " + te(u.agent_name || E(R).human_agent_name || E(i) || "our agent"), 1),
                    y("div", {
                      class: Fe(["star-rating", { submitted: rn.value || u.isSubmitted }])
                    }, [
                      (k(), A($e, null, xt(5, (I) => y("button", {
                        key: I,
                        class: Fe(["star-button", {
                          warning: I <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) <= 3,
                          success: I <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) > 3,
                          selected: I <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating)
                        }]),
                        onMouseover: (Jt) => !u.isSubmitted && yu(I),
                        onMouseleave: (Jt) => !u.isSubmitted && vu,
                        onClick: (Jt) => !u.isSubmitted && bu(I),
                        disabled: rn.value || u.isSubmitted
                      }, " ★ ", 42, P_)), 64))
                    ], 2),
                    u.showFeedback && !u.isSubmitted ? (k(), A("div", M_, [
                      y("div", D_, [
                        Rn(y("input", {
                          "onUpdate:modelValue": (I) => u.feedback = I,
                          placeholder: "Please share your feedback (optional)",
                          disabled: rn.value,
                          maxlength: "500",
                          class: "feedback-input"
                        }, null, 8, F_), [
                          [Gn, u.feedback]
                        ]),
                        y("div", $_, te(((re = u.feedback) == null ? void 0 : re.length) || 0) + "/500", 1)
                      ]),
                      y("button", {
                        onClick: (I) => wu(u.session_id, sn.value, u.feedback),
                        disabled: rn.value || !sn.value,
                        class: "submit-rating-button",
                        style: be({ backgroundColor: E(s).accent_color || "var(--accent-solid)" })
                      }, te(rn.value ? "Submitting..." : "Submit Rating"), 13, B_)
                    ])) : ne("", !0),
                    u.isSubmitted && u.finalFeedback ? (k(), A("div", U_, [
                      y("div", z_, [
                        y("p", q_, te(u.finalFeedback), 1)
                      ])
                    ])) : u.isSubmitted ? (k(), A("div", H_, " Thank you for your rating! ")) : ne("", !0)
                  ])) : u.message_type === "form" ? (k(), A("div", W_, [
                    (Me = (ee = u.attributes) == null ? void 0 : ee.form_data) != null && Me.title || (Le = (Ge = u.attributes) == null ? void 0 : Ge.form_data) != null && Le.description ? (k(), A("div", j_, [
                      (gn = (jn = u.attributes) == null ? void 0 : jn.form_data) != null && gn.title ? (k(), A("h3", V_, te(u.attributes.form_data.title), 1)) : ne("", !0),
                      (_a = (is = u.attributes) == null ? void 0 : is.form_data) != null && _a.description ? (k(), A("p", K_, te(u.attributes.form_data.description), 1)) : ne("", !0)
                    ])) : ne("", !0),
                    y("div", G_, [
                      (k(!0), A($e, null, xt((va = (ya = u.attributes) == null ? void 0 : ya.form_data) == null ? void 0 : va.fields, (I) => {
                        var Jt, Rr;
                        return k(), A("div", {
                          key: I.name,
                          class: "form-field"
                        }, [
                          y("label", {
                            for: `form-${I.name}`,
                            class: "field-label"
                          }, [
                            _n(te(I.label) + " ", 1),
                            I.required ? (k(), A("span", X_, "*")) : ne("", !0)
                          ], 8, Y_),
                          I.type === "text" || I.type === "email" || I.type === "tel" ? (k(), A("input", {
                            key: 0,
                            id: `form-${I.name}`,
                            type: I.type,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: vt.value[I.name] || "",
                            onInput: (qe) => $t(I.name, qe.target.value),
                            onBlur: (qe) => $t(I.name, qe.target.value),
                            class: Fe(["form-input", { error: bt.value[I.name] }]),
                            disabled: kt.value,
                            autocomplete: I.type === "email" ? "email" : I.type === "tel" ? "tel" : "off",
                            inputmode: I.type === "tel" ? "tel" : I.type === "email" ? "email" : "text"
                          }, null, 42, Z_)) : I.type === "number" ? (k(), A("input", {
                            key: 1,
                            id: `form-${I.name}`,
                            type: "number",
                            placeholder: I.placeholder || "",
                            required: I.required,
                            min: I.min,
                            max: I.max,
                            value: vt.value[I.name] || "",
                            onInput: (qe) => $t(I.name, qe.target.value),
                            class: Fe(["form-input", { error: bt.value[I.name] }]),
                            disabled: kt.value
                          }, null, 42, J_)) : I.type === "textarea" ? (k(), A("textarea", {
                            key: 2,
                            id: `form-${I.name}`,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: vt.value[I.name] || "",
                            onInput: (qe) => $t(I.name, qe.target.value),
                            class: Fe(["form-textarea", { error: bt.value[I.name] }]),
                            disabled: kt.value,
                            rows: "3"
                          }, null, 42, Q_)) : I.type === "select" ? (k(), A("select", {
                            key: 3,
                            id: `form-${I.name}`,
                            required: I.required,
                            value: vt.value[I.name] || "",
                            onChange: (qe) => $t(I.name, qe.target.value),
                            class: Fe(["form-select", { error: bt.value[I.name] }]),
                            disabled: kt.value
                          }, [
                            y("option", ty, te(I.placeholder || "Select an option"), 1),
                            (k(!0), A($e, null, xt((Array.isArray(I.options) ? I.options : ((Jt = I.options) == null ? void 0 : Jt.split(`
`)) || []).filter((qe) => qe.trim()), (qe) => (k(), A("option", {
                              key: qe.trim(),
                              value: qe.trim()
                            }, te(qe.trim()), 9, ny))), 128))
                          ], 42, ey)) : I.type === "checkbox" ? (k(), A("div", sy, [
                            y("input", {
                              id: `form-${I.name}`,
                              type: "checkbox",
                              checked: vt.value[I.name] || !1,
                              onChange: (qe) => $t(I.name, qe.target.checked),
                              class: "form-checkbox",
                              disabled: kt.value
                            }, null, 40, iy),
                            y("label", {
                              for: `form-${I.name}`,
                              class: "checkbox-label"
                            }, te(I.placeholder || I.label), 9, ry)
                          ])) : I.type === "radio" ? (k(), A("div", oy, [
                            (k(!0), A($e, null, xt((Array.isArray(I.options) ? I.options : ((Rr = I.options) == null ? void 0 : Rr.split(`
`)) || []).filter((qe) => qe.trim()), (qe) => (k(), A("div", {
                              key: qe.trim(),
                              class: "radio-option"
                            }, [
                              y("input", {
                                id: `form-${I.name}-${qe.trim()}`,
                                name: `form-${I.name}`,
                                type: "radio",
                                value: qe.trim(),
                                checked: vt.value[I.name] === qe.trim(),
                                onChange: (Ev) => $t(I.name, qe.trim()),
                                class: "form-radio",
                                disabled: kt.value
                              }, null, 40, ay),
                              y("label", {
                                for: `form-${I.name}-${qe.trim()}`,
                                class: "radio-label"
                              }, te(qe.trim()), 9, ly)
                            ]))), 128))
                          ])) : ne("", !0),
                          bt.value[I.name] ? (k(), A("div", cy, te(bt.value[I.name]), 1)) : ne("", !0)
                        ]);
                      }), 128))
                    ]),
                    y("div", uy, [
                      y("button", {
                        onClick: () => {
                          var I;
                          console.log("Regular form submit button clicked!"), xu((I = u.attributes) == null ? void 0 : I.form_data);
                        },
                        disabled: kt.value,
                        class: "form-submit-button",
                        style: be(E(Pe))
                      }, te(kt.value ? "Submitting..." : ((wa = (ba = u.attributes) == null ? void 0 : ba.form_data) == null ? void 0 : wa.submit_button_text) || "Submit"), 13, fy)
                    ])
                  ])) : u.message_type === "user_input" ? (k(), A("div", hy, [
                    (ka = u.attributes) != null && ka.prompt_message && u.attributes.prompt_message.trim() ? (k(), A("div", dy, te(u.attributes.prompt_message), 1)) : ne("", !0),
                    u.isSubmitted ? (k(), A("div", _y, [
                      p[38] || (p[38] = y("strong", null, "Your input:", -1)),
                      _n(" " + te(u.submittedValue) + " ", 1),
                      (xa = u.attributes) != null && xa.confirmation_message && u.attributes.confirmation_message.trim() ? (k(), A("div", yy, te(u.attributes.confirmation_message), 1)) : ne("", !0)
                    ])) : (k(), A("div", py, [
                      Rn(y("textarea", {
                        "onUpdate:modelValue": (I) => u.userInputValue = I,
                        class: "user-input-textarea",
                        placeholder: "Type your message here...",
                        rows: "3",
                        onKeydown: [
                          Mi(Xn((I) => br(u), ["ctrl"]), ["enter"]),
                          Mi(Xn((I) => br(u), ["meta"]), ["enter"])
                        ]
                      }, null, 40, gy), [
                        [Gn, u.userInputValue]
                      ]),
                      y("button", {
                        class: "user-input-submit-button",
                        onClick: (I) => br(u),
                        disabled: !u.userInputValue || !u.userInputValue.trim()
                      }, " Submit ", 8, my)
                    ]))
                  ])) : u.shopify_output || u.message_type === "product" ? (k(), A("div", vy, [
                    u.message ? (k(), A("div", {
                      key: 0,
                      innerHTML: E($i)(((Ta = (Aa = u.shopify_output) == null ? void 0 : Aa.products) == null ? void 0 : Ta.length) > 0 ? Eu(u.message) : u.message),
                      class: "product-message-text"
                    }, null, 8, by)) : ne("", !0),
                    (Sa = u.shopify_output) != null && Sa.products && u.shopify_output.products.length > 0 ? (k(), A("div", wy, [
                      p[40] || (p[40] = y("h3", { class: "carousel-title" }, "Products", -1)),
                      y("div", ky, [
                        (k(!0), A($e, null, xt(u.shopify_output.products, (I) => {
                          var Jt;
                          return k(), A("div", {
                            key: I.id,
                            class: "product-card-compact carousel-item"
                          }, [
                            (Jt = I.image) != null && Jt.src ? (k(), A("div", xy, [
                              y("img", {
                                src: I.image.src,
                                alt: I.title,
                                class: "product-thumbnail"
                              }, null, 8, Ay)
                            ])) : ne("", !0),
                            y("div", Ty, [
                              y("div", Sy, [
                                y("div", Ey, te(I.title), 1),
                                I.variant_title && I.variant_title !== "Default Title" ? (k(), A("div", Cy, te(I.variant_title), 1)) : ne("", !0),
                                y("div", Ry, te(I.price_formatted || E(a)(I.price, I.currency)), 1)
                              ]),
                              y("div", Iy, [
                                y("button", {
                                  class: "view-details-button-compact",
                                  onClick: (Rr) => {
                                    var qe;
                                    return Su(I, (qe = u.shopify_output) == null ? void 0 : qe.shop_domain);
                                  }
                                }, p[39] || (p[39] = [
                                  _n(" View product ", -1),
                                  y("span", { class: "external-link-icon" }, "↗", -1)
                                ]), 8, Ly)
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])) : !u.message && ((Ea = u.shopify_output) != null && Ea.products) && u.shopify_output.products.length === 0 ? (k(), A("div", Oy, p[41] || (p[41] = [
                      y("p", null, "No products found.", -1)
                    ]))) : !u.message && u.shopify_output && !u.shopify_output.products ? (k(), A("div", Ny, p[42] || (p[42] = [
                      y("p", null, "No products to display.", -1)
                    ]))) : ne("", !0)
                  ])) : (k(), A($e, { key: 4 }, [
                    E(ke)(W) ? (k(), A("div", {
                      key: 0,
                      class: "message-streaming",
                      innerHTML: E($i)(E(st)(W, u.message))
                    }, null, 8, Py)) : (k(), A("div", {
                      key: 1,
                      innerHTML: E($i)(u.message)
                    }, null, 8, My)),
                    u.attachments && u.attachments.length > 0 ? (k(), A("div", Dy, [
                      (k(!0), A($e, null, xt(u.attachments, (I) => (k(), A("div", {
                        key: I.id,
                        class: "attachment-item"
                      }, [
                        E(fi)(I.content_type) ? (k(), A("div", Fy, [
                          y("img", {
                            src: E(Bn)(I.file_url),
                            alt: I.filename,
                            class: "attachment-image",
                            onClick: Xn((Jt) => E(xs)({ url: I.file_url, filename: I.filename, type: I.content_type, file_url: E(Bn)(I.file_url), size: void 0 }), ["stop"]),
                            style: { cursor: "pointer" }
                          }, null, 8, $y),
                          y("div", By, [
                            y("a", {
                              href: E(Bn)(I.file_url),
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
                              _n(" " + te(I.filename) + " ", 1),
                              y("span", zy, "(" + te(E(nn)(I.file_size)) + ")", 1)
                            ], 8, Uy)
                          ])
                        ])) : (k(), A("a", {
                          key: 1,
                          href: E(Bn)(I.file_url),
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
                          _n(" " + te(I.filename) + " ", 1),
                          y("span", Hy, "(" + te(E(nn)(I.file_size)) + ")", 1)
                        ], 8, qy))
                      ]))), 128))
                    ])) : ne("", !0)
                  ], 64))
                ], 4),
                bi.value && (u.message_type === "bot" || u.message_type === "agent") && u.sources && u.sources.length ? (k(), A("div", Wy, [
                  p[45] || (p[45] = y("span", { class: "citation-label" }, "Sources", -1)),
                  (k(!0), A($e, null, xt(u.sources, (I, Jt) => (k(), A("span", {
                    key: Jt,
                    class: "citation-chip",
                    title: fa(I)
                  }, te(Ar(I)), 9, jy))), 128))
                ])) : ne("", !0),
                y("div", Vy, [
                  u.message_type === "user" ? (k(), A("span", Ky, " You ")) : ne("", !0)
                ])
              ])
            ], 2);
          }), 128)),
          E(d) ? (k(), A("div", {
            key: 1,
            class: Fe(["typing-indicator", { "reading-indicator": bi.value }])
          }, [
            bi.value ? (k(), A($e, { key: 0 }, [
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
              style: be(E(wt))
            }, p[48] || (p[48] = [
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1)
            ]), 4))
          ], 2)) : ne("", !0)
        ], 512), [
          [Kh, !Wn.value]
        ]),
        $u.value ? (k(), A("div", Gy, [
          (k(!0), A($e, null, xt(kr.value, (u) => (k(), A("button", {
            key: u,
            type: "button",
            class: "cm-quick-action",
            disabled: !X.value,
            onClick: (W) => ct(u)
          }, te(u), 9, Yy))), 128))
        ])) : ne("", !0),
        !Es.value && !Wn.value ? (k(), A("div", {
          key: 6,
          class: Fe(["chat-input", { "ask-anything-input": zt.value }])
        }, [
          y("input", {
            ref_key: "fileInputRef",
            ref: ys,
            type: "file",
            accept: wv,
            multiple: "",
            style: { display: "none" },
            onChange: p[7] || (p[7] = //@ts-ignore
            (...u) => E(vs) && E(vs)(...u))
          }, null, 544),
          E(Ut).length > 0 ? (k(), A("div", Xy, [
            (k(!0), A($e, null, xt(E(Ut), (u, W) => (k(), A("div", {
              key: W,
              class: "file-preview-widget"
            }, [
              y("div", Zy, [
                E(U)(u.type) ? (k(), A("img", {
                  key: 0,
                  src: E(es)(u),
                  alt: u.filename,
                  class: "file-preview-image-widget",
                  onClick: Xn((re) => E(xs)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, null, 8, Jy)) : (k(), A("div", {
                  key: 1,
                  class: "file-preview-icon-widget",
                  onClick: Xn((re) => E(xs)(u), ["stop"]),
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
                ]), 8, Qy))
              ]),
              y("div", ev, [
                y("div", tv, te(u.filename), 1),
                y("div", nv, te(E(nn)(u.size)), 1)
              ]),
              y("button", {
                type: "button",
                class: "file-preview-remove-widget",
                onClick: (re) => E(hi)(W),
                title: "Remove file"
              }, " × ", 8, sv)
            ]))), 128))
          ])) : ne("", !0),
          sa.value ? (k(), A("div", iv, p[50] || (p[50] = [
            y("div", { class: "upload-spinner-widget" }, null, -1),
            y("span", { class: "upload-text-widget" }, "Uploading files...", -1)
          ]))) : ne("", !0),
          y("div", rv, [
            Rn(y("input", {
              "onUpdate:modelValue": p[8] || (p[8] = (u) => ve.value = u),
              type: "text",
              placeholder: Xe.value,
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
              disabled: !X.value,
              class: Fe({ disabled: !X.value, "ask-anything-field": zt.value })
            }, null, 42, ov), [
              [Gn, ve.value]
            ]),
            Cu.value ? (k(), A("button", {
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
            ]), 8, av)) : ne("", !0),
            y("button", {
              class: Fe(["send-button", { "ask-anything-send": zt.value }]),
              style: be(E(Pe)),
              onClick: it,
              disabled: !ve.value.trim() && E(Ut).length === 0 || !X.value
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
            ]), 14, lv)
          ])
        ], 2)) : Es.value && !Wn.value ? (k(), A("div", cv, [
          y("div", uv, [
            p[53] || (p[53] = y("p", { class: "ended-text" }, "This chat has ended.", -1)),
            y("button", {
              class: "start-new-conversation-button",
              style: be(E(Pe)),
              onClick: Nu
            }, " Click here to start a new conversation ", 4)
          ])
        ])) : ne("", !0),
        ua.value ? (k(), A("div", {
          key: 8,
          class: "ai-disclaimer",
          style: be(E(ft))
        }, te(E(_l)), 5)) : ne("", !0),
        y("div", {
          class: "powered-by",
          style: be(E(ft))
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
      ta.value ? (k(), A("div", fv, [
        y("div", hv, [
          p[55] || (p[55] = y("h3", null, "Rate your conversation", -1)),
          y("div", dv, [
            (k(), A($e, null, xt(5, (u) => y("button", {
              key: u,
              onClick: (W) => mi.value = u,
              class: Fe([{ active: u <= mi.value }, "star-button"])
            }, " ★ ", 10, pv)), 64))
          ]),
          Rn(y("textarea", {
            "onUpdate:modelValue": p[14] || (p[14] = (u) => yr.value = u),
            placeholder: "Additional feedback (optional)",
            class: "rating-feedback"
          }, null, 512), [
            [Gn, yr.value]
          ]),
          y("div", gv, [
            y("button", {
              onClick: p[15] || (p[15] = (u) => c.submitRating(mi.value, yr.value)),
              disabled: !mi.value,
              class: "submit-button",
              style: be(E(Pe))
            }, " Submit ", 12, mv),
            y("button", {
              onClick: p[16] || (p[16] = (u) => ta.value = !1),
              class: "skip-rating"
            }, " Skip ")
          ])
        ])
      ])) : ne("", !0),
      E(_r) ? (k(), A("div", {
        key: 9,
        class: "preview-modal-overlay",
        onClick: p[19] || (p[19] = //@ts-ignore
        (...u) => E(ie) && E(ie)(...u))
      }, [
        y("div", {
          class: "preview-modal-content",
          onClick: p[18] || (p[18] = Xn(() => {
          }, ["stop"]))
        }, [
          y("button", {
            class: "preview-modal-close",
            onClick: p[17] || (p[17] = //@ts-ignore
            (...u) => E(ie) && E(ie)(...u))
          }, "×"),
          E(Tt) && E(U)(E(Tt).type) ? (k(), A("div", _v, [
            y("img", {
              src: E(es)(E(Tt)),
              alt: E(Tt).filename,
              class: "preview-modal-image"
            }, null, 8, yv),
            y("div", vv, te(E(Tt).filename), 1)
          ])) : ne("", !0)
        ])
      ])) : ne("", !0)
    ], 6)) : (k(), A("div", bv));
  }
}), xv = /* @__PURE__ */ Xc(kv, [["__scopeId", "data-v-d4a20064"]]);
window.process || (window.process = { env: { NODE_ENV: "production" } });
const Vt = window.__INITIAL_DATA__, fu = new URL(window.location.href), hu = fu.searchParams.get("preview") === "true", du = (e) => {
  const t = fu.searchParams.get(e);
  if (!(!t || t === "undefined" || t.trim() === ""))
    return t;
}, Av = hu ? du("widget_id") || (Vt == null ? void 0 : Vt.widgetId) || void 0 : (Vt == null ? void 0 : Vt.widgetId) || void 0, Tv = hu ? (Vt == null ? void 0 : Vt.initialToken) || du("token") || void 0 : (Vt == null ? void 0 : Vt.initialToken) || void 0, Sv = dd(xv, {
  widgetId: Av,
  token: Tv || void 0,
  initialAuthError: null
  // Let backend determine if auth is required
});
Sv.mount("#app");
