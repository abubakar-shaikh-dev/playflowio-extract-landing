import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  B as n,
  C as r,
  D as i,
  E as a,
  F as o,
  I as s,
  L as c,
  M as l,
  N as u,
  P as d,
  R as f,
  S as p,
  T as m,
  V as h,
  _ as g,
  a as _,
  b as v,
  c as y,
  d as b,
  f as x,
  g as S,
  h as C,
  i as w,
  j as T,
  k as E,
  l as D,
  m as O,
  o as k,
  s as A,
  u as j,
  v as M,
  w as ee,
  y as te,
  z as N,
} from "./react.C9ZRtJmI.mjs";
import {
  $ as ne,
  A as re,
  B as ie,
  C as P,
  D as ae,
  E as oe,
  F as se,
  G as ce,
  H as le,
  I as ue,
  J as de,
  K as fe,
  L as pe,
  M as me,
  N as he,
  O as ge,
  P as F,
  Q as _e,
  R as ve,
  S as ye,
  T as be,
  U as xe,
  V as Se,
  W as Ce,
  X as we,
  Y as Te,
  Z as Ee,
  _ as De,
  a as Oe,
  at as I,
  b as ke,
  c as Ae,
  ct as L,
  d as je,
  dt as Me,
  et as Ne,
  f as Pe,
  g as Fe,
  h as Ie,
  i as Le,
  it as Re,
  j as ze,
  k as Be,
  l as Ve,
  lt as He,
  m as Ue,
  n as We,
  nt as Ge,
  o as Ke,
  ot as qe,
  p as Je,
  q as Ye,
  r as Xe,
  rt as Ze,
  s as Qe,
  st as $e,
  tt as et,
  u as tt,
  ut as nt,
  v as rt,
  w as it,
  x as at,
  y as ot,
  z as st,
} from "./motion.CahoPNCh.mjs";
function ct(e) {
  return typeof e == `function`;
}
function lt(e) {
  return typeof e == `boolean`;
}
function R(e) {
  return typeof e == `string`;
}
function z(e) {
  return Number.isFinite(e);
}
function ut(e) {
  return Array.isArray(e);
}
function B(e) {
  return typeof e == `object` && !!e && !ut(e);
}
function dt(e) {
  for (let t in e) return !1;
  return !0;
}
function ft(e) {
  return e === void 0;
}
function pt(e) {
  return e === null;
}
function mt(e) {
  return e == null;
}
function ht(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function gt(e) {
  return B(e) && ct(e.return);
}
function _t(e) {
  return B(e) && ct(e.then);
}
function vt(e) {
  return e instanceof Promise;
}
function yt(e) {
  return `url('${bt(e)}')`;
}
function bt(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function xt(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${
    e
      ? `${e}
`
      : ``
  }In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${
    n
      ? `:
${n}`
      : `.`
  }`;
}
function St(e, t, n) {
  if (H_.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (H_.set(e, t), t))
    .catch((t) => {
      throw (H_.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(P_), H_.set(e, r));
}
function Ct(e, t) {
  F_ && (U_.set(e, t), W_.has(e) && St(e, t, `registered loader ${e}`));
}
function wt() {
  if (!F_) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(G_),
      i = r ? e.slice(G_.length) : e;
    if (!i) continue;
    W_.add(i);
    let a = U_.get(i);
    a ? St(i, a, `registered loader ${i}`) : r && St(i, () => import(n), n);
  }
}
function Tt(e) {
  return typeof e == `object` && !!e && !x(e) && q_ in e;
}
function Et(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function Dt(e, t = `default`, n) {
  n && Ct(n, e);
  let r,
    i,
    a,
    s = () => {
      if (i || !n || !H_.has(n)) return;
      let e = H_.get(n);
      vt(e) ? c(() => e) : (i = Et(e, t));
    },
    c = (e) =>
      i
        ? Promise.resolve(i)
        : ((r ||= e()
            .then((e) => {
              let n = Et(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
          r),
    l = !1,
    u = g(function (t, r) {
      if (
        (o(() => {
          l = !0;
        }, []),
        a)
      )
        throw a;
      if ((s(), n !== void 0 && K_ !== void 0 && K_.add(n), !i)) throw c(e);
      return y(i, { ref: r, ...t });
    });
  return (
    (u.preload = () => (s(), c(e))),
    (u.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: l })),
    u
  );
}
function Ot(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function kt(e) {
  return e === null || !(Y_ in e) ? !1 : typeof e.equals == `function`;
}
function At(e, t) {
  return e === t || (e !== e && t !== t);
}
function jt(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!At(e[r], t[r])) return !1;
  return !0;
}
function Mt(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!Rt(e[r], t[r], !0)) return !1;
  return !0;
}
function Nt(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!At(r, t.get(n))) return !1;
  return !0;
}
function Pt(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!Rt(r, t.get(n), !0)) return !1;
  return !0;
}
function Ft(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function It(e, t) {
  let n = J_(e);
  if (n.length !== J_(t).length) return !1;
  for (let r of n)
    if (!Ot(t, r) || (!(r === `_owner` && Ot(e, `$$typeof`) && e.$$typeof) && !At(e[r], t[r])))
      return !1;
  return !0;
}
function Lt(e, t) {
  let n = J_(e);
  if (n.length !== J_(t).length) return !1;
  for (let r of n)
    if (!Ot(t, r) || (!(r === `_owner` && Ot(e, `$$typeof`) && e.$$typeof) && !Rt(e[r], t[r], !0)))
      return !1;
  return !0;
}
function Rt(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? Mt(e, t) : jt(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? Pt(e, t) : Nt(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return Ft(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? kt(e) && kt(t)
        ? e.equals(t)
        : n
          ? Lt(e, t)
          : It(e, t)
      : !1;
}
function zt(e, t, n = !0) {
  try {
    return Rt(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function Bt(e) {
  return r.useCallback((t) => e[t], [e]);
}
function Vt({ api: e, children: t }) {
  return y(X_.Provider, { value: e, children: t });
}
function Ht() {
  return r.useContext(X_);
}
function Ut({ routes: e, children: t }) {
  let n = Bt(e),
    r = u(() => ({ getRoute: n }), [n]);
  return y(X_.Provider, { value: r, children: t });
}
function Wt() {
  let e = Ht(),
    t = l(Z_),
    n = t?.routeId ?? e.currentRouteId,
    r = t?.routeId ? t.pathVariables : e.currentPathVariables,
    i = n ? e.getRoute?.(n) : void 0;
  return u(() => {
    if (!(!n || !i)) return { ...i, id: n, pathVariables: r };
  }, [n, r, i]);
}
function Gt() {
  let e = Wt();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function Kt(e) {
  let t = Wt(),
    n = r.useRef(t);
  zt(n.current, t) || !t || ((n.current = t), e(t));
}
function qt(e) {
  let t = Ht();
  if (e) return t.getRoute?.(e);
}
function Jt(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function Yt(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function Xt(e, t) {
  let n = Wt(),
    i = qt(t) ?? n;
  return r.useMemo(() => (i ? Jt(i, e) : e), [e, i]);
}
function Zt() {
  return Wt()?.pathVariables;
}
function V(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function H(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
function Qt(e) {
  return e === null || (typeof e != `object` && typeof e != `function`);
}
function $t(e) {
  let t = Object.getPrototypeOf(e);
  return (
    t === Object.prototype ||
    t === null ||
    Object.getPrototypeOf(t) === null ||
    Object.getOwnPropertyNames(t).sort().join(`\0`) === fv
  );
}
function en(e) {
  return Object.prototype.toString.call(e).slice(8, -1);
}
function tn(e) {
  switch (e) {
    case `"`:
      return `\\"`;
    case `<`:
      return `\\u003C`;
    case `\\`:
      return `\\\\`;
    case `
`:
      return `\\n`;
    case `\r`:
      return `\\r`;
    case `	`:
      return `\\t`;
    case `\b`:
      return `\\b`;
    case `\f`:
      return `\\f`;
    case `\u2028`:
      return `\\u2028`;
    case `\u2029`:
      return `\\u2029`;
    default:
      return e < ` ` ? `\\u${e.charCodeAt(0).toString(16).padStart(4, `0`)}` : ``;
  }
}
function nn(e) {
  let t = ``,
    n = 0,
    r = e.length;
  for (let i = 0; i < r; i += 1) {
    let r = e[i],
      a = tn(r);
    a && ((t += e.slice(n, i) + a), (n = i + 1));
  }
  return `"${n === 0 ? e : t + e.slice(n)}"`;
}
function rn(e) {
  return Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  );
}
function an(e) {
  return pv.test(e) ? `.` + e : `[` + JSON.stringify(e) + `]`;
}
function on(e) {
  return !(!Number.isInteger(e) || e < 0 || e > uv);
}
function sn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > lv);
}
function cn(e) {
  if (e.length === 0 || (e.length > 1 && e.charCodeAt(0) === 48)) return !1;
  for (let t = 0; t < e.length; t++) {
    let n = e.charCodeAt(t);
    if (n < 48 || n > 57) return !1;
  }
  return on(+e);
}
function ln(e) {
  let t = Object.keys(e);
  for (var n = t.length - 1; n >= 0 && !cn(t[n]); n--);
  return ((t.length = n + 1), t);
}
function un(e) {
  return new Uint8Array(e).toBase64();
}
function dn(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function fn(e) {
  return Buffer.from(e).toString(`base64`);
}
function pn(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function mn(e) {
  let t = new Uint8Array(e),
    n = ``,
    r = 32768;
  for (let e = 0; e < t.length; e += r) {
    let i = t.subarray(e, e + r);
    n += String.fromCharCode.apply(null, i);
  }
  return btoa(n);
}
function hn(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function gn(e, t) {
  return _n(JSON.parse(e), t);
}
function _n(e, t) {
  if (typeof e == `number`) return a(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let n = e,
    r = Array(n.length),
    i = null;
  function a(e, o = !1) {
    if (e === nv) return;
    if (e === iv) return NaN;
    if (e === av) return 1 / 0;
    if (e === ov) return -1 / 0;
    if (e === sv) return -0;
    if (o || typeof e != `number`) throw Error(`Invalid input`);
    if (e in r) return r[e];
    let s = n[e];
    if (!s || typeof s != `object`) r[e] = s;
    else if (Array.isArray(s))
      if (typeof s[0] == `string`) {
        let o = s[0],
          c = t && Object.hasOwn(t, o) ? t[o] : void 0;
        if (c) {
          let t = s[1];
          if ((typeof t != `number` && (t = n.push(s[1]) - 1), (i ??= new Set()), i.has(t)))
            throw Error(`Invalid circular reference`);
          return (i.add(t), (r[e] = c(a(t))), i.delete(t), r[e]);
        }
        switch (o) {
          case `Date`:
            r[e] = new Date(s[1]);
            break;
          case `Set`:
            let t = new Set();
            r[e] = t;
            for (let e = 1; e < s.length; e += 1) t.add(a(s[e]));
            break;
          case `Map`:
            let i = new Map();
            r[e] = i;
            for (let e = 1; e < s.length; e += 2) i.set(a(s[e]), a(s[e + 1]));
            break;
          case `RegExp`:
            r[e] = new RegExp(s[1], s[2]);
            break;
          case `Object`: {
            let t = s[1];
            if (typeof n[t] == `object` && n[t][0] !== `BigInt`) throw Error(`Invalid input`);
            r[e] = Object(a(t));
            break;
          }
          case `BigInt`:
            r[e] = BigInt(s[1]);
            break;
          case `null`:
            let c = Object.create(null);
            r[e] = c;
            for (let e = 1; e < s.length; e += 2) {
              if (s[e] === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              c[s[e]] = a(s[e + 1]);
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (n[s[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = globalThis[o],
              i = a(s[1]);
            r[e] = s[2] === void 0 ? new t(i) : new t(i, s[2], s[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = s[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            let n = _v(t);
            r[e] = n;
            break;
          }
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`: {
            let t = o.slice(9);
            r[e] = Temporal[t].from(s[1]);
            break;
          }
          case `URL`: {
            let t = new URL(s[1]);
            r[e] = t;
            break;
          }
          case `URLSearchParams`: {
            let t = new URLSearchParams(s[1]);
            r[e] = t;
            break;
          }
          default:
            throw Error(`Unknown type ${o}`);
        }
      } else if (s[0] === cv) {
        let t = s[1];
        if (!sn(t)) throw Error(`Invalid input`);
        let n = [];
        ((r[e] = n), (n[uv] = void 0), delete n[uv]);
        for (let e = 2; e < s.length; e += 2) {
          let r = s[e];
          if (!on(r) || r >= t) throw Error(`Invalid input`);
          n[r] = a(s[e + 1]);
        }
        n.length = t;
      } else {
        let t = Array(s.length);
        r[e] = t;
        for (let e = 0; e < s.length; e += 1) {
          let n = s[e];
          n !== rv && (t[e] = a(n));
        }
      }
    else {
      let t = {};
      r[e] = t;
      for (let e of Object.keys(s)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        let n = s[e];
        t[e] = a(n);
      }
    }
    return r[e];
  }
  return a(0);
}
function vn(e, t) {
  let n = yn(!1, e, t);
  return typeof n == `string` ? n : `[${n.join(`,`)}]`;
}
function yn(e, t, n) {
  let r = [],
    i = new Map(),
    a = [];
  if (n) for (let e of Object.getOwnPropertyNames(n)) a.push({ key: e, fn: n[e] });
  let o = [],
    s = 0;
  function c(n, l) {
    if (n === void 0) return nv;
    if (Number.isNaN(n)) return iv;
    if (n === 1 / 0) return av;
    if (n === -1 / 0) return ov;
    if (n === 0 && 1 / n < 0) return sv;
    if (i.has(n)) return i.get(n);
    ((l ??= s++), i.set(n, l));
    for (let { key: e, fn: t } of a) {
      let i = t(n);
      if (i) return ((r[l] = `["${e}",${c(i)}]`), l);
    }
    if (typeof n == `function`) throw new dv(`Cannot stringify a function`, o, n, t);
    if (typeof n == `symbol`) throw new dv(`Cannot stringify a Symbol primitive`, o, n, t);
    let u = ``;
    if (Qt(n)) u = bn(n);
    else if (typeof n.then == `function`) {
      if (!e)
        throw new dv(
          `Cannot stringify a Promise or thenable — use stringifyAsync instead`,
          o,
          n,
          t
        );
      u = Promise.resolve(n).then((e) => {
        let t = c(e, l);
        t < 0 && (r[l] = t);
      });
    } else {
      let e = en(n);
      switch (e) {
        case `Number`:
        case `String`:
        case `Boolean`:
        case `BigInt`:
          u = `["Object",${c(n.valueOf())}]`;
          break;
        case `Date`:
          u = `["Date","${isNaN(n.getDate()) ? `` : n.toISOString()}"]`;
          break;
        case `URL`:
          u = `["URL",${nn(n.toString())}]`;
          break;
        case `URLSearchParams`:
          u = `["URLSearchParams",${nn(n.toString())}]`;
          break;
        case `RegExp`:
          let { source: r, flags: i } = n;
          u = i ? `["RegExp",${nn(r)},"${i}"]` : `["RegExp",${nn(r)}]`;
          break;
        case `Array`: {
          let e = !1;
          u = `[`;
          for (let t = 0; t < n.length; t += 1)
            if ((t > 0 && (u += `,`), Object.hasOwn(n, t)))
              (o.push(`[${t}]`), (u += c(n[t])), o.pop());
            else if (e) u += rv;
            else {
              let t = ln(n),
                r = t.length,
                i = String(n.length).length;
              if ((n.length - r) * 3 > 4 + i + r * (i + 1)) {
                u = `[` + cv + `,` + n.length;
                for (let e = 0; e < t.length; e++) {
                  let r = t[e];
                  (o.push(`[${r}]`), (u += `,` + r + `,` + c(n[r])), o.pop());
                }
                break;
              } else ((e = !0), (u += rv));
            }
          u += `]`;
          break;
        }
        case `Set`:
          u = `["Set"`;
          for (let e of n) u += `,${c(e)}`;
          u += `]`;
          break;
        case `Map`:
          u = `["Map"`;
          for (let [e, t] of n)
            (o.push(`.get(${Qt(e) ? bn(e) : `...`})`), (u += `,${c(e)},${c(t)}`), o.pop());
          u += `]`;
          break;
        case `Int8Array`:
        case `Uint8Array`:
        case `Uint8ClampedArray`:
        case `Int16Array`:
        case `Uint16Array`:
        case `Float16Array`:
        case `Int32Array`:
        case `Uint32Array`:
        case `Float32Array`:
        case `Float64Array`:
        case `BigInt64Array`:
        case `BigUint64Array`:
        case `DataView`: {
          let t = n;
          ((u = `["` + e + `",` + c(t.buffer)),
            t.byteLength !== t.buffer.byteLength && (u += `,${t.byteOffset},${t.length}`),
            (u += `]`));
          break;
        }
        case `ArrayBuffer`:
          u = `["ArrayBuffer","${gv(n)}"]`;
          break;
        case `Temporal.Duration`:
        case `Temporal.Instant`:
        case `Temporal.PlainDate`:
        case `Temporal.PlainTime`:
        case `Temporal.PlainDateTime`:
        case `Temporal.PlainMonthDay`:
        case `Temporal.PlainYearMonth`:
        case `Temporal.ZonedDateTime`:
          u = `["${e}",${nn(n.toString())}]`;
          break;
        default:
          if (!$t(n)) throw new dv(`Cannot stringify arbitrary non-POJOs`, o, n, t);
          if (rn(n).length > 0) throw new dv(`Cannot stringify POJOs with symbolic keys`, o, n, t);
          if (Object.getPrototypeOf(n) === null) {
            u = `["null"`;
            for (let e of Object.keys(n)) {
              if (e === `__proto__`)
                throw new dv(`Cannot stringify objects with __proto__ keys`, o, n, t);
              (o.push(an(e)), (u += `,${nn(e)},${c(n[e])}`), o.pop());
            }
            u += `]`;
          } else {
            u = `{`;
            let e = !1;
            for (let r of Object.keys(n)) {
              if (r === `__proto__`)
                throw new dv(`Cannot stringify objects with __proto__ keys`, o, n, t);
              (e && (u += `,`), (e = !0), o.push(an(r)), (u += `${nn(r)}:${c(n[r])}`), o.pop());
            }
            u += `}`;
          }
      }
    }
    return ((r[l] = u), l);
  }
  let l = c(t);
  return l < 0 ? `${l}` : r;
}
function bn(e) {
  let t = typeof e;
  return t === `string`
    ? nn(e)
    : e === void 0
      ? nv.toString()
      : e === 0 && 1 / e < 0
        ? sv.toString()
        : t === `bigint`
          ? `["BigInt","${e}"]`
          : String(e);
}
function xn(e, t, n = `lazy`) {
  switch ((K.__framer_events?.push([e, t, n]), e)) {
    case `published_site_click`: {
      let { trackingId: e, href: n } = t;
      e &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: e, href: n } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let { trackingId: e } = t;
      e &&
        document.dispatchEvent(new CustomEvent(`framer:formsubmit`, { detail: { trackingId: e } }));
      break;
    }
    case `published_site_pageview`: {
      let { framerLocale: e } = t;
      document.dispatchEvent(new CustomEvent(`framer:pageview`, { detail: { framerLocale: e } }));
      break;
    }
    case `published_site_trigger_invoke`: {
      let { trackingId: e } = t;
      e &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: e } })
        );
      break;
    }
  }
}
function Sn(e) {
  return R(e) && (e === `` || yv.test(e));
}
function Cn() {
  return { [bv.QueryCache]: new Map(), [bv.CollectionUtilsCache]: new Map() };
}
function wn() {
  if (!F_) return;
  if (xv !== void 0) return xv;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      xv = gn(e.text) ?? Cn();
    } catch (e) {
      ((xv = Cn()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      R_(() => {
        (e?.remove(), (e = null));
      }),
      xv
    );
  }
}
function Tn(e, t) {
  if (
    (console.warn(
      xt(
        `Failed to resolve raw query result from DOM during hydration for: ${t}. This might make the page load slightly slower.`
      )
    ),
    Math.random() < 0.01)
  ) {
    let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
    xn(`published_site_load_error`, { message: String(e), stack: t });
  }
}
function En(e, t) {
  let n = wn();
  return n ? n[e].has(t) : !1;
}
function Dn(e, t) {
  let n = wn();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function On(e) {
  return e?.id ?? $_;
}
function kn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function An(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (Tv.has(n)) return Tv.get(n);
    let r = new Dv(n, t);
    return (Tv.set(n, r), r);
  };
}
function jn({ children: e, collectionUtils: t }) {
  let n = u(() => ({ get: An(t) }), [t]);
  return y(Ev.Provider, { value: n, children: e });
}
function Mn() {
  return l(Ev);
}
function Nn() {
  for (let e of Av) e();
  Av.clear();
}
function Pn(e) {
  return new Promise((t) => {
    if ((Av.add(t), document.hidden)) {
      Nn();
      return;
    }
    (document.addEventListener(`visibilitychange`, Nn),
      document.addEventListener(`pagehide`, Nn),
      Fe.read(() => {
        In(e).then(() => {
          (Av.delete(t), !e?.signal?.aborted && t());
        });
      }));
  });
}
function Fn(e) {
  return new Promise((t) => {
    (setTimeout(t, 100),
      Fe.read(
        () => {
          In(e).then(t);
        },
        !1,
        !0
      ));
  });
}
function In(e) {
  let t = e?.priority,
    n = K.scheduler;
  return t === `background`
    ? Ln(1)
    : Ov && n
      ? n.yield(e).catch(P_)
      : kv && n
        ? n.postTask(() => {}, e).catch(P_)
        : t === `user-blocking`
          ? Promise.resolve()
          : Ln(0);
}
function Ln(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function Rn(e) {
  let { continueAfter: t, ensureContinueBeforeUnload: n, ...r } = e ?? {};
  return n ? Pn(r) : t === `paint` ? Fn(r) : In(r);
}
function zn() {
  let e = Mn(),
    { getRoute: t } = Ht();
  return d(
    (n, r, i = !0, a = !0) => {
      if (!n || !t) return;
      let o = t(n),
        { pathVariables: s, locale: c } = r;
      return Vn(o, { routeId: n, pathVariables: s, locale: c, collectionUtils: e }, i, a);
    },
    [t, e]
  );
}
function Bn(e, t = !0) {
  let n = zn();
  o(() => {
    if (!(!t || !jv)) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function Vn(e, t, n = !0, r = !0) {
  if (!jv || !e) return;
  let i = e.page;
  if (!(!i || !Tt(i))) {
    n && (await Rn());
    try {
      let e = await i.preload();
      r && t && e && (await Hn(e, t));
    } catch {}
  }
}
async function Hn(e, t) {
  let n = e.loader;
  if (!n?.load) return;
  let r = {
    signal: t.signal ?? new AbortController().signal,
    pathVariables: t.pathVariables ?? {},
    routeId: t.routeId,
    locale: t.locale,
    collectionUtils: t.collectionUtils,
  };
  try {
    await n.load({}, r);
  } catch {}
}
function Un() {
  return n === void 0 ? void 0 : n;
}
function Wn() {
  let e = Un();
  return e ? Mv.test(e.platform) : !1;
}
function Gn() {
  let e = Un();
  return e
    ? Nv.test(e.platform)
      ? !0
      : Pv.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function Kn() {
  return Wn() || Gn();
}
function qn() {
  let e = Un();
  return e ? Fv.test(e.userAgent) : !1;
}
function Jn() {
  let e = Un();
  return e ? Iv.test(e.userAgent) && Lv.test(e.vendor) && !qn() : !1;
}
function Yn() {
  let e = Un();
  return e ? Rv.test(e.userAgent) && zv.test(e.vendor) : !1;
}
function Xn() {
  let e = Un();
  return e ? Bv.test(e.userAgent) : !1;
}
function Zn() {
  return typeof document == `object`;
}
function Qn() {
  let e = Un();
  if (!e) return -1;
  let t = Vv.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function $n() {
  let e = Un();
  return e ? Hv.test(e.userAgent) : !1;
}
function er() {
  return !1;
}
function tr() {
  let e = Un();
  return e && Uv.test(e.userAgent) ? `tablet` : e && Wv.test(e.userAgent) ? `phone` : `desktop`;
}
function nr() {
  return tr() === `desktop`;
}
function rr(e) {
  return Kn() ? e.metaKey : e.ctrlKey;
}
function ir(e, t) {
  return e.replace(Jv, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function ar(e, t = !1) {
  let n = ``;
  if (h !== void 0)
    if (t) n = h.location.search;
    else {
      let e = h.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? h.location.search : e === `` ? `` : `?${e}`;
    }
  return n ? or(n, e) : e;
}
function or(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== Yv && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function sr(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(Jv)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !R(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = vt(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = vt(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = vt(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    !t ||
      !n ||
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function cr(e, t) {
  return t ? `/${t}${e}` : e;
}
async function lr({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await sr(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = cr(u.path, t.slug)),
    o && u.path && (u.path = ar(u.path, !0)),
    u
  );
}
function ur(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = dr(e),
    [r, i] = dr(t),
    a = fr(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function dr(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function fr(e, t) {
  if (e === t || ((e = `/` + pr(e)), (t = `/` + pr(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = Qv(e, 1 + s);
    if (n !== Qv(t, 1 + s)) break;
    n === Zv && (o = s);
  }
  if (s === a)
    if (i > a) {
      if (Qv(t, 1 + s) === Zv) return ey(t, 1 + s + 1);
      if (s === 0) return ey(t, 1 + s);
    } else r > a && (Qv(e, 1 + s) === Zv ? (o = s) : s === 0 && (o = 0));
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || Qv(e, s) === Zv) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${ey(t, 1 + o)}`;
}
function pr(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = Qv(e, o);
    else if (ry(a)) break;
    else a = Zv;
    if (ry(a)) {
      if (!(r === o - 1 || i === 1))
        if (i === 2) {
          if (t.length < 2 || n !== 2 || Qv(t, t.length - 1) !== Xv || Qv(t, t.length - 2) !== Xv) {
            if (t.length > 2) {
              let e = $v(t, ny);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = ey(t, 0, e)), (n = t.length - 1 - $v(t, ny))),
                (r = o),
                (i = 0));
              continue;
            } else if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
          ty && ((t += t.length > 0 ? `${ny}..` : `..`), (n = 2));
        } else
          (t.length > 0 ? (t += `${ny}${ey(e, r + 1, o)}`) : (t = ey(e, r + 1, o)),
            (n = o - r - 1));
      ((r = o), (i = 0));
    } else a === Xv && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function mr(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || h.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function hr(e, t, n) {
  let r = Jt(t, e);
  if (!r) return;
  let i = Object.assign({}, t?.elements, n);
  return r.replace(Jv, (e, t) => i[t] ?? e);
}
function gr(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: f,
  }
) {
  let p = hr(i, e, o);
  if (l) return p ?? ``;
  let m = t ?? `/`;
  (n && d && (m = n[d] ?? m), r && (m = m.replace(Jv, (e, t) => String(r[t] || e))));
  let g = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (g = g.replace(Jv, (e, t) => String(a[t] || e)));
  let _ = !!(m === g && p),
    v = !_ && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && m !== g;
  if (s)
    if (iy.has(m) && h !== void 0) {
      let e = mr(u);
      g = ur(h.location.pathname, e + g);
    } else g = ur(m, g);
  else g = cr(g, f);
  let y = _ || v;
  return ((c || y) && (g = ar(g, y)), p && (g = `${g}#${p}`), g);
}
function _r() {
  if (ay) return;
  ay = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (h.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((h.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), xn(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function vr({ children: e, value: t }) {
  return y(oy.Provider, { value: t, children: e });
}
function yr() {
  return r.useContext(oy);
}
function br(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function xr(e) {
  let t = sy,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < cy; ) ((n = e.next(t)), r.push(n.value), (t += sy));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - sy }
  );
}
function Sr(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function Cr(e) {
  let { innerWidth: t, innerHeight: n } = h,
    [r, i] = Sr(e.x),
    [a, o] = Sr(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function wr(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Tr(e) {
  return e ? uy[e] : void 0;
}
function Er(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Dr(t)) {
    let { easing: e, duration: n } = xr(
      re({ keyframes: [0, 1], ...Or(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Tr(n?.mask?.type),
    o = wr(n, `start`, e, a),
    s = wr({ ...dy, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Dr(e) {
  return e.type === `spring`;
}
function Or(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function kr({ exit: e = py, enter: t }) {
  let n = document.createElement(`style`);
  n.id = fy;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += Er(`exit`, e)),
    (r += Er(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function Ar() {
  R_(() => {
    Fe.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(fy);
      e && document.head.removeChild(e);
    });
  });
}
function jr() {
  return !!document.startViewTransition;
}
function Mr(e) {
  return new Promise((t) => {
    Fe.render(() => {
      (performance.mark(`framer-vt-style`), kr(e), t());
    });
  });
}
async function Nr(e, t, n) {
  if (!jr()) {
    e();
    return;
  }
  if ((await Mr(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      !n?.aborted && (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(my),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), Ar());
      })
      .catch(my),
    r
  );
}
function Pr() {
  let e = yr(),
    n = t(void 0);
  return (
    o(() => {
      n.current &&= (n.current(), void 0);
    }),
    d(
      (t, r, i, a) => {
        let o = br(t, r, e);
        if (o) {
          let e = new Promise((e) => {
            n.current = e;
          });
          return Nr(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function Fr(e, t) {
  R_(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) return;
    let r = new URL(e, t);
    ((r.search = ``), n.setAttribute(`href`, r.toString()));
  });
}
function Ir(e, t, n, r = ee) {
  r(() => {
    let t = async (e) => (await Rn({ ...n, continueAfter: `paint` }), e()),
      r = t(e);
    return () => {
      (async () => {
        let e = await r;
        e && t(e);
      })();
    };
  }, t);
}
function Lr(e) {
  let n = t(void 0);
  return (
    Ir(
      () => {
        n.current &&= (n.current(), void 0);
      },
      void 0,
      { priority: `user-blocking` }
    ),
    d(
      (t) => {
        let r = new Promise((e) => {
          n.current = e;
        });
        if (!e) return { promise: r, measureDetail: t, ignore: null };
        let i = `${e}-start`,
          a = `${e}-end`,
          o = !1;
        return (
          performance.mark(i),
          r
            .finally(() => {
              o || (performance.mark(a), performance.measure(e, { start: i, end: a, detail: t }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: r,
            measureDetail: t,
            ignore: () => {
              ((o = !0), n.current?.(), (n.current = void 0));
            },
          }
        );
      },
      [e]
    )
  );
}
function Rr(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let { hash: i, pathVariables: a, localeId: o, currentRoutePath: s } = n,
    c = `historyPath` in n ? n.historyPath : gr(t, n),
    l = s !== void 0 && s === r,
    u = Br(),
    d = l ? u?.queryParamBackAnchorSearch : void 0;
  try {
    Xr({ routeId: e, hash: i, pathVariables: a, localeId: o, queryParamBackAnchorSearch: d }, c);
  } catch {}
}
function zr(e) {
  return B(e) && `routeId` in e;
}
function Br(e = h.history.state) {
  return zr(e) ? e : void 0;
}
function Vr(e) {
  return e?.entryId;
}
function Hr(e) {
  _y = e;
}
function Ur() {
  return _y;
}
function Wr() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function Gr(e, t) {
  return Kr(e, Vr(e) ?? Vr(t));
}
function Kr(e, t = Wr()) {
  return { ...e, entryId: t };
}
function qr(e, t, n = !1) {
  (performance.mark(`framer-history-replace`),
    Hr(Gr(e, Br())),
    t && Fr(t, h.location.href),
    Kv().privateRouterReplaceState
      ? (!t || t === h.location.href
          ? h.History.prototype.replaceState
          : h.history.replaceState
        ).call(h.history, _y, ``, t)
      : (n ? h.History.prototype.replaceState : h.history.replaceState).call(h.history, _y, ``, t));
}
function Jr(e) {
  (performance.mark(`framer-history-replace`),
    Hr(Kr(e)),
    History.prototype.replaceState.call(h.history, _y, ``, void 0));
}
function Yr(e) {
  let t = h.navigation?.transition;
  if (!t) {
    e();
    return;
  }
  let n = () => {
    let n = h.navigation.transition;
    if (n && n !== t) {
      Yr(e);
      return;
    }
    e();
  };
  t.finished.then(n, n);
}
function Xr(e, t) {
  (performance.mark(`framer-history-push`),
    Hr(Kr(e)),
    Fr(t, h.location.href),
    _r(),
    h.history.pushState(_y, ``, t));
}
function Zr({ disabled: e, routeId: t, initialPathVariables: n, initialLocaleId: r }) {
  ee(() => {
    if (e) return;
    performance.mark(`framer-history-set-initial-state`);
    let i = h.location.hash ? h.location.hash.slice(1) : void 0;
    qr({ ...Br(), routeId: t, hash: i, pathVariables: n, localeId: r }, void 0, !0);
  }, []);
}
function Qr(e, n, r) {
  let i = Pr(),
    a = Lr(`framer-route-change`),
    s = t(void 0),
    c = d(() => {
      (s.current?.resolve(), (s.current = void 0));
    }, []),
    l = d(
      async ({ state: t }) => {
        if (!zr(t)) return;
        let o = a({ popstate: !0 }),
          s = Yt();
        (o.promise.finally(s), Hr(t));
        let { routeId: l, hash: u, pathVariables: d, localeId: f } = t,
          p = R(u) ? u : h.location.hash ? h.location.hash.slice(1) : void 0,
          m = !1,
          g = () => {
            m ||=
              (r(
                l,
                R(f) ? f : void 0,
                p,
                h.location.pathname + h.location.search + h.location.hash,
                B(d) ? d : void 0,
                !0,
                o,
                !1
              ),
              !0);
          },
          _ = e === `after-transition`;
        (await Promise.resolve(i(n.current, l, g))
          .then((e) => e?.updateCallbackDone)
          .catch(g)
          .finally(() => {
            _ || c();
          }),
          await o.promise,
          _ && c(),
          await h.navigation?.transition?.finished.catch(P_),
          gy(),
          Fr(h.location.href));
      },
      [n, a, c, r, i, e]
    ),
    u = d(
      (t) => {
        if (t.navigationType !== `traverse` || !t.canIntercept) return;
        let n = t.destination?.getState();
        zr(n) &&
          t.intercept({
            async handler() {
              (await new Promise((e, t) => {
                s.current = { resolve: e, reject: t };
              }),
                (s.current = void 0));
            },
            scroll: e,
          });
      },
      [e]
    );
  o(
    () => (
      h.addEventListener(`popstate`, l),
      vy && h.navigation.addEventListener(`navigate`, u),
      () => {
        (h.removeEventListener(`popstate`, l),
          vy && h.navigation.removeEventListener(`navigate`, u));
      }
    ),
    [l, u]
  );
}
async function $r(e, t, n) {
  if (!e.path || !t) return !1;
  let r = cr(ir(e.path, t), n.slug);
  return (await fetch(r, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect`
    ? ((h.location.href = h.location.origin + r), !0)
    : !1;
}
function ei() {
  let e = Mn();
  return d((t) => ti({ ...t, collectionUtils: e }), [e]);
}
async function ti(e) {
  let t = await lr(e);
  if (t) {
    try {
      localStorage.preferredLocale = e.nextLocale.code;
    } catch {}
    try {
      if (!R(t.path)) throw Error(`Expected result.path to be a string`);
      if (t.isMissingInLocale && (await $r(e.route, t.pathVariables, e.nextLocale))) return;
    } catch {}
    return t;
  }
}
function ni(e, t) {
  let n = Vr(Br());
  n &&
    Yr(() => {
      try {
        let r = Br();
        if (!r || Vr(r) !== n) return;
        let i = r.paginationInfo === void 0 || r.paginationInfo[e] === void 0,
          a = { ...r.paginationInfo, [e]: t };
        qr({ ...r, paginationInfo: a }, void 0, i);
      } catch {}
    });
}
function ri(e) {
  let n = t(Promise.resolve()),
    r = t(),
    i = d(
      (t) => {
        if (t.navigationType === `traverse` || !t.canIntercept) return;
        let i = r.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          t.intercept({ handler: () => n.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return d(
    (t, a, o) => {
      if (!vy) {
        o?.();
        return;
      }
      ((n.current = t),
        (r.current = a),
        h.navigation.addEventListener(`navigate`, i),
        e || o?.(),
        t.finally(() => {
          n.current === t &&
            ((r.current = void 0), h.navigation.removeEventListener(`navigate`, i));
        }));
    },
    [e, i]
  );
}
function ii(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`; ) t++;
  for (; n > t && e[n - 1] === `-`; ) n--;
  return e.slice(t, n);
}
function ai(e) {
  return ii(e.trim().toLowerCase().replace(yy, `-`));
}
function oi({ children: e, value: t }) {
  return y(xy.Provider, { value: t, children: e });
}
function si() {
  return l(xy);
}
function ci(e, n) {
  let r = c(() => ({ inputs: n, result: e() }))[0],
    i = t(!0),
    a = t(r),
    s =
      i.current || (n && a.current.inputs && zt(n, a.current.inputs, !1))
        ? a.current
        : { inputs: n, result: e() };
  return (
    o(() => {
      ((i.current = !1), (a.current = s));
    }, [s]),
    s.result
  );
}
function li(e, t) {
  return ci(() => e, t);
}
function ui() {
  return r.useContext(wy);
}
function di() {
  return ui().activeLocale?.code ?? `en-US`;
}
function fi() {
  return r.useContext(Ty);
}
function pi() {
  return h.location.search;
}
function mi() {
  return ``;
}
function hi(e) {
  return (
    Ey.add(e),
    h.addEventListener(`popstate`, e),
    () => {
      (Ey.delete(e), h.removeEventListener(`popstate`, e));
    }
  );
}
function gi() {
  for (let e of Ey) e();
}
function _i({ children: e }) {
  let t = si() === `preview`,
    [n, r] = c(``),
    i = E(p(hi, pi, mi));
  Ht();
  let a = t ? n : i,
    o = d(
      async (e) => {
        if (t) {
          M(() => {
            r((t) => e(new URLSearchParams(t)).toString());
          });
          return;
        }
        await Rn({ continueAfter: `paint` });
        let n = Br();
        if (!n) return;
        let i = new URL(h.location.href),
          a = e(i.searchParams).toString();
        i.search = a;
        let o = n.queryParamBackAnchorSearch,
          s = h.location.search.slice(1),
          c = o === void 0 && a !== s,
          l = o !== void 0 && a === o,
          u = { ...n, queryParamBackAnchorSearch: l ? void 0 : (o ?? (c ? s : void 0)) },
          d = i.toString();
        (c || l ? await Xr(u, d) : qr(u, d), gi());
      },
      [t]
    ),
    s = ci(() => ({ urlSearchParams: new URLSearchParams(a), replaceSearchParams: o }), [a, o]);
  return y(Dy.Provider, { value: s, children: e });
}
function vi({ parameterName: e }) {
  let n = t(e),
    { urlSearchParams: r, replaceSearchParams: i } = l(Dy);
  return [
    u(() => r.getAll(n.current), [r]),
    d(
      async (e) => {
        ut(e) &&
          (await i((t) => {
            let r = n.current,
              i = new URLSearchParams(),
              a = !1;
            for (let [n, o] of t.entries()) {
              if (n !== r) {
                i.append(n, o);
                continue;
              }
              if (!a) {
                a = !0;
                for (let t of e) R(t) && i.append(r, t);
              }
            }
            if (!a) for (let t of e) R(t) && i.append(r, t);
            return i;
          }));
      },
      [i]
    ),
  ];
}
function yi({ initialValue: e, parameterName: n, optional: r }) {
  let i = t(r ? void 0 : R(e) ? e : ``),
    [a, o] = vi({ parameterName: n });
  return [
    u(() => (a.length === 0 ? i.current : (a[0] ?? ``)), [a]),
    d(
      async (e) => {
        if (e === i.current) return o(Q_);
        if (R(e)) return o([e]);
      },
      [o]
    ),
  ];
}
function bi({ collectionId: e, initialValue: n, parameterName: r, optional: i }) {
  let a = Mn(),
    o = ui().activeLocale ?? void 0,
    s = t(i ? void 0 : n),
    [c, l] = yi({ initialValue: void 0, parameterName: r, optional: !0 });
  return [
    u(() => (R(c) ? Si(xi(a, e).getRecordIdBySlug(c, o)) : s.current), [a, e, o, c]),
    d(
      async (t) => {
        if (ft(t)) return l(void 0);
        let n = await xi(a, e).getSlugByRecordId(t, o);
        R(n) && (await l(n));
      },
      [a, e, o, l]
    ),
  ];
}
function xi(e, t) {
  let n = e?.get(t);
  return (V(n, () => `CollectionUtilsCache not found for collectionId: ${t}`), n);
}
function Si(e) {
  if (vt(e)) throw e;
  return e;
}
function Ci() {
  let e = new Event(`change`, { bubbles: !0 });
  return ((e[Oy] = 1), e);
}
function wi() {
  let e = new MouseEvent(`click`, { bubbles: !0 });
  return ((e[Oy] = 1), e);
}
function Ti(e) {
  return e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)
    ? `checked`
    : `value`;
}
function Ei(e) {
  return Oy in e && e[Oy] === 1;
}
function Di(e) {
  return ky in e.nativeEvent && e.nativeEvent[ky] === 1;
}
function Oi(e) {
  let n = t(!1),
    r = t(null),
    i = p(z_, V_, Ay);
  return (
    o(() => {
      if (!i) return;
      let t = r.current;
      if (n.current || !t) return;
      n.current = !0;
      let a = Ti(t),
        o = t[a];
      if (o === e) return;
      if (t.type === `radio` && o === !0) {
        ((t.checked = !1), t.dispatchEvent(wi()));
        return;
      }
      if (a === `checked`) {
        let e = wi();
        ((e[ky] = 1), t.dispatchEvent(e), t.dispatchEvent(wi()));
        return;
      }
      if (t.nodeName === `SELECT`) {
        t.dispatchEvent(Ci());
        return;
      }
      let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), a)?.set;
      if (!s) return;
      s.call(t, ``);
      let c = Ci();
      ((c[ky] = 1),
        t.dispatchEvent(c),
        queueMicrotask(() => {
          (s.call(t, o), t.dispatchEvent(Ci()));
        }));
    }, [i]),
    r
  );
}
function ki() {
  if (!jy) return;
  ((Ny = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  jy.forEach((n) => t.addEventListener(n, My, e));
}
function Ai() {
  return (
    o(() => {
      if (!Ny || !jy) return;
      let e = { capture: !0 },
        t = document.body;
      (jy.forEach((n) => t.removeEventListener(n, My, e)),
        (jy = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function ji(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function Mi(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function Ni() {
  (($y = new Qy()), $y.render.markStart());
}
function Pi() {
  (m(() => {
    $y?.useInsertionEffects.markRouterStart();
  }, []),
    ee(() => {
      $y?.useLayoutEffects.markRouterStart();
    }, []),
    o(() => {
      $y?.useEffects.markRouterStart();
    }, []));
}
function Fi() {
  (m(() => {
    ($y?.render.markEnd(), $y?.useInsertionEffects.markStart());
  }, []),
    ee(() => {
      if (($y?.useLayoutEffects.markStart(), document.visibilityState !== `visible`)) {
        eb = !0;
        return;
      }
      Fe.read(() => {
        ($y?.browserRendering.requestAnimationFrame.markStart(),
          $y?.unattributedHydrationOverhead.measure());
      });
    }, []),
    o(() => {
      ($y?.useEffects.markStart(),
        $y?.browserRendering.hasStarted ||
          ($y?.mutationEffects.measure(), $y?.useEffects.markAreSynchronous()));
    }, []));
}
function Ii() {
  (m(() => {
    $y?.useInsertionEffects.markEnd();
  }, []),
    ee(() => {
      ($y?.useLayoutEffects.markEnd(),
        !(eb || document.visibilityState !== `visible`) &&
          Fe.read(() => {
            ($y?.browserRendering.requestAnimationFrame.markEnd(),
              Rn().then(() => {
                $y?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    o(() => {
      $y?.useEffects.markEnd();
    }, []));
}
function Li() {
  return (Fi(), null);
}
function Ri() {
  return (Ii(), null);
}
function zi(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return r.isValidElement(e) ? r.cloneElement(e, n) : y(e, { ...n });
}
function Bi() {
  return ib;
}
function Vi(e) {
  if (ab?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      V(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: Wi(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          V(t, `localizedPath must be defined`);
          let i = Wi(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    ab = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: ab.pathRoutes,
    paths: ab.paths,
    pathRoutesLocalized: ab.pathRoutesLocalized,
    pathsLocalized: ab.pathsLocalized,
  };
}
function Hi(e, t, n = !0, r = Bi()) {
  return Ui(e, t, r, n);
}
function Ui(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = Vi(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = Gi(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = Gi(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = Gi(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = Gi(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function Wi(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function Gi(e, t) {
  let n = [],
    r = Ki(t).replace(Jv, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
      continue;
    }
    if (r === void 0) throw Error(`Path variable values cannot be undefined`);
    o[t] = r;
  }
  return { isMatch: !0, pathVariables: o };
}
function Ki(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
function qi() {
  if (`PerformanceServerTiming` in h) {
    let e = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
    if (!e || e.length === 0) return new URLSearchParams();
    let t = e.find((e) => e.name === `abtests`);
    return t ? new URLSearchParams(t.description) : new URLSearchParams();
  }
  return new URLSearchParams();
}
function Ji(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n;
  if (!e[i]) return;
  let { abTestingParentId: a, ...o } = r,
    s = e[i].elements || r.elements ? { ...e[i].elements, ...r.elements } : void 0;
  e[i] = { ...o, elements: s, abTestingVariantId: n, abTestId: t };
}
function Yi(e, t) {
  for (let [n, r] of t) Ji(e, n, r);
}
function Xi(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function Zi(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    { abTestingParentId: r, ...i } = e[t],
    a = e[n]?.elements || i.elements ? { ...e[n]?.elements, ...i.elements } : void 0;
  e[n] = { ...i, elements: a, abTestingVariantId: t };
}
function Qi(e, t) {
  if (h === void 0) return t;
  let n = t;
  if (t) {
    Zi(e, t);
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (Yi(e, qi()), Xi(e), n);
}
function $i(e) {
  (o(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    m(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function ea(e, ...t) {
  ob.has(e) || (ob.add(e), console.warn(e, ...t));
}
function ta(e, t, n) {
  ea(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function na(e) {
  return (
    typeof e == `object` &&
    !!e &&
    lb in e &&
    e[lb] instanceof Function &&
    ub in e &&
    e[ub] instanceof Function
  );
}
function ra(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = cb(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function ia(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function aa(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function oa(e) {
  return Math.round(e * 2) / 2;
}
function sa(e, t) {
  return { x: e, y: t };
}
function ca(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0)
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  return u;
}
function la(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function ua(e) {
  let t = da(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function da(e) {
  let t = /\d?\.?\d+/u.exec(e);
  return t ? Number(t[0]) : void 0;
}
function fa(e, t, n) {
  return (
    (pb.rgb_r = e / 255),
    (pb.rgb_g = t / 255),
    (pb.rgb_b = n / 255),
    pb.rgbToHsluv(),
    { h: pb.hsluv_h, s: pb.hsluv_s, l: pb.hsluv_l }
  );
}
function pa(e, t, n, r = 1) {
  return (
    (pb.hsluv_h = e),
    (pb.hsluv_s = t),
    (pb.hsluv_l = n),
    pb.hsluvToRgb(),
    { r: pb.rgb_r * 255, g: pb.rgb_g * 255, b: pb.rgb_b * 255, a: r }
  );
}
function ma(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function ha(e, t, n) {
  return {
    r: la(e) ? Sa(e, 255) * 255 : 0,
    g: la(t) ? Sa(t, 255) * 255 : 0,
    b: la(n) ? Sa(n, 255) * 255 : 0,
  };
}
function ga(e, t, n, r) {
  let i = [
    Ta(Math.round(e).toString(16)),
    Ta(Math.round(t).toString(16)),
    Ta(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function _a(e, t, n) {
  let r,
    i,
    a = Sa(e, 255),
    o = Sa(t, 255),
    s = Sa(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
        break;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function va(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function ya(e, t, n) {
  let r, i, a;
  if (((e = Sa(e, 360)), (t = Sa(t * 100, 100)), (n = Sa(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = va(s, o, e + 1 / 3)), (i = va(s, o, e)), (a = va(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function ba(e, t, n) {
  ((e = Sa(e, 255)), (t = Sa(t, 255)), (n = Sa(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
        break;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function xa(e, t, n) {
  ((e = Sa(e, 360) * 6), (t = Sa(t * 100, 100)), (n = Sa(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function Sa(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    Ca(e) && (e = `100%`);
    let t = wa(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function Ca(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function wa(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Ta(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function Ea(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = fb[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = mb.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = mb.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = mb.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: ua(r[2] ?? ``), l: ua(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = mb.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: ua(r[2] ?? ``),
              l: ua(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = mb.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: ua(r[2] ?? ``), v: ua(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = mb.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: ua(r[2] ?? ``),
                  v: ua(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = mb.hex8.exec(t))
                ? {
                    r: Da(r[1] ?? ``),
                    g: Da(r[2] ?? ``),
                    b: Da(r[3] ?? ``),
                    a: Oa(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = mb.hex6.exec(t))
                  ? {
                      r: Da(r[1] ?? ``),
                      g: Da(r[2] ?? ``),
                      b: Da(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = mb.hex4.exec(t))
                    ? {
                        r: Da(`${r[1]}${r[1]}`),
                        g: Da(`${r[2]}${r[2]}`),
                        b: Da(`${r[3]}${r[3]}`),
                        a: Oa(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = mb.hex3.exec(t))
                      ? {
                          r: Da(`${r[1]}${r[1]}`),
                          g: Da(`${r[2]}${r[2]}`),
                          b: Da(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function Da(e) {
  return parseInt(e, 16);
}
function Oa(e) {
  return Da(e) / 255;
}
function ka(e) {
  let t = hb.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function Aa(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function ja({ r: e, g: t, b: n, a: r }) {
  return { r: Aa(e), g: Aa(t), b: Aa(n), a: r };
}
function Ma(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function Na({ r: e, g: t, b: n, a: r }) {
  return { r: Ma(e), g: Ma(t), b: Ma(n), a: r };
}
function Pa({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function Fa(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function Ia({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = Fa(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function La(e) {
  return yb(vb(e));
}
function Ra(e) {
  return _b(gb(e));
}
function za(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = Ha({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = Ba(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? Ha(e)
              : Ua(e)),
    i
  );
}
function Ba(e) {
  let t = Ea(e);
  if (t) return t.format === `hsl` ? Ua(t) : t.format === `hsv` ? Va(t) : Ha(t);
}
function Va(e) {
  let t = xa(e.h, e.s, e.v);
  return { ..._a(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : Wa(e.a) };
}
function Ha(e) {
  let t = ha(e.r, e.g, e.b);
  return { ..._a(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : Wa(e.a) };
}
function Ua(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = la(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = la(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = da(e.s)),
    (r = la(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = da(e.l)),
    (i = ya(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function Wa(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function Ga() {
  return K.location.origin === `https://screenshot.framer.invalid`;
}
function Ka({ children: e }) {
  if (l(Nb).top) return y(A, { children: e });
  let n = t({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    r = t({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    i = t(new Set()).current,
    a = t({
      getLayoutId: d(({ id: e, name: t, duplicatedFrom: a }) => {
        if (!e) return null;
        let o = t ? `byName` : `byId`,
          s = n.current[o][e];
        if (s) return s;
        let c = t || e;
        if (!a && !i.has(c) && (!n.current.byLayoutId[c] || n.current.byLayoutId[c] === c))
          return (
            n.current.count[o][c] === void 0 &&
              ((n.current.count[o][c] = 0), (n.current.byLayoutId[c] = c), (r.current[o][e] = c)),
            i.add(c),
            c
          );
        let l;
        if (a?.length)
          for (let s = a.length - 1; s >= 0; s--) {
            let c = a[s];
            V(!!c, `duplicatedId must be defined`);
            let u = n.current[o][c],
              d = n.current.byLastId[c];
            if (d && !l) {
              let e = n.current.byLayoutId[d],
                r = !e || e === t;
              d && !i.has(d) && (!t || r) && (l = [d, c]);
            }
            let f = u ? n.current.byLayoutId[u] : void 0,
              p = !f || f === t;
            if (u && !i.has(u) && (!t || p))
              return ((r.current[o][e] = u), (r.current.byLastId[c] = u), i.add(u), u);
          }
        let u = n.current.byLastId[e];
        if (u && !i.has(u)) return (i.add(u), (r.current.byId[e] = u), u);
        if (l) {
          let [t, n] = l;
          return ((r.current[o][e] = t), (r.current.byLastId[n] = t), i.add(t), t);
        }
        let d = n.current.byPossibleId[e];
        if (d && !i.has(d)) return (i.add(d), (r.current.byId[e] = d), d);
        let f = a?.[0],
          p = t || f || e,
          { layoutId: m, value: h } = qa(p, (n.current.count[o][p] ?? -1) + 1, i);
        if (((n.current.count[o][p] = h), (r.current[o][e] = m), a?.length && !t)) {
          let e = a[a.length - 1];
          if ((e && (r.current.byLastId[e] = m), a.length > 1))
            for (let e = 0; e < a.length - 1; e++) {
              let t = a[e];
              t !== void 0 && (r.current.byPossibleId[t] || (r.current.byPossibleId[t] = m));
            }
        }
        return ((r.current.byLayoutId[m] = c), i.add(m), m);
      }, []),
      persistLayoutIdCache: d(() => {
        ((n.current = {
          byId: { ...n.current.byId, ...r.current.byId },
          byLastId: { ...n.current.byLastId, ...r.current.byLastId },
          byPossibleId: { ...n.current.byPossibleId, ...r.current.byPossibleId },
          byName: { ...n.current.byName, ...r.current.byName },
          byLastName: { ...n.current.byLastName, ...r.current.byLastName },
          byLayoutId: { ...n.current.byLayoutId, ...r.current.byLayoutId },
          count: { ...n.current.count, byName: {} },
        }),
          (r.current = {
            byId: {},
            byName: {},
            byLastId: {},
            byPossibleId: {},
            byLastName: {},
            byLayoutId: {},
          }),
          i.clear());
      }, []),
      top: !0,
      enabled: !0,
    }).current;
  return y(Nb.Provider, { value: a, children: e });
}
function qa(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i); ) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function Ja({ enabled: e = !0, ...t }) {
  let n = l(Nb),
    r = u(() => ({ ...n, enabled: e }), [e]);
  return y(Nb.Provider, { ...t, value: r });
}
function Ya(e) {
  let n = t(null);
  return (n.current === null && (n.current = e()), n.current);
}
function Xa(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${Za(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return D(`div`, {
    style: Fb,
    children: [
      y(`div`, { className: `text`, style: Lb, children: r }),
      i && y(`div`, { className: `text`, style: Rb, children: i }),
    ],
  });
}
function Za(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function U(e) {
  return Number.isFinite(e);
}
function Qa(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function $a(e) {
  return typeof e != `string` && typeof e != `number`;
}
function eo(e) {
  return e != null && typeof e != `boolean` && !Qa(e);
}
function to(e) {
  return (Math.PI / 180) * e;
}
function no(e) {
  return ft(e) ? !1 : e === 2 || e === 5;
}
function ro(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function io(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
        default:
          break;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return ao(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
        default:
          break;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function ao(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      H(e, `unknown constraint key`);
  }
}
function oo(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(io(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(io(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function so(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(io(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(io(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function co(e, t, n, r, i) {
  let a = so(U(e) ? e : Ub, n, r, i),
    o = oo(U(t) ? t : Wb, n, r, i);
  return (
    U(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (U(n.left) && U(n.right)
        ? (o = a / n.aspectRatio)
        : (U(n.top) && U(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function lo(e, t) {
  return !U(e) || !U(t) ? null : e + t;
}
function uo(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function fo(e) {
  return !e._constraints || uo(e) ? !1 : e._constraints.enabled;
}
function po(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    U(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    U(n) && U(r) ? { width: n, height: r } : null
  );
}
function mo(e) {
  let t = po(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return U(n) && U(r) ? { x: n, y: r, ...t } : null;
}
function ho(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!fo(e) || r) return mo(e);
  let i = go(e),
    a = _o(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return Hb.toRect(i, o, null, n, null);
}
function go(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = Vb.quickfix({
      left: U(t),
      right: U(n),
      top: U(r),
      bottom: U(i),
      widthType: ro(c),
      heightType: ro(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function _o(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function vo() {
  return r.useContext(Gb).parentSize;
}
function yo(e) {
  return typeof e == `object`;
}
function bo(e) {
  return yo(e) ? e.width : e;
}
function xo(e) {
  return yo(e) ? e.height : e;
}
function So(e, t) {
  return y(Kb, { parentSize: t, children: e });
}
function Co(e) {
  return ho(e, vo(), !0);
}
function wo({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function To(e) {
  let t = !1,
    n;
  return {
    get value() {
      return ((t ||= ((n = e()), !0)), n);
    },
  };
}
function Eo(e, t, n = Yb) {
  if (!(!e || n.has(e) || typeof document > `u`)) {
    if ((n.add(e), !t)) {
      if (!Xb) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) Xb = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = Xb;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function Do() {
  return Ga() ? J.preview : J.current();
}
function Oo(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? Z.variable(e) : e === `` ? `""` : e;
}
function ko(e) {
  return e !== mx && e !== hx;
}
function Ao(e) {
  for (let t in e) if (ko(t) && e?.[t] === !0) return !0;
  return !1;
}
function jo(e, t, n, i, a) {
  let o = r.useRef(null),
    s = r.useCallback(
      (e) => {
        t &&
          o.current !== !1 &&
          ((o.current = !1),
          e.currentTarget.setCustomValidity(` `),
          e.currentTarget.reportValidity(),
          t(e));
      },
      [t]
    ),
    c = r.useCallback(
      (r) => {
        if ((n?.(r), !t && !e)) return;
        let i = r.target.validity;
        o.current === !1 &&
          !Ao(i) &&
          (r.currentTarget.setCustomValidity(``),
          r.target.reportValidity(),
          (o.current = !0),
          e?.());
      },
      [t, e, n]
    ),
    l = r.useCallback(
      (e) => {
        if (!t) {
          i?.(e);
          return;
        }
        if (o.current === !1) return;
        let n = e.currentTarget.validity;
        if (Ao(n)) {
          s(e);
          return;
        }
        i?.(e);
      },
      [s, i, t]
    );
  return r.useMemo(() => ({ onInvalid: s, onChange: c, onBlur: l, onFocus: a }), [s, c, l, a]);
}
function Mo(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return No(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return Po(r);
    case `lower-roman`:
    case `upper-roman`:
      return Io(r);
    default:
      return No(r);
  }
}
function No(e) {
  return String(e).length;
}
function Po(e) {
  let t = 1;
  for (; Fo(t) < e; ) t++;
  return t;
}
function Fo(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function Io(e) {
  let t = 0;
  for (let n of Cx) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
function Lo(e, t) {
  return Z.variable(...e.flatMap((e) => [`${e}-rgb`, e]), t);
}
function Ro(e, t) {
  return `${e} > ${t}, ${e} > .ssr-variant > ${t}`;
}
function zo() {
  return J.current() === J.preview ? Hx.value : Vx.value;
}
function Bo(e) {
  return ex(e, zo, `framer-lib-combinedCSSRules`);
}
function Vo(e) {
  return B(e) || ct(e);
}
function Ho(e) {
  return !!e && Ux in e && e[Ux] === !0;
}
function Uo(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
        return R(e.defaultValue) ? e.defaultValue : void 0;
      case `boolean`:
        return lt(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return ft(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return z(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `border`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `font`:
      case `location`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
        return ut(e.defaultValue) ? e.defaultValue : void 0;
      case `multicollectionreference`:
        return ut(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = B(e.defaultValue) ? e.defaultValue : {};
        return (B(e.controls) && Wo(t, e.controls), t);
      }
      case `array`:
        return ut(e.defaultValue) ? e.defaultValue : void 0;
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function Wo(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) continue;
    let i = e[n];
    if (!ft(i) || Ho(r)) continue;
    let a = Uo(r);
    ft(a) || (e[n] = a);
  }
}
function Go(e) {
  if (B(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function Ko(e, t) {
  Vo(e) && Wo(Go(e), t);
}
function qo(e, t) {
  (Object.assign(e, { propertyControls: t }), Ko(e, t));
}
function Jo(e) {
  return e.propertyControls;
}
function Yo() {
  let e = J.current();
  return e === J.canvas || e === J.export;
}
function Xo() {
  let [e] = c(() => Yo());
  return e;
}
function Zo(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function Qo(e, t) {
  if (e === void 0 || t === void 0) return;
  let n = e,
    r = t,
    i = 0;
  t > e && ((n = t), (r = e), (i = 1));
  let a = n / r,
    o = [];
  for (let e of eS) {
    if (n <= e) return o;
    o.push({ maxSideSize: e, width: i === 0 ? e : Math.trunc(e / a) });
  }
  return o;
}
function $o(e, t) {
  try {
    let n = new URL(e);
    return (
      t ? n.searchParams.set(`scale-down-to`, `${t}`) : n.searchParams.delete(`scale-down-to`),
      n.toString()
    );
  } catch {
    return e;
  }
}
function es(e, t, n) {
  if (!n || n.length === 0 || !t.pixelWidth) return;
  let r = [];
  for (let t of n) {
    if (t.width < tS) continue;
    let n = $o(e, t.maxSideSize);
    r.push(`${n} ${t.width}w`);
  }
  return (r.push(`${$o(e, null)} ${t.pixelWidth}w`), r.join(`, `) || void 0);
}
function ts(e, t, n) {
  if (!t.pixelWidth || !t.pixelHeight || !n?.width || !n?.height) return;
  let r = [],
    i = Math.max(t.pixelWidth, t.pixelHeight),
    a = Math.max(n.width / t.pixelWidth, n.height / t.pixelHeight);
  for (let t of $x) {
    let n = $o(e, Math.round(i * t * a));
    r.push({ src: n, scale: t });
  }
  return r;
}
function ns(e, t, n) {
  if (![`auto`, `lossless`].includes(t.preferredSize ?? ``)) return { src: n, srcSet: void 0 };
  if (e) {
    let r = ts(n, t, e);
    if (!r?.length) return { src: n, srcSet: void 0 };
    let [i, ...a] = r;
    return { src: i?.src, srcSet: a.map(({ src: e, scale: t }) => `${e} ${t}x`).join(`, `) };
  } else return { src: n, srcSet: es(n, t, Qo(t.pixelWidth, t.pixelHeight)) };
}
function rs() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: yt(Zx.imagePlaceholderSvg),
  };
}
function is(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function as(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function os(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...Qx,
    objectPosition: as(e.positionX, e.positionY),
    objectFit: is(e.fit),
  };
}
function ss(e) {
  let t = r.useRef(e ? `auto` : `async`),
    n = d((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    i = d(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    a = d(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: i, onImageMount: a };
}
function cs({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = Zx.useImageSource(e, t, n),
    s = os(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = ss(a),
    { srcSet: d, src: f } =
      `srcSet` in e ? { src: o, srcSet: e.srcSet } : ns(e.nodeFixedSize, e, o);
  return y(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: d ? e.sizes : void 0,
    srcSet: d,
    src: f,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function ls({ image: e, containerSize: t, nodeId: n }) {
  let i = r.useRef(null),
    a = Zx.useImageElement(e, t, n),
    o = os(e);
  return (
    r.useLayoutEffect(() => {
      let e = i.current;
      if (e !== null)
        return (
          e.appendChild(a),
          () => {
            e.removeChild(a);
          }
        );
    }, [a]),
    Object.assign(a.style, o),
    y(`div`, { ref: i, style: { display: `contents`, ...Qx } })
  );
}
function us({ nodeId: e, image: t, containerSize: n }) {
  let i = r.useRef(null),
    a = Zx.useImageSource(t, n, e);
  return (
    r.useLayoutEffect(() => {
      let n = i.current;
      if (n === null) return;
      let r = os(t);
      Zx.renderOptimizedCanvasImage(n, a, r, e);
    }, [e, t, a]),
    y(`div`, { ref: i, style: { display: `contents`, ...Qx } })
  );
}
function ds({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (R(t.src))
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = z(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = oa(e * (t.pixelWidth / 2)),
        s = Zx.useImageSource(t, n);
      ((r = {
        ...nS,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: as(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        J.current() === J.canvas
          ? Zx.canRenderOptimizedCanvasImage(Zx.useImageSource(t))
            ? y(us, { image: t, ...n })
            : y(ls, { image: t, ...n })
          : y(cs, { image: t, avoidAsyncDecoding: J.current() === J.export, ...n });
  let o = a ? nS : (r ?? { ...nS, ...rs() });
  return i
    ? y(P.div, { layoutId: e, style: o, "data-framer-background-image-wrapper": !0, children: a })
    : y(`div`, { style: o, "data-framer-background-image-wrapper": !0, children: a });
}
function fs(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  if (
    (typeof r == `number`
      ? (o = s = c = l = r)
      : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    !(o === 0 && s === 0 && c === 0 && l === 0))
  ) {
    if (n && o === s && o === c && o === l) {
      t.border = `${o}px ${i} ${a}`;
      return;
    }
    ((t.borderStyle = e.borderStyle),
      (t.borderColor = e.borderColor),
      (t.borderTopWidth = `${o}px`),
      (t.borderBottomWidth = `${s}px`),
      (t.borderLeftWidth = `${c}px`),
      (t.borderRightWidth = `${l}px`));
  }
}
function ps(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...Qx,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), y(P.div, { style: n }))
    : (fs(e, n, !1), y(P.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function ms(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function hs(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !iS.isImageObject(t)) return;
  let r = null;
  if (((r = R(n) ? { alt: ``, src: n } : cb.get(t, null)), iS.isImageObject(r))) return ms(r, e);
}
function gs(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function _s(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? P[e] : P.div;
}
function vs(e, t) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0));
}
function ys(e) {
  let t = {};
  return (!e || !aS || J.current() !== J.canvas || vs(t, e), t);
}
function bs(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function xs(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let n = e._forwardedOverrides;
  return (
    n &&
      (t = r.Children.map(t, (e) =>
        r.isValidElement(e) ? r.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function Ss(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function Cs(e, { specificLayoutId: t, postfix: n } = {}) {
  let { name: r, layoutIdKey: i, duplicatedFrom: a, __fromCodeComponentNode: o = !1, drag: s } = e,
    { getLayoutId: c, enabled: d } = l(Nb);
  return u(() => {
    if (!d) return e.layoutId;
    let l = t || e.layoutId;
    if (!l && (s || !i || o)) return;
    let u = l || c({ id: i, name: r, duplicatedFrom: a });
    if (u) return n ? `${u}-${n}` : u;
  }, [d]);
}
function ws() {
  let [e, t] = r.useState(0);
  return r.useCallback(() => t((e) => e + 1), []);
}
function Ts(e) {
  let t = ws();
  o(() => {
    let n = e?.current;
    if (n)
      return (
        lS?.observeElementWithCallback(e.current, t),
        () => {
          lS?.unobserve(n);
        }
      );
  }, [e, t]);
}
function Es(e) {
  return [
    ...(e.firstElementChild && e.firstElementChild.hasAttribute(uS)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(Ds)
    .map(Os);
}
function Ds(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Os(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(Ds);
  return t ? Os(t) : e;
}
function ks(e, t, n = () => [], r = {}) {
  let { id: i, visible: a, _needsMeasure: o } = e,
    { skipHook: s = !1 } = r,
    c = l(sS),
    u = J.current() === J.canvas;
  oS(() => {
    !u ||
      c ||
      s ||
      (t.current && i && a && o && Zx.queueMeasureRequest(bs(i), t.current, n(t.current)));
  });
}
function As(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && Zx.queueMeasureRequest(bs(t.id), t, Es(t));
}
function js(e) {
  e.willChange = `transform`;
  let t = J.current() === J.canvas;
  pS && t && (e.translateZ = dS);
}
function Ms(e) {
  ((e.willChange = `transform`), Ns(e, !0));
}
function Ns(e, t) {
  let n = J.current() === J.canvas;
  if (!pS || !n) return;
  let r = (R(e.transform) && e.transform) || ``;
  t ? r.includes(fS) || (e.transform = r + fS) : (e.transform = r.replace(fS, ``));
}
function Ps(e, t, n, r = !0) {
  if (!e) return;
  let i = Wx(e.style),
    a = n || i[t],
    o = () => {
      Fs(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Fs(e) {
  return R(e) || z(e) || pt(e);
}
function Is(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Ls(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Is(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function Rs(e, t) {
  let n = [e, t];
  return _S.test(e) ? e : Ls(1e3, vS, n, () => gS.multiplyAlpha(e, t));
}
function zs(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: Rs(e.value, t) }))
  );
}
function Bs(e, t) {
  let n = 0;
  return (
    zs(e, t).forEach((e) => {
      n ^= hS(e.value) ^ e.position;
    }),
    n
  );
}
function Vs(e) {
  return e && yS.every((t) => t in e);
}
function Hs(e) {
  return e && bS.every((t) => t in e);
}
function Us({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || Sb(t)
      ? (n.backgroundColor = t)
      : q.isColorObject(e) && (n.backgroundColor = e.initialValue || q.toRgbString(e))
    : e &&
      ((e = cb.get(e, null)),
      typeof e == `string` || Sb(e)
        ? (n.background = e)
        : SS.isLinearGradient(e)
          ? (n.background = SS.toCSS(e))
          : wS.isRadialGradient(e)
            ? (n.background = wS.toCSS(e))
            : q.isColorObject(e) && (n.backgroundColor = e.initialValue || q.toRgbString(e)));
}
function W(e, t, n, r) {
  if ((r === void 0 && (r = t), e[t] !== void 0)) {
    n[r] = e[t];
    return;
  }
}
function Ws(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Gs(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Ks(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    at(n)
      ? (t.cornerShape = he(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    W(e, `size`, t),
    W(e, `width`, t),
    W(e, `height`, t),
    W(e, `minWidth`, t),
    W(e, `minHeight`, t),
    W(e, `top`, t),
    W(e, `right`, t),
    W(e, `bottom`, t),
    W(e, `left`, t),
    W(e, `position`, t),
    W(e, `overflow`, t),
    W(e, `opacity`, t),
    (!e._border || !e._border.borderWidth) && W(e, `border`, t),
    W(e, `borderRadius`, t),
    W(e, `radius`, t, `borderRadius`),
    W(e, `color`, t),
    W(e, `shadow`, t, `boxShadow`),
    W(e, `x`, t),
    W(e, `y`, t),
    W(e, `z`, t),
    W(e, `rotate`, t),
    W(e, `rotateX`, t),
    W(e, `rotateY`, t),
    W(e, `rotateZ`, t),
    W(e, `scale`, t),
    W(e, `scaleX`, t),
    W(e, `scaleY`, t),
    W(e, `skew`, t),
    W(e, `skewX`, t),
    W(e, `skewY`, t),
    W(e, `originX`, t),
    W(e, `originY`, t),
    W(e, `originZ`, t),
    Us(e, t),
    t
  );
}
function qs(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof Wx(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function Js(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (ES.has(t)) return `pointer`;
}
function Ys(e) {
  return Xs(e) ? !0 : e.style ? !!Xs(e.style) : !1;
}
function Xs(e) {
  return DS in e && (e[DS] === `scroll` || e[DS] === `auto`);
}
function Zs(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = ge(e.minWidth),
    h = ge(e.minHeight),
    g = ge(e.maxWidth),
    _ = ge(e.maxHeight);
  return {
    top: ge(n),
    left: ge(t),
    bottom: ge(r),
    right: ge(i),
    width: ge(a),
    height: ge(o),
    size: ge(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function Qs(e) {
  let t = l(sS),
    { style: n, _initialStyle: i, __fromCanvasComponent: a, size: o } = e,
    s = Zs(e),
    c = Co(s),
    u = {
      display: `block`,
      flex: n?.flex ?? `0 0 auto`,
      userSelect: J.current() === J.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (u.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let d = !qs(e) && !e.__fromCanvasComponent && !Ys(e),
    f = !e.style || !(`pointerEvents` in e.style);
  d && f && (u.pointerEvents = `none`);
  let p = r.Children.count(e.children) > 0 &&
      r.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    m = Ks(e);
  (o === void 0 && !a && (Ws(m) || (u.width = OS.width), Gs(m) || (u.height = OS.height)),
    s.minWidth !== void 0 && (u.minWidth = s.minWidth),
    s.minHeight !== void 0 && (u.minHeight = s.minHeight));
  let h = {};
  (fo(s) &&
    c &&
    !wo(e) &&
    (h = { left: c.x, top: c.y, width: c.width, height: c.height, right: void 0, bottom: void 0 }),
    Object.assign(u, p, i, m, h, n),
    Object.assign(u, {
      overflowX: u.overflowX ?? u.overflow,
      overflowY: u.overflowY ?? u.overflow,
      overflow: void 0,
    }),
    mS.applyWillChange(e, u, !0));
  let g = u;
  u.transform || (g = { x: 0, y: 0, ...u });
  let _ = Yo();
  return (
    e.positionSticky
      ? (!_ || Zx.isOnPageCanvas || t) &&
        ((g.position = `sticky`),
        (g.willChange = `transform`),
        (g.top = e.positionStickyTop),
        (g.right = e.positionStickyRight),
        (g.bottom = e.positionStickyBottom),
        (g.left = e.positionStickyLeft))
      : _ &&
        (e.positionFixed
          ? (g.position = Zx.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (g.position = `absolute`)),
    `rotate` in g && g.rotate === void 0 && delete g.rotate,
    [g, c]
  );
}
function $s(e) {
  let t = {};
  for (let n in e)
    (ye(n) || Kx(n)) && !kS.has(n)
      ? (t[n] = Wx(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof Wx(e)[n] != `boolean` && !e.transition && (t.transition = Wx(e)[n]));
  return t;
}
function ec(e) {
  return `data-framer-name` in e;
}
function tc(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function nc(e) {
  return y(P.div, { layoutId: MS, style: FS, children: e.children });
}
function rc(e, t) {
  ct(e) ? e(t) : ic(e) && (e.current = t);
}
function ic(e) {
  return B(e) && `current` in e;
}
function ac() {
  let e = Ya(() => new Set()),
    t = Ya(() => new Map());
  return Ya(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      if (i !== n.current) {
        if (
          ((n.current = i),
          r && r(i),
          t.forEach((e, t) => {
            e ? e() : t(null);
          }),
          i === null)
        ) {
          (t.clear(), e.clear());
          return;
        }
        e.forEach((e) => {
          let n = e(i);
          t.set(e, n);
        });
      }
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function oc(e) {
  let n = t(null),
    r = ac();
  return Ya(() => (ic(e) ? r(e) : ct(e) ? r(n, e) : r(n)));
}
function sc(e, n, r) {
  let i = t(),
    a = t();
  (ci(
    () => {
      a.current !== void 0 && (a.current = !0);
    },
    r ?? [{}]
  ),
    e &&
      a.current !== !1 &&
      ((a.current = !1), e.unobserve(i.current), e.observe(n), (i.current = n)));
}
function cc(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (!s || s.root !== r?.current) &&
      ((s = new IS({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function lc(e, t, n) {
  let r = Ya(() => `${n.rootMargin}`),
    i = l(LS),
    { enabled: a, root: o, rootMargin: s, threshold: c } = n;
  sc(
    e,
    (e) => {
      if (a && e !== null) return cc(i, r, e, o, t, s, c);
    },
    [a, t, o, s, c]
  );
}
function uc(e, t, n) {
  let i = r.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: a, animateOnce: o, threshold: s, rootMargin: c = `0px 0px 0px 0px` } = n;
  RS(
    e,
    r.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: r } = i.current,
          a = fc(e, s?.y ?? 0);
        if (a && !n) {
          if (o && r) return;
          ((i.current.hasAnimatedOnce = !0), (i.current.isInView = !0), t(!0));
          return;
        }
        if (!a && n) {
          if (((i.current.isInView = !1), o)) return;
          t(!1);
          return;
        }
      },
      [o, s?.y, t]
    ),
    { threshold: zS, rootMargin: c, enabled: a ?? !0 }
  );
}
function dc(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, K.innerHeight);
}
function fc({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && dc(t, e) >= r;
}
function pc() {
  return new Map();
}
function mc() {
  return Ya(pc);
}
function hc(e, t = []) {
  let { register: n, deregister: r } = l(WS);
  o(() => {
    if (e) return (n(e), () => r(e));
  }, [n, r, ...t]);
}
function gc(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function _c(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (U(t.originX) && (r.originX = t.originX),
      U(t.originY) && (r.originY = t.originY),
      U(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (U(n.originX) && (r.originX = n.originX),
      U(n.originY) && (r.originY = n.originY),
      U(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function vc(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function yc(e) {
  switch (e && e.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return XS.PushLeft;
    case `left`:
      return XS.PushRight;
    case `bottom`:
      return XS.PushUp;
    case `top`:
      return XS.PushDown;
  }
}
function bc(e) {
  switch (e && e.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return XS.OverlayLeft;
    case `left`:
      return XS.OverlayRight;
    case `bottom`:
      return XS.OverlayUp;
    case `top`:
      return XS.OverlayDown;
  }
}
function xc(e) {
  switch (e && e.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return XS.FlipLeft;
    case `left`:
      return XS.FlipRight;
    case `bottom`:
      return XS.FlipUp;
    case `top`:
      return XS.FlipDown;
  }
}
function Sc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return wc(e, t.transition, t.component);
    case `removeOverlay`:
      return Tc(e);
    case `add`:
      return Ec(e, t.key, t.transition, t.component);
    case `remove`:
      return kc(e);
    case `update`:
      return Cc(e, t.key, t.component);
    case `back`:
      return Dc(e);
    case `forward`:
      return Oc(e);
    default:
      return;
  }
}
function Cc(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function wc(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function Tc(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function Ec(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i && i.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? Pc(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Mc(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = Ac(e, t, c),
    p = Nc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function Dc(e) {
  let t = { ...e.containers },
    n = kc(e);
  if (n) return ((n.containers = t), n);
}
function Oc(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = Ec(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function kc(e) {
  let t = [...e.history.slice(0, e.current + 1)];
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (V(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = jc(e, r, n),
    u = Nc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function Ac(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function jc(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Mc(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Nc(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Fc(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function Pc(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).findIndex((t) => t.key === e) > -1 ||
        !(r.slice(0, t - 1).findIndex((t) => t.key === e) > -1);
}
function Fc(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (!(e !== n && e !== r)) {
    if (e === n && n > r) {
      let t = i[e];
      return Ic(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Ic(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Ic(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Ic(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Ic(e, t, n) {
  let r = {},
    i = {};
  return (
    QS.forEach((e) => {
      ((r[e] = qS[e]), (i[e] = { ...n, from: qS[e] }));
    }),
    t &&
      Object.keys(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${Wx(qS)[a]}%` : Wx(qS)[a];
        ((Wx(r)[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function Lc(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function Rc({ currentOverlayItem: e }) {
  return e && e.transition.exit;
}
function zc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e && e.transition.animation
    ? e.transition.animation
    : t && t.transition.animation
      ? t.transition.animation
      : nC;
}
function Bc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t && t.transition.backfaceVisible;
}
function Vc(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function Hc(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return t && t.transition ? t.transition.backfaceVisible : !0;
  } else if (e < n) {
    let t = r[e + 1];
    return t && t.transition ? t.transition.backfaceVisible : !0;
  } else {
    let t = r[e];
    return t && t.transition ? t.transition.backfaceVisible : !0;
  }
}
function Uc(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function Wc(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function Gc(e, t) {
  let { current: n, history: r } = t;
  if (e !== n)
    if (e < n) {
      let t = r[e + 1];
      if (t && t.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t && t.transition) return t.transition.enter;
    }
}
function Kc(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t && t.transition.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t && t.transition.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return nC;
}
function qc(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function Jc(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function Yc(e) {
  return r.Children.map(e.component, (t) => {
    if (!eo(t) || !$a(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      i = e?.transition?.position,
      a = !i || (i.left !== void 0 && i.right !== void 0),
      o = !i || (i.top !== void 0 && i.bottom !== void 0),
      s = `style` in t.props ? B(t.props.style) : !0;
    return (
      a && (`width` in t.props && (n.width = `100%`), s && (n.style.width = `100%`)),
      o && (`height` in t.props && (n.height = `100%`), s && (n.style.height = `100%`)),
      r.cloneElement(t, n)
    );
  });
}
function Xc(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function Zc(e, t) {
  let n = de(),
    r = st();
  return y(tC, {
    ref: (e) => {
      if (t) {
        if (typeof t == `function`) {
          t(e);
          return;
        }
        t.current = e;
      }
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
function Qc(e) {
  return lC in e;
}
function $c(e, t) {
  if (!Qc(e)) return;
  let n = cb.getNumber(e.opacity);
  n !== 1 && (t.opacity = n);
}
function el(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function tl(e, t) {
  if (!e.shadows || e.shadows.length === 0) return;
  let n = e.shadows.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
  n && (t.textShadow = n);
}
function nl(e, t) {
  let n = [];
  (U(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    U(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    U(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    U(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    U(e.invert) && n.push(`invert(${e.invert / 100})`),
    U(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    U(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    U(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...el(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function rl(e, t) {
  U(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function il(e, t) {
  (rl(e, t), nl(e, t));
}
function al(e, t) {
  let n,
    r = (...r) => {
      (K.clearTimeout(n), (n = K.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      K.clearTimeout(n);
    }),
    r
  );
}
function ol(...e) {
  return e.filter(Boolean).join(` `);
}
function sl(e, t) {
  let n = {},
    r = {};
  for (let i in e) {
    let a = cl(i);
    if (a && t.has(a)) {
      n[a] = e[i];
      continue;
    }
    r[i] = e[i];
  }
  return [n, r];
}
function cl(e) {
  if (e.startsWith(mC)) return e.substr(hC);
}
function ll(e, t, n) {
  let r = i.map(e, (e) => (x(e) ? T(e, t) : e));
  return n ? r : y(A, { children: r });
}
function ul(e) {
  let t = Ya(() => dl(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function dl(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = fl(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = fl(t)));
    },
    r = !1;
  function a(a, o) {
    if (r)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (r = !0),
      i.count(a) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      i.map(a, (e) => {
        if (x(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = ct(o) ? o(e.props) : o;
          return T(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let o = function (e, t) {
    return y(A, { children: a(e, t) });
  };
  return (
    (o.cloneAsArray = a),
    {
      useSetup: (e) => {
        ((r = !1), n(e, t.childRef));
      },
      cloneAsElement: o,
    }
  );
}
function fl(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (rc(n, e), rc(t, e));
  };
}
function pl(e, t, n, i, a, o, s, c) {
  let l = r.Children.toArray(t),
    u = l[0];
  if (l.length !== 1 || !r.isValidElement(u))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      s(t, n)
    );
  let d = [],
    f = [];
  for (let [t] of Object.entries(i)) {
    if (t === a) continue;
    let n = e[t];
    if (!n || !_l(u.props, n)) {
      f.push(t);
      continue;
    }
    let r = gl([t], o);
    r.length && d.push({ variants: r, propOverrides: n });
  }
  if (d.length === 0) return s(u, n);
  let p = gl([a, ...f], o);
  p.length && d.unshift({ variants: p });
  let m = [];
  for (let { variants: e, propOverrides: t } of d) {
    if (c && !e.includes(c)) continue;
    let r = c ? `active-branch` : e.join(`+`),
      l = y(
        _C.Provider,
        {
          value: { primaryVariantId: a, variants: new Set(e) },
          children: s(u, t ? { ...n, ...t } : n),
        },
        r
      ),
      f = hl(e, o, i);
    (f.length
      ? (V(d.length > 1, `Must branch out when there are hiddenClassNames`),
        (l = y(
          `div`,
          { className: `${vC} ${f.join(` `)}`, suppressHydrationWarning: !0, children: l },
          r
        )))
      : V(d.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      m.push(l));
  }
  return (
    V(!c || m.length === 1, `Must render exactly one branch when activeVariantId is given`),
    c ? m : [...m, y(`div`, { className: yC }, `property-overrides-separator`)]
  );
}
function ml(e) {
  return e.split(`-`)[2];
}
function hl(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${ml(a)}`);
  }
  return r;
}
function gl(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function _l(e, t) {
  for (let n of Object.keys(t)) if (!zt(e[n], t[n], !0)) return !0;
  return !1;
}
function vl(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function yl(e) {
  return r.forwardRef(({ optimized: t, ...n }, i) => {
    let a = r.useContext(gC),
      o = r.useContext(_C)?.variants,
      s = n[OC];
    s && !Zn() && EC.setAll(s, o, t ? n : null, a);
    let c = AC(n);
    return y(e, { ref: i, ...n, ...c });
  });
}
function bl(e) {
  return R(e) || Array.isArray(e);
}
function xl(e) {
  return e in NC;
}
function Sl(e, t) {
  let n = Ya(() => ({ values: MC(t ? e : void 0) }));
  return (
    r.useEffect(() => {
      if (!t)
        for (let e of jC) {
          let t = NC[e];
          ft(t) || n.values[e].set(t);
        }
    }, [t]),
    n
  );
}
function Cl(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: n,
    loopTransition: r,
    loopRepeatType: i,
    loop: a,
    loopPauseOffscreen: s,
  },
  l
) {
  let f = Ye(),
    p = Ya(MC),
    m = t(!1),
    h = LC(),
    g = t(null),
    _ = d(async () => {
      if (!a) return;
      let e = r || void 0,
        t = m.current && i === `mirror`,
        n = t ? NC : a,
        o = t ? a : NC;
      return (
        (m.current = !m.current),
        (g.current = Promise.all(
          jC.map((t) => {
            if (!(f && t !== `opacity`))
              return (
                p[t].jump(o[t] ?? NC[t]),
                new Promise((r) => {
                  let i = { ...e, onComplete: () => r() },
                    a = n[t] ?? o[t];
                  typeof a == `number` && Pe(p[t], a, i);
                })
              );
          })
        )),
        g.current
      );
    }, [a, i, r, f]),
    [v, y] = c(!1),
    b = t(!1),
    x = d(async () => {
      !e || !b.current || (await _(), await h(n ?? 0), x());
    }, [_, h, e, n]),
    S = d(() => {
      b.current || ((b.current = !0), M(() => y(!0)), x());
    }, [x]),
    C = d((e = !0) => {
      (jC.forEach((e) => {
        p[e].stop();
      }),
        jC.forEach((e) => {
          p[e].set(NC[e]);
        }),
        (m.current = !1),
        e && ((b.current = !1), M(() => y(!1))));
    }, []),
    w = e && a,
    T = d(() => {
      document.hidden ? C(!1) : b.current && ((b.current = !1), S());
    }, [S, C]);
  (o(() => {
    if (w)
      return (
        document.addEventListener(`visibilitychange`, T),
        () => {
          document.removeEventListener(`visibilitychange`, T);
        }
      );
  }, [w, T]),
    o(() => {
      (w && s) || (w ? S() : C());
    }, [S, C, s, w]),
    o(() => () => C(), [C]));
  let E = t(!1),
    D = d(async () => {
      g.current && (await g.current, !E.current && C());
    }, [C]);
  RS(
    l,
    d(
      (e) => {
        e.isIntersecting ? ((E.current = !0), S()) : ((E.current = !1), D());
      },
      [S, D]
    ),
    { enabled: w && s }
  );
  let O = v || !s;
  return u(() => ({ values: p, style: w && O ? PC : FC }), [w, O]);
}
function wl(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function Tl(e, t, n) {
  let { speed: i = 100, offset: a = 0, adjustPosition: o = !1, parallaxTransformEnabled: s } = e,
    c = r.useRef(null),
    u = Ye(),
    d = r.useCallback(
      (e) => (c.current === null || i === 100 ? 0 : wl(e, c.current, i, a, o)),
      [i, a, o]
    ),
    { scrollY: f } = Te(),
    p = Ee(f, d),
    m = le(o && c.current === null ? `hidden` : n),
    h = le(0),
    g = l(LS);
  return (
    sc(
      t,
      (e) => {
        if (e === null || !s) return;
        let t = cc(g, `undefined`, e, null, (e) => {
          ((c.current = e.boundingClientRect.top),
            Fe.update(() => {
              (p.set(d(f.get())), o && m.set(n ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [o, s]
    ),
    Kt(() => {
      s && p.set(0);
    }),
    { values: { y: u || !s ? h : p }, style: s ? { ...PC, visibility: m } : FC }
  );
}
function El(e) {
  return typeof e == `object` && !!e;
}
function Dl(e) {
  if (El(e)) return e?.transition;
}
function Ol(e, t, n, r, i, a) {
  let o = Dl(e);
  return Promise.all(
    jC.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = El(e) ? (e?.[s] ?? NC[s]) : NC[s];
          if ((at(u) && (u = u.get()), !z(u))) return c();
          let d = _e.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (R(i) && !l?.hasAnimated && K.MotionHandoffAnimation) {
            let e = K.MotionHandoffAnimation(i, s, Fe);
            e && (f = e);
          }
          a ? l.set(u) : Pe(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function kl(
  { initial: e, animate: n, exit: r, presenceInitial: i, presenceAnimate: a, presenceExit: o },
  s,
  c,
  l,
  d
) {
  let f = i ?? e,
    p = a ?? n,
    m = o ?? r,
    [h, g] = ce(),
    _ = t({ lastPresence: !1, lastAnimate: p, hasMounted: !1, running: !1 }),
    v = Ya(() => {
      let e = f ?? l;
      if (!B(e)) return { values: MC() };
      let t = {};
      for (let n in e) {
        let r = B(e) ? e[n] : void 0;
        z(r) && (t[n] = r);
      }
      return { values: MC(t) };
    });
  sc(
    s,
    (e) => {
      let { hasMounted: t } = _.current;
      if (t && p) return;
      let n = _e.get(e);
      if (n) {
        Object.assign(_.current, { hasMounted: !0 });
        for (let e in v.values) {
          if (!xl(e)) continue;
          let t = l?.[e];
          n.setBaseTarget(e, z(t) ? t : NC[e]);
        }
      }
    },
    [p]
  );
  let y = Ye();
  sc(s, (e) => {
    if (!c) {
      g?.();
      return;
    }
    if (e === null) return;
    if (h !== _.current.lastPresence) {
      (Object.assign(_.current, { lastPresence: h }),
        h
          ? f &&
            p &&
            (Object.assign(_.current, { running: !0 }),
            Ol(p, v, y, s, d).then(() => Object.assign(_.current, { running: !1 })))
          : m
            ? (Object.assign(_.current, { running: !0 }),
              Ol(m, v, y, s, d)
                .then(() => Object.assign(_.current, { running: !1 }))
                .then(() => g()))
            : g());
      return;
    }
    let { lastAnimate: t, running: n } = _.current;
    zt(p, t) ||
      !p ||
      (Object.assign(_.current, { lastAnimate: p }),
      Ol(p, v, y, s, d, !n).then(() => Object.assign(_.current, { running: !1 })));
  });
  let b = c && p;
  return u(() => ({ values: v.values, style: b ? PC : FC }), [b]);
}
function Al(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement; ) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function jl(e, t = 0, n) {
  let r = [],
    i = [];
  for (let a = e.length; a >= 0; a--) {
    let { ref: o, offset: s } = e[a] ?? {};
    if (!o || !o.current) continue;
    let c = Al(o.current, document.documentElement) - BC - (s ?? 0) - t,
      l = o.current?.clientHeight ?? 0,
      u = r[r.length - 1],
      d = Math.max(c + l, 0);
    (r.push(c),
      i.unshift(Math.max(c, 0), u === void 0 ? d : Math.min(d, Math.max(u - 1, 0))),
      n?.(a));
  }
  return i;
}
function Ml(e, t = 0) {
  return e < t ? `up` : `down`;
}
function Nl(e, t, n = {}) {
  let { direction: i, target: a } = e ?? {},
    { repeat: o = !0, enabled: s = !0 } = n,
    c = Gt();
  r.useEffect(() => {
    if (!i || !s) return;
    let e,
      n = 0,
      r,
      c;
    return Be((s, { y: l }) => {
      if ((!o && c === a) || l.current > l.scrollLength || l.current < 0) return;
      let u = Ml(l.current, e);
      e = l.current;
      let d = u !== r;
      if (((r = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < VC) return;
        let e = u === i ? a : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [c, i, o, a, s, t]);
}
function Pl(e, t, n) {
  let r = jl(e, t),
    i = [...UC],
    a = r[0];
  if (!z(a)) return WC;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!z(e)) return WC;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function Fl(e) {
  return {
    x: e?.x ?? NC.x,
    y: e?.y ?? NC.y,
    scale: e?.scale ?? NC.scale,
    opacity: e?.opacity ?? NC.opacity,
    transformPerspective: e?.transformPerspective ?? NC.transformPerspective,
    rotate: e?.rotate ?? NC.rotate,
    rotateX: e?.rotateX ?? NC.rotateX,
    rotateY: e?.rotateY ?? NC.rotateY,
    skewX: e?.skewX ?? NC.skewX,
    skewY: e?.skewY ?? NC.skewY,
    transition: e?.transition ?? void 0,
  };
}
function Il({ opacity: e, targetOpacity: t, perspective: n, enter: i, exit: a, animate: o, ...s }) {
  return r.useMemo(
    () => ({
      initial: i ?? Fl({ ...s, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: o ?? Fl({ opacity: t }),
      exit: a ?? Fl(),
    }),
    [o, s, i, a, e, t, n]
  );
}
function Ll(e, t) {
  let n = Ye(),
    i = Il(e),
    a = e.styleAppearEffectEnabled,
    o = Sl(a ? i.initial : i.animate, a),
    s = r.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    c = Gt(),
    l = r.useRef(),
    d = r.useCallback(async ({ transition: r, ...a }, s) => {
      let c = r ?? i.animate.transition ?? e.transition;
      await l.current;
      let u = _e.get(t.current);
      l.current = Promise.all(
        jC.map((e) => {
          s && o.values[e].set(i.initial[e] ?? NC[e]);
          let t = a[e] ?? NC[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (z(t) && o.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...c, onComplete: () => r() };
                typeof t == `number` && Pe(o.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    f = e.animateOnce && s.current.lastAppearState === !0;
  uc(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = s.current;
      if (t) {
        s.current.scheduledAppearState = e;
        return;
      }
      ((s.current.scheduledAppearState = void 0),
        (s.current.lastAppearState = e),
        n !== e && d(e ? i.animate : i.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !f,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let p = e.targets && a && !e.scrollDirection;
  return (
    r.useEffect(() => {
      if (!p) return;
      let t = { initial: !0 },
        n = `initial`;
      return Be((r, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = Pl(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let l = me(a.current, s, c);
        if ((e.animateOnce && t[l]) || ((t[l] = !0), n === l)) return;
        n = l;
        let u = Wx(i)[l];
        u && d(u);
      });
    }, [c, p]),
    Nl(e.scrollDirection, (e) => void d(e ?? i.animate), { enabled: a, repeat: !e.animateOnce }),
    Kt(() => {
      if (a && !(!e.targets && !e.scrollDirection))
        for (let e of jC) o.values[e].set(i.initial?.[e] ?? NC[e]);
    }),
    u(() => ({ values: o.values, style: a ? PC : FC }), [a])
  );
}
function Rl(e, t) {
  let n = r.useRef({});
  r.useEffect(() => {
    if (t !== void 0)
      for (let r of J_(e)) {
        let i = function () {
            let e = n.current[r];
            (e && e.stop(),
              (n.current[r] = Je({
                keyframes: [a.get(), s],
                velocity: a.getVelocity(),
                ...t,
                restDelta: 0.001,
                onUpdate: o,
              })));
          },
          a = e[r],
          o,
          s;
        a.attach((e, t) => ((s = e), (o = t), Fe.postRender(i), a.get()));
      }
  }, [JSON.stringify(t)]);
}
function zl(e, t) {
  let n = qC();
  return {
    inputRange: jl(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of jC) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function Bl(e) {
  let t = qC();
  for (let { target: n } of e) for (let e of jC) t[e]?.push(n[e]);
  return t;
}
function Vl(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: t,
    transformTargets: n,
    spring: i,
    transformViewportThreshold: a = 0,
  },
  o
) {
  let s = Ye(),
    c = Sl(KC(n, s), t),
    l = !t || !n,
    u = e === `onScrollTarget`,
    d = Gt();
  return (
    ee(() => {
      if (!(l || !u))
        return Be((e, { y: t }) => {
          if (!n[0] || (n[0].ref && !n[0].ref.current)) return;
          let { inputRange: r, effectKeyOutputRange: i } = zl(n, a * t.containerLength);
          if (r.length !== 0)
            for (let e of jC)
              (s && e !== `opacity`) ||
                (r.length === i[e].length &&
                  i[e][0] !== void 0 &&
                  c.values[e].set(me(t.current, r, i[e])));
        });
    }, [s, u, a, n, l]),
    sc(
      o,
      (t) => {
        if (l || u || t === null) return;
        let r = Bl(n);
        return Be(
          (e, { y: t }) => {
            for (let e of jC)
              (s && e !== `opacity`) ||
                (JC.length === r[e].length &&
                  r[e][0] !== void 0 &&
                  c.values[e].set(me(t.progress, JC, r[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [d, s, e, u, n, l]
    ),
    Rl(c.values, i),
    Kt(() => {
      if (l) return;
      let e = KC(n, s);
      for (let t of jC) c.values[t].set(e?.[t] ?? NC[t]);
    }),
    r.useMemo(() => ({ values: c.values, style: t ? PC : FC }), [t])
  );
}
function Hl(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function Ul(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = cl(n);
    if (r) {
      for (let i of XC)
        if (YC[i]?.has(r)) {
          t[i][r] = Wx(e)[n];
          break;
        }
    } else t.forwardedProps[n] = Wx(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = Hl(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = Hl(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function Wl(e) {
  return B(e) && $C in e;
}
function Gl(e, t) {
  if (!e || !B(e)) return t;
  for (let n in e) {
    let r = e[n];
    !at(r) || !xl(n) || (z(r.get()) && t[n].push(r));
  }
}
function Kl(e) {
  return R(e) || Array.isArray(e);
}
function ql({ componentIdentifier: e, children: t }) {
  return t(l(tw)[e] ?? {});
}
function Jl() {
  return r.useContext(nw);
}
function Yl(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function Xl() {
  if (h === void 0 || aw)
    return y(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw sw;
}
function Zl({ children: e }) {
  return l(lw) ? y(A, { children: e }) : y(O, { fallback: cw, children: e });
}
function Ql() {
  return y(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function $l(e, t) {
  if (!F_ || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  xn(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function eu(...e) {
  console.error(...e);
}
function tu() {
  return J.current() !== J.canvas;
}
function nu({ getErrorMessage: e, fallback: t, children: n }) {
  return tu()
    ? y(ru, { fallback: t, children: y(dw, { fallback: t, getErrorMessage: e, children: n }) })
    : n;
}
function ru({ children: e, fallback: t = uw }) {
  return h === void 0 ? y(O, { fallback: t, children: e }) : y(Zl, { children: e });
}
function iu() {
  return r.useContext(pw);
}
function au() {
  let e = iu();
  return r.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0; ) t = t.parent;
    return t;
  }, [e]);
}
function ou({ children: e, scopeId: t, nodeId: n }) {
  let i = iu(),
    a = r.useMemo(
      () => ({ level: (i?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: i }),
      [t, n, i]
    );
  return y(pw.Provider, { value: a, children: e });
}
function su(e, t) {
  return `${mw}${e}:${t}`;
}
function cu(e, t) {
  return uu(`component`, e, t);
}
function lu(e, t) {
  return uu(`override`, e, t);
}
function uu(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor \u2192 open Quick Actions (press Cmd+K or Ctrl+K) \u2192 paste this: ${su(t, n)} \u2192 click \u201CShow Layer\u201D.`;
}
function du(e, t, n, r, i, a) {
  let o = pu(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function fu(e, t, n, r) {
  return pu(e, t, n, r);
}
function pu(e, t, n, r) {
  return !!(ft(n) || (n === 1 && r && e === t));
}
function mu(e, t, n, r, i, a) {
  let o = iu();
  if (ft(t) || ft(n)) return y(fw, { children: e });
  let { disableCustomCode: s } = Kv();
  return s && r
    ? y(`div`, {
        style: {
          padding: `12px 16px`,
          borderWidth: 1,
          borderRadius: 6,
          borderStyle: `solid`,
          borderColor: `rgba(149, 149, 149, 0.15)`,
          backgroundColor: `rgba(149, 149, 149, 0.1)`,
          fontSize: 12,
          color: `#a5a5a5`,
        },
        children: `Code component disabled`,
      })
    : (du(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = y(nu, { getErrorMessage: cu.bind(null, t, n), fallback: null, children: e })),
      i && (e = y(ou, { scopeId: t, nodeId: n, children: e })),
      e);
}
function hu(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function gu(e) {
  return !(!e || e.placement || e.alignment);
}
function _u(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      H(e);
  }
}
function vu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${_u(t)}, -100%`;
    case `right`:
      return `0%, ${_u(t)}`;
    case `bottom`:
      return `${_u(t)}, 0%`;
    case `left`:
      return `-100%, ${_u(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function yu(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n; ) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    if (n.hasAttribute(Cw)) {
      let e = n.getAttribute(Cw);
      ((n = n.parentElement), e && (n = document.getElementById(e) ?? n));
    } else n = n.parentElement;
  }
}
function bu(e) {
  let { registerCursors: t } = l(_w),
    n = Ya(() => e),
    r = v();
  ee(() => t(n, r), [t, r]);
}
function xu(e) {
  return !!(e && typeof e == `object` && Tw in e);
}
function Su(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function Cu() {
  return J.current() === J.canvas;
}
function wu(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function Tu(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function Eu(e, t, n, r) {
  if (R(e)) {
    let i = wu(e);
    if (!t.routes || !t.getRoute || !n || !i) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    let { routeId: s } = Hi(t.routes, o, void 0, r);
    return t.getRoute(s);
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function Du(e) {
  return R(e) && e.startsWith(`data:${Mw}`);
}
function Ou(e) {
  if (Du(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(Mw.length),
        r = t.searchParams,
        i = r.has(Ow) ? r.get(Ow) : void 0,
        a,
        o = r.get(kw),
        s = r.get(Aw),
        c = r.get(jw);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function ku(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = Ou(e);
    if (!n || !n.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function Au(e) {
  if (!Du(e)) return e;
  let t = Ou(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: ju(i) };
}
function ju(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function Mu(e, t, n, r, a, o) {
  let s = l(Nw),
    c = au(),
    f = u(() => ({ scopeId: t, nodeId: n, furthestExternalComponent: c }), [t, n, c]),
    p = Ht(),
    m = Wt(),
    { locales: h } = ui(),
    g = u(() => {
      let e = xu(r) ? r : Au(r);
      if (e) return Eu(e, p, m, h);
    }, [m, r, p, h]),
    _ = !!(!Cu() && s?.nodeId && f.nodeId),
    v = d(
      (e) => {
        if (a.href) {
          if ((e.preventDefault(), e.stopPropagation(), rr(e))) {
            Fu(a.href, ``, `_blank`);
            return;
          }
          g ? a.navigate?.() : Fu(a.href, a.rel, a.target);
        }
      },
      [a, g]
    ),
    b = d(
      (e) => {
        a.href && (e.preventDefault(), e.stopPropagation(), Fu(a.href, ``, `_blank`));
      },
      [a]
    ),
    x = d(
      (e) => {
        a.href &&
          e.key === `Enter` &&
          (e.preventDefault(),
          e.stopPropagation(),
          g ? a.navigate?.() : Fu(a.href, a.rel, a.target));
      },
      [a, g]
    );
  sc(
    o,
    (e) => {
      e !== null && _ && (e.dataset.hydrated = `true`);
    },
    [_]
  );
  let S = e;
  return (
    _ &&
      (i.forEach(e, (e) => {
        Pu(e) &&
          (V(
            Nu(s),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          V(
            Nu(f),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          Dw.collectNestedLink(s, f));
      }),
      (S = i.map(e, (e) => {
        if (!Pu(e)) return e;
        let t = Iu(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: v,
            onAuxClick: b,
            onKeyDown: x,
            as: r.as && Iu(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return j(t, { ...i, ref: a }, n);
      }))),
    y(Nw.Provider, { value: f, children: S })
  );
}
function Nu(e) {
  return !ft(e?.nodeId);
}
function Pu(e) {
  return x(e) && (Iu(e.type) !== e.type || Iu(e.props.as) !== e.props.as);
}
function Fu(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function Iu(e) {
  return e === `a` ? `span` : ke(e) && F(e) === `a` ? P.span : e;
}
function Lu({ component: e, props: t }) {
  let n = l(gC),
    r = j(e, t);
  if ((`variant` in t && t.variant != null) || !n) return r;
  let { activeVariantId: i, humanReadableVariantMap: a } = n;
  if (!i || !a) return r;
  let o = {};
  for (let [e, t] of Object.entries(a)) o[t] = { variant: e };
  return y(xC, { overrides: o, breakpoint: i, children: r });
}
function Ru(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : Ru(e.parentElement, t)
      : null;
}
function zu({ children: e }) {
  return y(Zl, { children: e });
}
function Bu(e) {
  return g(function (t, n) {
    return y(zu, { children: y(e, { ...t, ref: n }) });
  });
}
function Vu(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return Uu(e, t, o, s, a, c, l, i, r);
}
function Hu(e, t, n, r) {
  if (!(!e.routes || !e.getRoute) && wu(t))
    try {
      let [i, a] = t.split(`#`, 2);
      V(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      V(o !== void 0, `A href must have a defined pathname.`);
      let { routeId: s, pathVariables: c, localeId: l } = Hi(e.routes, o, void 0, r),
        u = e.getRoute(s);
      if (u)
        return {
          routeId: s,
          route: u,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, c),
          locale: l ? r?.find(({ id: e }) => e === l) : void 0,
        };
    } catch {}
}
function Uu(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = gr(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function Wu() {
  let e = l(Rw),
    t = Wt()?.pathVariables;
  return e || t;
}
function Gu(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(Lw)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function Ku() {
  let e = n.connection || n.mozConnection || n.webkitConnection || {},
    t = n.deviceMemory && n.deviceMemory > Vw,
    r,
    i,
    a;
  function o() {
    ((r = e.effectiveType || ``),
      (i = e.saveData || r.includes(`2g`)),
      (a = r === `3g` || t ? Hw : Uw));
  }
  (e.addEventListener?.(`change`, o), o());
  let s = new IntersectionObserver(u, { threshold: Bw }),
    c = 0;
  async function l(e, t) {
    if (i) return;
    let { id: n, preload: r } = e,
      a = Kw.get(n);
    if (!a?.size || Gw.has(n)) return;
    (++c, Gw.add(n));
    let o = r()?.catch(() => {});
    (s.unobserve(t), Ww.delete(t));
    for (let e of a) (s.unobserve(e), Ww.delete(e));
    (a.clear(), Kw.delete(n), await o, --c);
  }
  function u(e) {
    for (let t of e) {
      let e = t.target,
        n = Ww.get(e);
      if (!n || Gw.has(n.id)) {
        (s.unobserve(e), Ww.delete(e));
        continue;
      }
      let r = n.id,
        i = Kw.get(r),
        o = Kw.get(r)?.size ?? 0;
      if (t.isIntersecting) {
        if (c >= a) continue;
        (i ? i.add(e) : Kw.set(r, new Set([e])), setTimeout(l, zw, n, e));
      } else (i && i.delete(e), o <= 1 && Kw.delete(r));
    }
  }
  return (e, t, n) => {
    if (!Gw.has(n))
      return (
        Ww.set(e, { id: n, preload: t }),
        s.observe(e),
        () => {
          (Ww.delete(e), s.unobserve(e));
        }
      );
  };
}
function qu(e, t) {
  let n = wu(e),
    r = {
      href: e === `` || Tu(e, n) ? e : `https://${e}`,
      target: Ju(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = ar(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function Ju(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function Yu(e, t) {
  console.warn(
    xt(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function Xu(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return Yu(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return vt(i) ? i.catch(Yu) : i;
  } catch (e) {
    Yu(e);
  }
}
async function Zu(e, t, n, r) {
  async function i(e) {
    if (!e) return {};
    let t = {};
    for (let i in e) {
      let a = e[i];
      V(a, `unresolvedSlug should be defined`);
      let o = Xu(a, r, n),
        s = vt(o) ? await o : o;
      s && (t[i] = s);
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : void 0,
    hash: o.status === `fulfilled` ? o.value : void 0,
  };
}
function Qu(e, t, n, r, i = []) {
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = Xu(o, r, n);
      vt(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function $u() {
  let e = Mn();
  return d((t, n, r, i = []) => Qu(t, n, r, e, i), [e]);
}
function ed({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = Mn();
  return d(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = xu(r) ? r : Au(r);
      if (!xu(c))
        return xn(
          `published_site_click`,
          {
            ...s,
            href: o ? td(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId);
        if (!e) return;
        let [t] = Object.values(c.pathVariables);
        if (R(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (vt(n) ? await n : n) ?? null;
        }
      }
      return xn(
        `published_site_click`,
        {
          ...s,
          href: o ? td(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function td(e) {
  try {
    let t = new URL(e, K.document.baseURI);
    return t.origin === K.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function nd(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function rd(e, t, n) {
  return async (r) => {
    let i = rr(r),
      a = Ru(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    if (!s) {
      (await Rn({
        priority: `user-blocking`,
        ensureContinueBeforeUnload: !0,
        continueAfter: `paint`,
      }),
        c());
      return;
    }
    (r.preventDefault(), n(c));
  };
}
function id(e, t, n, r, i, a, o, s) {
  if (!n) return qu(e, r);
  let c = Hu(t, e, s, o);
  if (!c) return qu(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return qu(e, r);
  let m = gr(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !I_,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = Ju(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = { pathVariables: f, locale: p },
    v = (e) => nd(t, l, () => i(l, _, !1, !g), d, f, r.smoothScroll, e);
  return {
    href: m,
    target: h,
    onClick: rd(m, r.trackLinkClick, v),
    navigate: v,
    "data-framer-page-link-current":
      (n && Gu(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () => i(l, _, !0, !g),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
  };
}
function ad(e, t, n) {
  let r = od(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (ct(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (ct(c) && c?.(e, t), a?.(e, t));
          }
        : void 0,
  };
}
function od(e, t) {
  let n = B(e) ? e : void 0,
    r = n && !dt(n),
    i = t && !dt(t);
  if (!(!r && !i)) return { ...n, ...t };
}
function sd(e, t, n) {
  if (!(t && Gn())) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: cd } : { ...i, onTap: r }) : e;
}
function cd(e) {
  let t = Ru(e.target);
  !t || t.getAttribute(`target`) === `_blank` || e.preventDefault();
}
function ld(e, t, n, r, i, a) {
  let o = xu(e) ? e : Au(e);
  if (!xu(o)) return R(e) ? qu(e).href : void 0;
  if (!t.getRoute || !t.currentRouteId) return;
  let s = t.getRoute(t.currentRouteId),
    {
      webPageId: c,
      hash: l,
      pathVariables: u,
      hashVariables: d,
      unresolvedHashSlugs: f,
      unresolvedPathSlugs: p,
    } = o,
    m = t.getRoute(c),
    h = p || f ? a?.(p, f) : void 0;
  if (vt(h)) return;
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path),
    _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return gr(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: !1,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug,
  });
}
function ud() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e),
        n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n))
        .map((e) => e.toString(16).padStart(2, `0`))
        .join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++)
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(
          Math.floor(Math.random() * 62)
        );
      return t;
    }
    addEventListener(`message`, async (n) => {
      let { salt: r, difficulty: i, tokenLength: a, maxTime: o } = n.data,
        s = `0`.repeat(i),
        c = performance.now(),
        l = !0;
      for (; l; ) {
        if (performance.now() - c > o) {
          ((l = !1), postMessage({ success: !1 }));
          return;
        }
        let n = t(a),
          i = `${Date.now()}:${n}`,
          u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({ success: !0, secret: i, hash: u });
          return;
        }
      }
    });
  }.toString();
}
async function dd() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, ud(), `)()`], { type: `application/javascript` })),
      r = new Worker(n);
    ((r.onmessage = (t) => {
      (r.terminate(),
        URL.revokeObjectURL(n),
        t.data.success ? e({ secret: t.data.secret, hash: t.data.hash }) : e(void 0));
    }),
      (r.onerror = (e) => {
        (r.terminate(), URL.revokeObjectURL(n), t(e));
      }),
      r.postMessage({ salt: Yw, difficulty: Xw, tokenLength: Zw, maxTime: Qw }));
  });
}
function fd(e) {
  return Array.from(e.keys()).map(encodeURIComponent).join(`,`);
}
function pd(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) return;
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(
        (n) => {
          typeof t[n] == `string` && e.append(n, t[n]);
        }
      );
    }
  } catch {}
}
function md() {
  let e = r.useContext(fT),
    t = r.useMemo(
      () =>
        tT.map((e) => ({
          inputRef: r.createRef(),
          originalName: e,
          methodsUsed: { setAttribute: !1, valueProperty: !1 },
        })),
      []
    );
  return {
    states: t,
    convertHoneypotFieldsForSubmission: r.useCallback(() => {
      t.forEach((e) => {
        let t = e.inputRef.current;
        t && (t.name = `${eT}_${e.originalName}`);
      });
    }, [t]),
    replaceHoneypotWithMetadata: r.useCallback(
      (n) => {
        let r = t.length,
          i = 0,
          a = [];
        (t.forEach((e) => {
          let t = e.inputRef.current;
          if (t) {
            let r = t.name,
              o = t.value;
            if (o) {
              i++;
              let t = {
                [rT.name]: e.originalName,
                [rT.value]: o,
                [rT.setAttribute]: e.methodsUsed.setAttribute,
                [rT.valueProperty]: e.methodsUsed.valueProperty,
                [rT.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
                [rT.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
                [rT.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration,
              };
              a.push(JSON.stringify(t));
            }
            (n.delete(r), (t.name = e.originalName));
          }
        }),
          n.append(`${eT}_${iT.fieldData}`, `[${a.join(`,`)}]`),
          n.append(`${eT}_${iT.fieldCount}`, r.toString()),
          n.append(`${eT}_${iT.fieldFilledCount}`, i.toString()),
          n.append(`${eT}_${iT.hpVersion}`, $w),
          n.append(`${eT}_${iT.siteId}`, e || ``),
          n.append(`${eT}_${iT.timeToSubmissionSinceModuleLoad}`, aT()));
      },
      [t, e]
    ),
  };
}
function hd({ states: e }) {
  return y(A, { children: e.map((e) => y(oT, { inputStateRef: e }, `hp_${e.originalName}`)) });
}
function gd({ router: e, nodeId: t, submitTrackingId: n }) {
  e?.pageviewEventData?.current &&
    (e.pageviewEventData.current instanceof Promise
      ? e.pageviewEventData.current.then((e) => {
          _d(e, t, n);
        })
      : _d(e.pageviewEventData.current, t, n));
}
function _d(e, t, n) {
  return xn(
    `published_site_form_submit`,
    { ...e, nodeId: t ?? null, trackingId: n || null },
    `eager`
  );
}
function vd({ state: e }, { type: t }) {
  switch (t) {
    case `complete`:
      return e === `error` ? dT : uT;
    case `incomplete`:
      return e === `error` ? dT : lT;
    case `submit`:
      return sT;
    case `success`:
      return cT;
    case `error`:
      return dT;
    default:
      H(t);
  }
}
function yd({ state: e }) {
  return e === `incomplete` || e === `complete`;
}
function bd(e) {
  e.preventDefault();
}
function xd(e, t) {
  let n = Tu(e, !1) ? e : `https://${e}`,
    r = document.createElement(`a`);
  ((r.href = n),
    (r.target = `_self`),
    (r.style.display = `none`),
    `current` in t && t.current && (t.current.appendChild(r), r.click(), r.remove()));
}
function Sd(e) {
  if (e.children.length === 0) return !1;
  for (let t of e.children)
    if (
      t instanceof HTMLInputElement ||
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement
    ) {
      if (t.required && t.value === ``) return !0;
    } else if (Sd(t)) return !0;
  return !1;
}
async function Cd(e, t, n) {
  let r = await dd();
  if (!r) throw Error(`Failed to calculate proof of work`);
  let i = { "Framer-Site-Id": n, "Framer-POW": r.secret, "Framer-Form-Fields": fd(t) },
    a = await fetch(e, { body: t, method: `POST`, headers: i });
  if (a.ok) return a;
  {
    let e = await a.json(),
      t = `Failed to submit form`;
    throw wd(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function wd(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `error` in e &&
    B(e.error) &&
    `message` in e.error &&
    typeof e.error.message == `string`
  );
}
function Td({ EditorBar: e, fast: t = !1 }) {
  let n = l(fT),
    r = p(z_, t ? gT : _T, V_),
    i = Kv(),
    a = u(() => {
      let e = {},
        t;
      for (t in i)
        i.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = i[t]);
      return e;
    }, [i]);
  return !e || !n || !r
    ? null
    : y(hT, { children: y(O, { children: y(e, { framerSiteId: n, features: a }) }) });
}
function Ed({ currentRoutePath: e, routerAPI: n, children: r }) {
  let i = t(),
    a = t(),
    s = t(n),
    l = t(null);
  ((s.current = n),
    o(() => {
      e && ((i.current ??= new Set()), i.current.add(e), a.current?.(e));
    }, [e]));
  let [u] = c(() => ({
    getInitialState: () => ({
      visitedPages: i.current ?? new Set(),
      getCurrentRoutePath: () =>
        s.current ? Od(s.current, s.current.currentRouteId, s.current.currentPathVariables) : ``,
      resolveRoute: (e) => (s.current ? Od(s.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        a.current = e;
      },
      sendTrackingEvent: async (e) => {
        s.current && Dd(s.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: l,
  }));
  return y(vT.Provider, { value: u, children: r });
}
async function Dd(e, t) {
  if (!Sn(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    xn(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function Od(e, t, n) {
  let r = e.getRoute(t);
  return !r || !r.path ? `` : n ? ir(r.path, n) : r.path;
}
function kd({ children: e, loadSnippetsModule: t }) {
  return y(kT.Provider, { value: t, children: e });
}
function Ad() {
  return r.useContext(kT);
}
function jd(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function Md(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (V(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (V(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      H(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await Nd(a.createContextualFragment(e), r, i));
}
async function Nd(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Pd(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await Nd(r, e, null)));
  }
}
function Pd(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return Fd(r, t, n);
}
function Fd(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Id(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = TT), (n = ET));
      break;
    case `bodyEnd`:
      ((t = DT), (n = OT));
      break;
    case `headStart`:
      ((t = xT), (n = ST));
      break;
    case `headEnd`:
      ((t = CT), (n = wT));
      break;
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function Ld(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = jd(e),
    s = t.nextSibling;
  for (; s && s !== n; ) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function Rd(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Id(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = Ld(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((zd(t, o), s)) {
      await Md(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = jd(e.id),
      u = `${c}
${e.code}
${l}`,
      d = Vd(e.id, n, r, i);
    d ? await Md(u, d, `afterend`) : await Md(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function zd(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t; ) {
    let e = n.nextSibling;
    (Bd(n) && n.remove(), (n = e));
  }
}
function Bd(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function Vd(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = Ld(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function Hd() {
  let e = Ad();
  return d(
    async (t, n, r, i) => {
      if (!e) return;
      let a = document.getElementById(yT),
        o = a && a.dataset[bT] !== void 0;
      if (i && o) return;
      let { getSnippets: s, snippetsSorting: c } = await e.readMaybeAsync(),
        l = await s(t, n, r);
      for (let e in l) {
        let t = e,
          n = l[t],
          r = c[t];
        await Rd(t, n, r);
      }
    },
    [e]
  );
}
function Ud(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function Wd() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((AT = e.timeZone), (jT = e.locale));
}
function Gd() {
  return Qn() >= 17 ? LT : IT;
}
function Kd() {
  let e = (e) => {
    e.persisted && sf();
  };
  Yn() && (h.addEventListener(`pageshow`, e), (FT = Date.now() - Gd()));
  let t = qd(),
    n = af();
  return function () {
    (Qd(), h.removeEventListener(`pageshow`, e), t(), n());
  };
}
function qd() {
  let e = h.history.scrollRestoration;
  return (
    (h.history.scrollRestoration = `manual`),
    function () {
      h.history.scrollRestoration = e;
    }
  );
}
function Jd(e) {
  return B(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function Yd() {
  return { x: h.scrollX, y: h.scrollY };
}
function Xd() {
  let e = Br();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (Jd(t)) return t;
}
function Zd(e) {
  let t = Br();
  t && (qr({ ...t, scrollPosition: e }, void 0, !0), Yn() && (FT = Date.now()));
}
function Qd() {
  (PT !== void 0 && clearTimeout(PT), $d());
}
function $d() {
  ((NT = void 0), (PT = void 0));
}
function ef() {
  let e = NT;
  ($d(), e && e.entryId === Vr(Br()) && Zd(e.position));
}
function tf(e, t = !1) {
  let n = Xd();
  if (!(!n || n.x !== e.x || n.y !== e.y)) {
    Qd();
    return;
  }
  if (!Yn() || t) {
    (Qd(), Zd(e));
    return;
  }
  NT = { entryId: Vr(Br()), position: e };
  let r = Gd() - (Date.now() - FT);
  if (r <= 0) {
    ef();
    return;
  }
  PT === void 0 && (PT = h.setTimeout(ef, r));
}
function nf() {
  tf(Yd());
}
function rf() {
  tf(Yd(), !0);
}
function af() {
  let e = () => {
    document.visibilityState === `hidden` && rf();
  };
  (document.addEventListener(`visibilitychange`, e), h.addEventListener(`pagehide`, rf));
  let t = () => {
    (document.removeEventListener(`visibilitychange`, e), h.removeEventListener(`pagehide`, rf));
  };
  if (!(`onscrollend` in h)) {
    let e = of(nf);
    return function () {
      (t(), e());
    };
  }
  return (
    h.addEventListener(`scrollend`, nf),
    function () {
      (t(), h.removeEventListener(`scrollend`, nf));
    }
  );
}
function of(e) {
  let t,
    n,
    r = !1;
  function i() {
    (clearInterval(t), (t = void 0), (n = void 0), (r = !1));
  }
  let a = () => {
      let t = n;
      if (t === void 0 || Vr(Br()) !== t) {
        (Qd(), i());
        return;
      }
      if (!r) {
        i();
        return;
      }
      ((r = !1), e());
    },
    o = () => {
      let e = Vr(Br());
      if (e === void 0) {
        (Qd(), i());
        return;
      }
      if (t !== void 0) {
        if (n === e) {
          r = !0;
          return;
        }
        i();
      }
      ((n = e), (r = !0), (t = h.setInterval(a, Yn() ? Gd() : 100)));
    };
  return (
    h.addEventListener(`scroll`, o),
    function () {
      (h.removeEventListener(`scroll`, o), i());
    }
  );
}
function sf() {
  let e = Xd();
  return e ? (h.scrollTo(e.x, e.y), !0) : !1;
}
function cf(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function lf(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (cf(n, t), !0);
}
function uf(e, t, n, r) {
  (n && !r) ||
    Fe.render(
      () => {
        (n && r && sf()) || lf(e, t) || h.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function df(e, t, n = !0) {
  Fe.read(() => {
    h.scrollY !== 0 ||
      h.scrollX !== 0 ||
      Fe.render(
        () => {
          (n && sf()) || (n && lf(e, t));
        },
        !1,
        !0
      );
  });
}
function ff(e) {
  let n = Kv().scrollRestoration,
    r = t(void 0),
    i = d((e) => {
      r.current = e;
    }, []),
    a = d((e, t) => {
      let n = r.current;
      if (!(n?.routeId !== e || n.remountKey !== t)) return ((r.current = void 0), n);
    }, []),
    o = !!(n && !e),
    s = d(() => {
      o && rf();
    }, [o]),
    c = o ? `manual` : `after-transition`;
  return (
    ee(() => {
      if (o) return Kd();
    }, [o]),
    {
      usesCustomScrollRestoration: o,
      flushScrollPosition: s,
      scrollRestorationForFramerTraversal: c,
      scheduleScroll: i,
      consumeScheduledScroll: a,
    }
  );
}
function pf({ currentRouteId: e, remountKey: t, scrollRestoration: n }) {
  let { consumeScheduledScroll: r, usesCustomScrollRestoration: i } = n;
  return (
    ee(() => {
      let n = r(e, t);
      n && uf(n.hash, n.shouldSmoothScroll, n.isHistoryTransition, i);
    }),
    o(() => {
      i && df(h.location.hash.slice(1) || void 0, !1, i);
    }, []),
    null
  );
}
function mf() {
  let [e, t] = r.useState(0);
  return [e, r.useCallback(() => t((e) => e + 1), [])];
}
function hf(e) {
  if (!e) return P_;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function gf(e) {
  let n = ri(e.usesCustomScrollRestoration),
    r = t({ controller: void 0, updateURL: void 0 }),
    i = d(() => {
      ((r.current.updateURL = void 0),
        r.current.controller?.abort(),
        (r.current.controller = void 0));
    }, []);
  return (
    m(() => {
      let e = r.current.updateURL;
      e && ((r.current.updateURL = void 0), e());
    }),
    {
      startNavigation: d(
        async (t, a, o, s = !0) => {
          let c = o !== void 0,
            { usesCustomScrollRestoration: l } = e;
          (c && e.flushScrollPosition(), i());
          let u = s ? new AbortController() : void 0;
          r.current.controller = u;
          let d = u?.signal,
            f = Yt(d);
          if ((a.promise.finally(f), !c)) return ((r.current.controller = void 0), t(d), a.promise);
          let p,
            m = new Promise((e, t) => {
              ((p = e), d?.addEventListener(`abort`, t));
            }).catch(P_);
          if (
            (l
              ? (n(m, u),
                (r.current.updateURL = () => {
                  o();
                }),
                t(d))
              : (t(d), n(m, u, o)),
            await a.promise,
            d?.aborted)
          )
            return;
          let g = h.navigation?.transition;
          p();
          try {
            await g?.finished;
          } catch (e) {
            console.error(`Navigation transition failed`, e);
          }
          d?.aborted || gy();
        },
        [i, e, n]
      ),
      cancelPendingNavigation: i,
    }
  );
}
function _f({
  defaultPageStyle: e,
  disableHistory: n,
  initialPathVariables: r,
  initialRoute: i,
  notFoundPage: a,
  collectionUtils: c,
  routes: l,
  initialLocaleId: f,
  initialCollectionItemId: p,
  locales: m = Q_,
  preserveQueryParams: g = !1,
  LayoutTemplate: _,
  EditorBar: v,
  siteCanonicalURL: b,
  adaptLayoutToTextDirection: x,
}) {
  (Pi(), Zr({ disabled: n, routeId: i, initialPathVariables: r, initialLocaleId: f }));
  let S = Pr(),
    [C, w] = mf(),
    T = Lr(`framer-route-change`),
    E = u(() => (!Kv().synchronousNavigationOnDesktop || !nr() ? M : (e) => e()), []),
    O = Hd(),
    k = t(!0),
    A = t(),
    j = t(i),
    te = t(r),
    N = t(f),
    ne = ff(n),
    { startNavigation: re, cancelPendingNavigation: ie } = gf(ne),
    P = ne.scheduleScroll,
    ae = N.current,
    oe = u(() => m.find(({ id: e }) => (ae ? e === ae : e === $_)) ?? null, [ae, m]),
    se = oe?.textDirection ?? `ltr`,
    ce = x ? se : `ltr`;
  ee(() => {
    x && document.documentElement.setAttribute(`dir`, se);
  }, [se, x]);
  let le = ei(),
    ue = u(
      () => ({
        activeLocale: oe,
        locales: m,
        setLocale: async (e) => {
          let t = T({ localized: !0 });
          await Rn({ priority: `user-blocking`, continueAfter: `paint` });
          let r;
          R(e) ? (r = e) : B(e) && (r = e.id);
          let i = m.find(({ id: e }) => e === $_),
            a = m.find(({ id: e }) => e === r);
          if (!a) return;
          let o = j.current,
            s = l[o];
          if (s)
            try {
              let e = await le({
                currentLocale: oe,
                nextLocale: a,
                route: s,
                routeId: o,
                defaultLocale: i,
                pathVariables: te.current,
                preserveQueryParams: g,
              });
              if (!e) return;
              let r = Br()?.paginationInfo,
                c = e.path;
              ((k.current = !1),
                (te.current = e.pathVariables),
                (N.current = a.id),
                (A.current = c),
                re(
                  () => {
                    S(o, o, () => E(w));
                  },
                  t,
                  n
                    ? void 0
                    : () => {
                        c &&
                          Xr(
                            {
                              routeId: o,
                              pathVariables: e.pathVariables,
                              localeId: a.id,
                              paginationInfo: r,
                            },
                            c
                          );
                      },
                  !1
                ));
            } catch {}
        },
      }),
      [oe, n, w, m, g, l, re, S, T, E, le]
    ),
    de = d(
      (e, t, n, r, i, a, o, s, c) => {
        k.current = !1;
        let u = j.current,
          d = l[e],
          f = Jt(d, n),
          p = d?.path && i ? ir(d.path, i) : d?.path;
        if (
          ((j.current = e),
          (te.current = i),
          (N.current = t),
          (A.current = r),
          P({
            routeId: e,
            remountKey: `${t}${p}`,
            hash: f,
            shouldSmoothScroll: s ?? !1,
            isHistoryTransition: a,
          }),
          a)
        ) {
          (ie(), E(w));
          return;
        }
        re(
          (t) => {
            S(u, e, () => E(w), t);
          },
          o,
          c,
          !0
        );
      },
      [w, l, P, re, S, E, ie]
    );
  (Qr(ne.scrollRestorationForFramerTraversal, j, de),
    o(() => {
      if (n) return;
      let e = () => {
        let e = Br(),
          t = h.location.hash === `` ? void 0 : h.location.hash.slice(1);
        (e && Jt(l[e.routeId], e.hash) === t) ||
          Jr({
            ...(e ||
              (Ur() ?? { routeId: j.current, pathVariables: te.current, localeId: N.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (h.addEventListener(`hashchange`, e), () => h.removeEventListener(`hashchange`, e));
    }, [n, l]));
  let fe = d(
      async (e, t, r, i, a) => {
        let o = l[e],
          s = Tt(o?.page) ? o.page.getStatus() : void 0,
          c = s?.hasRendered,
          u = T({ cached: c, preloaded: c ? void 0 : s?.hasLoaded }),
          d = hf(a);
        if (
          (Rn({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(d),
          await Rn({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = new Set(),
            t = o?.path ?? `/`;
          for (let n of t.matchAll(Jv)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let f = Jt(o, t),
          p = te.current,
          h = N.current;
        if (Ud({ routeId: j.current, pathVariables: p }, { routeId: e, pathVariables: r })) {
          ie();
          let { usesCustomScrollRestoration: a } = ne;
          (u.ignore?.(), a && (ne.flushScrollPosition(), uf(f, i, !1, a)));
          let o = l[e];
          (Br()?.hash !== t &&
            !n &&
            o &&
            (d(),
            Rr(e, o, {
              currentRoutePath: o.path,
              currentPathVariables: p,
              pathVariables: r,
              hash: t,
              localeId: h,
              preserveQueryParams: g,
              siteCanonicalURL: b,
              currentRoutePathLocalized: o.pathLocalized,
            })),
            a || uf(f, i, !1, a));
          return;
        }
        if (!o) return;
        let _ = l[j.current],
          v =
            mr(b) +
            gr(o, {
              currentRoutePath: _?.path,
              currentRoutePathLocalized: _?.pathLocalized,
              currentPathVariables: p,
              hash: t,
              pathVariables: r,
              localeId: h,
              localeSlug: m.find(({ id: e }) => e === h)?.slug,
              preserveQueryParams: g,
              relative: !1,
              siteCanonicalURL: b,
            });
        de(
          e,
          h,
          t,
          v,
          r,
          !1,
          u,
          i,
          n
            ? void 0
            : () => {
                (d(),
                  Rr(e, o, {
                    historyPath: v,
                    currentRoutePath: _?.path,
                    hash: t,
                    pathVariables: r,
                    localeId: h,
                  }));
              }
        );
      },
      [ie, l, m, de, n, g, b, T, ne]
    ),
    pe = Bt(l),
    me = j.current,
    he = A.current,
    ge = te.current,
    F = l[me],
    _e = F?.path,
    ve = MT(F, me, he, ge, oe, p),
    ye = k.current;
  o(() => {
    O(me, ge ?? {}, ue.activeLocale, ye);
  }, [O, me, ge, ue, ye]);
  let be = u(
    () => ({
      navigate: fe,
      getRoute: pe,
      currentRouteId: me,
      currentPathVariables: ge,
      routes: l,
      collectionUtils: c,
      preserveQueryParams: g,
      pageviewEventData: ve,
      siteCanonicalURL: b,
      isInitialNavigation: ye,
    }),
    [fe, pe, me, ge, l, c, g, b, ve, ye]
  );
  if (!F) throw Error(`Router cannot find route for ${me}`);
  let xe = !oe || !F.includedLocales || F.includedLocales.includes(oe.id),
    Se = _e && ge ? ir(_e, ge) : _e,
    Ce = `${ae}${Se}`,
    we = Ya(() => ({ ...e, display: `contents` }));
  return y(Vt, {
    api: be,
    children: y(wy.Provider, {
      value: ue,
      children: y(Ty.Provider, {
        value: ce,
        children: y(xw, {
          children: y(_i, {
            children: D(Ed, {
              currentRoutePath: Se,
              routerAPI: be,
              children: [
                v && y(Td, { EditorBar: v, fast: !0 }),
                y(ow, {
                  children: D(Zl, {
                    children: [
                      D(rb, {
                        notFoundPage: a,
                        defaultPageStyle: e,
                        forceUpdateKey: C,
                        children: [
                          y(tb.Start, {}),
                          y(vf, {
                            LayoutTemplate: _,
                            webPageId: F?.abTestingVariantId ?? me,
                            style: e,
                            children: (t) =>
                              y(s, { children: xe ? zi(F.page, t ? we : e) : a && zi(a, e) }, Ce),
                          }),
                        ],
                      }),
                      v && y(Td, { EditorBar: v }),
                      y(Ai, {}),
                      y(pf, { currentRouteId: me, remountKey: Ce, scrollRestoration: ne }),
                      y(tb.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function vf({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? y(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function yf(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function bf(e) {
  return typeof e == `object` && !!e;
}
function xf(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!bf(r)) return;
    r = r[e];
  }
  return r;
}
function Sf(e) {
  return `${e.credentials}:${e.url}`;
}
function Cf(e) {
  return R(e) && !Number.isNaN(Number(e));
}
function wf(e, t) {
  switch (e) {
    case `string`:
      return R(t) || z(t);
    case `color`:
      return R(t);
    case `boolean`:
      return lt(t);
    case `number`:
      return z(t) || Cf(t);
    case `link`:
    case `image`:
      return R(t) && Tu(t, !1);
    default:
      return !1;
  }
}
function Tf(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = xf(e.data, t.resultKeyPath);
  if (ft(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!wf(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function Ef(e, t) {
  if (J.current() === J.canvas) return !1;
  let n = Math.max(t * 1e3, zT);
  return Date.now() >= e + n;
}
function Df(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: i,
    routeId: a,
    framerSiteId: o,
    pathVariables: s,
    routes: c,
    collectionUtils: l,
    notFoundPage: u,
    isReducedMotion: d = !1,
    skipAnimations: f = !1,
    includeDataObserver: p = !1,
    localeId: m,
    locales: h,
    preserveQueryParams: g,
    EditorBar: _,
    defaultPageStyle: v,
    disableHistory: b,
    LayoutTemplate: x,
    siteCanonicalURL: S,
    adaptLayoutToTextDirection: C,
    loadSnippetsModule: w,
    initialCollectionItemId: T,
  } = e;
  return (
    r.useEffect(() => {
      n || Ab.start();
    }, []),
    n
      ? y(oi, {
          value: i ?? `preview`,
          children: y(Le, {
            reducedMotion: f ? `always` : d ? `user` : `never`,
            skipAnimations: f,
            children: y(jn, {
              collectionUtils: l,
              children: y(ZT, {
                children: y(fT.Provider, {
                  value: o,
                  children: y(kd, {
                    loadSnippetsModule: w,
                    children: y(_f, {
                      initialRoute: a,
                      initialPathVariables: s,
                      initialLocaleId: m,
                      initialCollectionItemId: T,
                      routes: c,
                      collectionUtils: l,
                      notFoundPage: u,
                      locales: h,
                      defaultPageStyle: v ?? { minHeight: `100vh`, width: `auto` },
                      preserveQueryParams: g,
                      EditorBar: _,
                      disableHistory: b,
                      LayoutTemplate: x,
                      siteCanonicalURL: S,
                      adaptLayoutToTextDirection: C,
                    }),
                  }),
                }),
              }),
            }),
          }),
        })
      : y(p ? pC : r.Fragment, {
          children: y(Ut, {
            routes: c,
            children: y(rC, { children: r.isValidElement(t) ? t : r.createElement(t, { key: a }) }),
          }),
        })
  );
}
function Of(e) {
  return {
    trace(...t) {
      return Zx.getLogger(e)?.trace(...t);
    },
    debug(...t) {
      return Zx.getLogger(e)?.debug(...t);
    },
    info(...t) {
      return Zx.getLogger(e)?.info(...t);
    },
    warn(...t) {
      return Zx.getLogger(e)?.warn(...t);
    },
    error(...t) {
      return Zx.getLogger(e)?.error(...t);
    },
    get enabled() {
      return Zx.getLogger(e) !== void 0;
    },
  };
}
function kf(e) {
  let t = e.next();
  return (V(t.done, `Generator must not yield`), t.value);
}
async function Af(e, t = e.next()) {
  for (; !t.done; ) {
    let n = await t.value;
    t = e.next(n);
  }
  return t.value;
}
function jf(e) {
  let t = e.next();
  return t.done ? t.value : Af(e, t);
}
function* Mf(e) {
  let t = {},
    n = Object.keys(e),
    r = [];
  for (let i of n) {
    let n = e[i];
    if (gt(n)) {
      let e = n.next();
      e.done
        ? (t[i] = e.value)
        : r.push(
            Af(n, e).then((e) => {
              t[i] = e;
            })
          );
    } else t[i] = n;
  }
  return (r.length > 0 && (yield Promise.all(r)), t);
}
function* Nf(e) {
  let t = [],
    n = e.keys(),
    r = [];
  for (let i of n) {
    let n = e[i];
    if (gt(n)) {
      let e = n.next();
      e.done
        ? (t[i] = e.value)
        : r.push(
            Af(n, e).then((e) => {
              t[i] = e;
            })
          );
    } else t[i] = n;
  }
  return (r.length > 0 && (yield Promise.all(r)), t);
}
function Pf(e) {
  return Lf(e) || Bf(e);
}
function Ff(e) {
  return ut(e) && e.every(B);
}
function If(e) {
  return B(e) && ct(e.read) && ct(e.preload);
}
function Lf(e) {
  return Ff(e) || If(e);
}
function Rf(e) {
  return B(e) && B(e.schema);
}
function zf(e) {
  return B(e) && B(e.collectionByLocaleId);
}
function Bf(e) {
  return Rf(e) || zf(e);
}
function Vf(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = gp(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function Hf(e, t) {
  switch (e?.type) {
    case `array`:
      return { type: `array`, value: e.value.map((e) => $T.cast(e, t.definition)) };
  }
  return null;
}
function Uf(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Wf(e) {
  switch (e?.type) {
    case `boolean`:
      return e;
    case `number`:
    case `string`:
      return { type: `boolean`, value: !!e.value };
  }
  return null;
}
function Gf(e) {
  return Wf(e)?.value ?? !1;
}
function Kf(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function qf(e) {
  switch (e?.type) {
    case `color`:
      return e;
  }
  return null;
}
function Jf(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function Yf(e) {
  switch (e?.type) {
    case `date`:
      return e;
    case `number`:
    case `string`: {
      let t = new Date(e.value);
      return ht(t) ? { type: `date`, value: t.toISOString() } : null;
    }
  }
  return null;
}
function Xf(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Zf(e) {
  switch (e?.type) {
    case `enum`:
      return e;
    case `string`:
      return { type: `enum`, value: e.value };
  }
  return null;
}
function Qf(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function $f(e) {
  switch (e?.type) {
    case `file`:
      return e;
  }
  return null;
}
function ep(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function tp(e) {
  switch (e?.type) {
    case `link`:
      return e;
    case `string`:
      try {
        let { protocol: t } = new URL(e.value);
        return t === `http:` || t === `https:` ? { type: `link`, value: e.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function np(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function rp(e) {
  switch (e?.type) {
    case `number`:
    case `string`: {
      let t = Number(e.value);
      return Number.isFinite(t) ? { type: `number`, value: t } : null;
    }
  }
  return null;
}
function ip(e) {
  return rp(e)?.value ?? null;
}
function ap(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = gp(e.value[o] ?? null, t.value[s] ?? null, n);
    if (c !== 0) return c;
  }
  return 0;
}
function op(e, t) {
  switch (e?.type) {
    case `object`: {
      let n = {},
        r = Object.entries(t.definitions);
      for (let [t, i] of r) {
        let r = e.value[t] ?? null;
        n[t] = $T.cast(r, i);
      }
      return { type: `object`, value: n };
    }
  }
  return null;
}
function sp(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function cp(e) {
  switch (e?.type) {
    case `responsiveimage`:
      return e;
  }
  return null;
}
function lp(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function up(e) {
  switch (e?.type) {
    case `richtext`:
      return e;
  }
  return null;
}
function dp(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function fp(e) {
  switch (e?.type) {
    case `vectorsetitem`:
      return e;
  }
  return null;
}
function pp(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function mp(e) {
  switch (e?.type) {
    case `string`:
      return e;
    case `number`:
      return { type: `string`, value: String(e.value) };
  }
  return null;
}
function hp(e) {
  return mp(e)?.value ?? null;
}
function gp(e, t, n) {
  if (pt(e) || pt(t)) return (V(e === t), 0);
  switch (e.type) {
    case `array`:
      return (V(e.type === t.type), Vf(e, t, n));
    case `boolean`:
      return (V(e.type === t.type), Uf(e, t));
    case `color`:
      return (V(e.type === t.type), Kf(e, t));
    case `date`:
      return (V(e.type === t.type), Jf(e, t));
    case `enum`:
      return (V(e.type === t.type), Xf(e, t));
    case `file`:
      return (V(e.type === t.type), Qf(e, t));
    case `link`:
      return (V(e.type === t.type), ep(e, t));
    case `number`:
      return (V(e.type === t.type), np(e, t));
    case `object`:
      return (V(e.type === t.type), ap(e, t, n));
    case `responsiveimage`:
      return (V(e.type === t.type), sp(e, t));
    case `richtext`:
      return (V(e.type === t.type), lp(e, t));
    case `vectorsetitem`:
      return (V(e.type === t.type), dp(e, t));
    case `string`:
      return (V(e.type === t.type), pp(e, t, n));
    default:
      H(e);
  }
}
async function _p(e, t) {
  return If(e) ? (await e.preload(t), e.read(t)) : e;
}
function vp(e) {
  return e.includes(iE);
}
function yp(e) {
  if (!Bf(e) || !e.id) return;
  let t = nE.get(e.id);
  if (!t) return (nE.set(e.id, new WeakRef(e)), e.id);
  if (t.deref() === e) return e.id;
}
function bp(e) {
  let t = yp(e);
  if (t) return t;
  let n = rE.get(e);
  if (n) return n;
  let r = `${iE}${Math.random().toString(16).slice(2)}`;
  return (rE.set(e, r), r);
}
function xp(e, t) {
  if (Lf(e)) {
    let n = bp(e) + (t?.id ?? $_),
      r = aE.get(n);
    if (r) return r;
    let i = new tE(e, t);
    return (aE.set(n, i), i);
  }
  if (Rf(e)) return e;
  if (zf(e)) {
    for (; t; ) {
      let n = e.collectionByLocaleId[t.id];
      if (n) return n;
      t = t.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  H(e, `Unsupported collection type`);
}
function Sp() {
  return 25;
}
function Cp() {
  return 12500;
}
function wp(e) {
  return e;
}
function Tp(e) {
  return e;
}
function Ep(e) {
  return B(e) && ct(e.getHash);
}
function G(e, ...t) {
  return Tp(
    `${e}(${t.map((e) => (V(!(e instanceof mE), `Pass CollectionMetadata.id instead`), V(!(e instanceof _E), `Pass FieldMetadata.id instead`), V(!(e instanceof hE), `Pass IndexMetadata.id instead`), V(!(e instanceof uE), `Pass RelationalNode.group.id instead`), V(!(e instanceof sE), `Pass Group.id instead`), Ep(e) ? e.getHash() : JSON.stringify(e))).join(`, `)})`
  );
}
function Dp(e, t) {
  return { collectionId: bp(e), pointer: t };
}
function Op(e) {
  return B(e) && R(e.collectionId);
}
function kp(e, t) {
  return { collectionId: bp(e), pointer: t };
}
function Ap(e) {
  return B(e) && R(e.collectionId);
}
function jp(e, t) {
  let n = new Map();
  function r(e) {
    if (B(e))
      if (e.type === `Collection` && Pf(e.data)) {
        let r = xp(e.data, t),
          i = bp(r);
        n.set(i, r);
      } else
        for (let t in e) {
          let n = e[t];
          r(n);
        }
    else if (ut(e)) for (let t of e) r(t);
  }
  return (r(e), n);
}
function Mp(e) {
  return e;
}
function Np(e) {
  return e;
}
function Pp(e) {
  return e;
}
function Fp(e) {
  return Array(e).fill({ type: `All` });
}
function Ip(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function Lp(e) {
  let t = new Set();
  if (!e) return t;
  Ip(e.type === `array`, () => `ScalarIntersection expects an array, got: ${e.type}`);
  for (let n of e.value)
    n &&
      (Ip(
        n.type === `string`,
        () => `ScalarIntersection expects an array of strings, got an array with: ${n.type}`
      ),
      t.add(n.value));
  return t;
}
function Rp(e, t) {
  switch (e?.type) {
    case `array`:
      for (let n of e.value) Rp(n, t);
      return;
    case `object`:
      for (let n in e.value) Rp(e.value[n], t);
      return;
    case `richtext`:
      t.preloadRichTextValue(e);
      return;
    case `vectorsetitem`:
      t.preloadVectorSetItemValue(e);
      return;
  }
}
function zp(e) {
  return e.collection ? `"${e.collection}"."${e.name}"` : `"${e.name}"`;
}
function Bp(e) {
  return typeof e.value == `string` ? `'${e.value}'` : e.value;
}
function Vp(e) {
  return `${e.functionName}(${e.arguments.map((e) => Kp(e)).join(`, `)})`;
}
function Hp(e) {
  let t = `CASE`;
  e.value && (t += ` ${Kp(e.value)}`);
  for (let n of e.conditions) t += ` WHEN ${Kp(n.when)} THEN ${Kp(n.then)}`;
  return (e.else && (t += ` ELSE ${Kp(e.else)}`), (t += ` END`), t);
}
function Up(e) {
  let t = Kp(e.value);
  return `${e.operator.toUpperCase()} ${t}`;
}
function Wp(e) {
  let t = Kp(e.left),
    n = Kp(e.right);
  return `${t} ${e.operator.toUpperCase()} ${n}`;
}
function Gp(e) {
  return `CAST(${Kp(e.value)} as ${e.dataType})`;
}
function Kp(e) {
  switch (e.type) {
    case `Identifier`:
      return zp(e);
    case `LiteralValue`:
      return Bp(e);
    case `FunctionCall`:
      return Vp(e);
    case `Case`:
      return Hp(e);
    case `UnaryOperation`:
      return Up(e);
    case `BinaryOperation`:
      return Wp(e);
    case `TypeCast`:
      return Gp(e);
    case `Select`:
      return `${Zp(e)}`;
    default:
      H(e);
  }
}
function qp(e) {
  return Rf(e.data)
    ? `Collection`
    : e.alias
      ? `"${e.data.displayName}" AS "${e.alias}"`
      : `"${e.data.displayName}"`;
}
function Jp(e) {
  let t = `${Yp(e.left)} LEFT JOIN ${Yp(e.right)}`;
  return (e.constraint && (t += ` ON ${Kp(e.constraint)}`), t);
}
function Yp(e) {
  switch (e.type) {
    case `Collection`:
      return qp(e);
    case `LeftJoin`:
      return Jp(e);
    default:
      H(e);
  }
}
function Xp(e) {
  let t = ``;
  return (
    e.split(/\s+/u).forEach((e) => {
      e !== `` &&
        ([`SELECT`, `FROM`, `WHERE`, `ORDER`, `LIMIT`, `OFFSET`].includes(e)
          ? (t += `
${e}`)
          : [`AND`, `OR`].includes(e)
            ? (t += `
	${e}`)
            : (t += ` ${e}`));
    }),
    t.trim()
  );
}
function Zp(e) {
  let t = ``;
  return (
    (t += `SELECT ${e.select
      .map((e) => {
        let t = Kp(e);
        return e.alias ? `${t} AS "${e.alias}"` : t;
      })
      .join(`, `)}`),
    (t += ` FROM ${Yp(e.from)}`),
    e.where && (t += ` WHERE ${Kp(e.where)}`),
    e.orderBy &&
      (t += ` ORDER BY ${e.orderBy.map((e) => `${Kp(e)} ${e.direction ?? `asc`}`).join(`, `)}`),
    e.limit && (t += ` LIMIT ${Kp(e.limit)}`),
    e.offset && (t += ` OFFSET ${Kp(e.offset)}`),
    Xp(t)
  );
}
function Qp(e) {
  return B(e) && e.type === `Collection`;
}
function $p(e, t) {
  return Qp(t) && Pf(t.data) ? bp(t.data) : t;
}
function em(e, t) {
  let n = t?.id ?? `default`;
  return JSON.stringify(e, $p) + n;
}
function tm(e) {
  let { activeLocale: t } = ui();
  return OD.get(e, t).use();
}
function nm(e) {
  return tm({ ...e, select: [] }).length;
}
function rm(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(ft(e) || B(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function im(e) {
  let n = t(e);
  return (
    m(() => {
      n.current = e;
    }, [e]),
    li((...e) => {
      let t = n.current;
      return t(...e);
    }, [])
  );
}
function am(e, t) {
  (e.forEach((e) => clearTimeout(e)),
    e.clear(),
    t.forEach((e) => e?.(`Callback cancelled by variant change`)),
    t.clear());
}
function om() {
  return new Set();
}
function sm(e) {
  let n = Ya(om),
    r = Ya(om);
  return (
    hc(() => () => am(r, n)),
    o(() => () => am(r, n), []),
    o(() => {
      am(r, n);
    }, [e]),
    t({
      activeVariantCallback:
        (e) =>
        async (...t) =>
          new Promise((r, i) => {
            (n.add(i), e(...t).then(r));
          }).catch(() => {}),
      delay: async (e, t) => {
        (await new Promise((e) => {
          r.add(globalThis.setTimeout(() => e(!0), t));
        }),
          e());
      },
    }).current
  );
}
function cm(e, t, n) {
  return r.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function lm(e) {
  for (let [t, n] of Object.entries(e)) if (K.matchMedia(n).matches) return t;
}
function um(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && K.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function dm(e, n, r = !0) {
  let i = l(eC),
    a = Xo(),
    s = Ga(),
    c = Zn() && (!a || s),
    u = t(c ? (lm(n) ?? e) : e),
    f = t(r && i ? e : u.current),
    p = ws(),
    m = ie(),
    h = d(
      (e) => {
        if (e !== u.current || e !== f.current) {
          let t = function () {
            ((u.current = f.current = e),
              M(() => {
                p();
              }));
          };
          a
            ? t()
            : m(() => {
                t();
              });
        }
      },
      [m, p, a]
    );
  return (
    oS(() => {
      if (a) {
        if (s) {
          h(lm(n) ?? e);
          return;
        }
        h(e);
      }
    }, [e, s, a, n, h]),
    oS(() => {
      !r || i !== !0 || h(u.current);
    }, []),
    o(() => {
      if (!c || s) return;
      let e = [];
      for (let [t, r] of Object.entries(n)) {
        let n = K.matchMedia(r),
          i = (e) => {
            e.matches && h(t);
          };
        (fm(n, i), e.push([n, i]));
      }
      return () => e.forEach(([e, t]) => pm(e, t));
    }, [s, n, h, c]),
    [u.current, f.current]
  );
}
function fm(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function pm(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function mm(e) {
  setTimeout(e, 1);
}
function hm(e) {
  let t = new Set(),
    n = um(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (gm(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (L_ ? K.requestIdleCallback : mm)(() => {
    document.querySelector(kD)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (gm(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    _m(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function gm(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function _m(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function vm() {
  let e = Wt(),
    { activeLocale: t } = ui(),
    n = u(
      () =>
        gr(e, {
          currentRoutePath: e?.path,
          currentRoutePathLocalized: e?.pathLocalized,
          currentPathVariables: e?.pathVariables,
          preserveQueryParams: !1,
          relative: !1,
          siteCanonicalURL: void 0,
          localeId: t?.id,
        }),
      [e, t?.id]
    );
  return r.useCallback(
    (e) => {
      if (!e) return;
      let t = `${n}-${e}`,
        r = AD.get(t);
      if (r) return r;
      let i = C();
      return (AD.set(t, i), i);
    },
    [n]
  );
}
function ym(e, t) {
  if (e[t]) return e[t];
  if (!(t in e)) return e.default;
}
function bm(e, t) {
  if (Yo()) return;
  let n = r.useRef(!0),
    i = r.useRef(t);
  (hc((t, r) => {
    let a = t && !r;
    if (!n.current && a) {
      let t = ym(i.current, e);
      t && t();
    }
    n.current = a;
  }, []),
    r.useEffect(() => {
      if (n.current) {
        let t = ym(i.current, e);
        t && t();
      }
    }, [e]));
}
function xm(e) {
  return B(e) && jD in e && e.page !== void 0;
}
function Sm(e, n, r, i = !1) {
  let [a, s] = te(),
    l = Math.ceil(e / n),
    [f, p] = c(globalThis?.history?.state?.paginationInfo?.[r]?.currentPage ?? 1),
    m = t(f),
    h = u(() => ({ currentPage: f, totalPages: l, isLoading: a }), [f, l, a]);
  o(() => {
    ni(r, h);
  }, [r, h]);
  let g = Cu();
  return {
    paginationInfo: h,
    loadMore: d(
      async () =>
        g ||
        m.current >= l ||
        (await Rn({ priority: `user-blocking`, continueAfter: `paint` }), m.current >= l)
          ? void 0
          : ((e) => {
              e(() => {
                p((e) => {
                  let t = Math.min(e + 1, l);
                  return ((m.current = t), t);
                });
              });
            })(i ? s : M),
      [l, i]
    ),
  };
}
function Cm(e, t, n) {
  let { paginationInfo: r, loadMore: i } = Sm(nm(e), t, n, !0);
  return {
    paginatedQuery: u(() => {
      let n = t * r.currentPage;
      if (e.limit) {
        if (e.limit.type !== `LiteralValue` || typeof e.limit.value != `number`)
          throw Error(`Unexpected type for query limit`);
        n = Math.min(n, e.limit.value);
      }
      return { ...e, limit: { type: `LiteralValue`, value: n } };
    }, [e, t, r]),
    paginationInfo: r,
    loadMore: i,
  };
}
function wm(e, t) {
  return `${e}-${t}`;
}
function Tm(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (V(r !== void 0, `nextVariant should be defined`), r);
}
function Em(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function Dm(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function Om(e, t) {
  return t[e] || `framer-v-${e}`;
}
function km(e, t, n) {
  return e && n.has(e) ? e : t;
}
function Am() {
  let e = t(),
    n = t(),
    r = d(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (n.current = void 0));
    }, []);
  return (
    o(
      () => () => {
        r();
      },
      [r]
    ),
    d(
      (t) => {
        if (!document.hidden) {
          (t(), r());
          return;
        }
        if (((n.current = t), e.current)) return;
        let i = () => {
          document.hidden || (n.current?.(), r());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [r]
    )
  );
}
function jm() {
  let e = t(),
    n = t(!1),
    r = t(),
    i = l(LS);
  return (
    o(
      () => () => {
        (e.current?.(), (r.current = void 0), (e.current = void 0));
      },
      []
    ),
    d(
      (t, a) => {
        if (!a?.current || n.current) {
          t();
          return;
        }
        if (((r.current = t), e.current)) return;
        let o = !1;
        e.current = cc(i, `undefined`, a.current, null, (e) => {
          ((n.current = e.isIntersecting),
            !o &&
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), n.current && r.current?.());
              })));
        });
      },
      [i]
    )
  );
}
function Mm(e) {
  let t = Am(),
    n = jm();
  return d(
    (r, i = !1) => {
      if (I_) {
        r();
        return;
      }
      t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function Nm() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (PD = () => {
        (e(), (t = void 0));
      }));
  });
}
function Pm(e) {
  e.button === 0 && (performance.mark(`pointerdown-listener`), (ND = Nm()));
}
function Fm() {
  (performance.mark(`click-received-listener`), (ND = void 0), PD?.(), (PD = void 0));
}
function Im(e = !1) {
  o(() => {
    e &&
      (document.addEventListener(`pointerup`, Pm, !0),
      document.__proto__.addEventListener.call(document, `click`, Fm, !0));
  }, [e]);
}
function Lm({
  variant: e,
  defaultVariant: n,
  transitions: r,
  enabledGestures: i,
  cycleOrder: a = [],
  variantProps: o = {},
  variantClassNames: s = {},
  ref: c,
}) {
  let l = ws(),
    f = Cu(),
    p = Ya(() => new Set(a));
  Im(Kv().yieldOnTap);
  let m = Mm(c),
    h = t({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: km(e, n, p),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: n,
      enabledGestures: i,
      cycleOrder: a,
      transitions: r,
    }),
    g = d((e) => {
      let {
          isHovered: t,
          isPressed: n,
          isError: r,
          enabledGestures: i,
          defaultVariant: a,
        } = h.current,
        o = km(e, a, p),
        s = Dm(i?.[o], t, n, !1, r);
      return [o, s ? wm(o, s) : void 0];
    }, []),
    _ = d(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, s] = g(r);
        if (o === e && s === t) return;
        (a && (h.current.isError = !1),
          (h.current.baseVariant = o || n),
          (h.current.gestureVariant = s));
        let c = Kv().yieldOnTap && h.current.isPressedHasUpdated;
        (c &&
          ND &&
          (performance.mark(`wait-for-tap-start`),
          await ND,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          c &&
            (performance.mark(`yield-on-tap-start`),
            await Rn({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: u,
          isPressed: d,
          isHoveredHasUpdated: f,
          isPressedHasUpdated: p,
        } = h.current;
        if (u || f || d || p) {
          M(l);
          return;
        }
        m(() => M(l), i);
      },
      [g, l, m]
    ),
    v = d(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        let r = t !== h.current.isPressed,
          i = e !== h.current.isHovered;
        (e !== void 0 && (h.current.isHovered = e),
          t !== void 0 && (h.current.isPressed = t),
          n !== void 0 && (h.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = h.current;
        ((h.current.isPressedHasUpdated = r),
          (h.current.isHoveredHasUpdated = i),
          _(a, o, s, a, !1));
      },
      [_]
    ),
    y = d(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = h.current,
          o = e === MD ? Tm(r || [], i || n) : e;
        _(i, a, n, o, t, !0);
      },
      [_]
    ),
    b = d(() => {
      let { baseVariant: e } = h.current;
      ((h.current.loadedBaseVariant[e] = !0), m(() => M(l), !0));
    }, [l, m]);
  if (e !== h.current.lastVariant) {
    let [t, n] = g(e);
    ((h.current.lastVariant = t),
      (t !== h.current.baseVariant || n !== h.current.gestureVariant) &&
        ((h.current.baseVariant = t), (h.current.gestureVariant = n)));
  }
  let {
      baseVariant: x,
      gestureVariant: S,
      defaultVariant: C,
      enabledGestures: w,
      isHovered: T,
      isPressed: E,
      isError: D,
      loadedBaseVariant: O,
    } = h.current,
    k = cm(h.current.baseVariant, h.current.gestureVariant, o);
  return u(() => {
    let e = [];
    x !== C && e.push(x);
    let t = w?.[x]?.loading,
      n = !D && !f && !!t && !O[x],
      r = n ? wm(x, `loading`) : S;
    r && e.push(r);
    let i = w?.[x],
      a = { onMouseEnter: () => v({ isHovered: !0 }), onMouseLeave: () => v({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => v({ isPressed: !0 }),
          onTapCancel: () => v({ isPressed: !1 }),
          onTap: () => v({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: x,
        gestureVariant: r,
        isLoading: n,
        transition: Em(h.current.transitions, x),
        setVariant: y,
        setGestureState: v,
        clearLoadingGesture: b,
        addVariantProps: k,
        gestureHandlers: a,
        classNames: ol(Om(x, s), Dm(i, T, E, n, D)),
      }
    );
  }, [x, S, T, E, O, k, y, C, w, v, b, s]);
}
function Rm(e, { scopeId: t, nodeId: n, override: i, inComponentSlot: a }) {
  if (!tu()) return i(e);
  let o = zm(e, i),
    s = !1;
  function c(r, i) {
    let c = iu(),
      { disableCustomCode: l } = Kv();
    if (l) return y(e, { ...r, ref: i });
    if (fu(t, c?.scopeId, c?.level, a ?? !1))
      return o.status === `success`
        ? y(by.Provider, {
            value: n,
            children: y(nu, {
              getErrorMessage: lu.bind(null, t, n),
              fallback: y(e, { ...r, ref: i }),
              children: y(o.Component, { ...r, ref: i }),
            }),
          })
        : ((s ||= (eu(o.error), eu(lu(t, n)), $l(o.error), !0)), y(e, { ...r, ref: i }));
    if (o.status === `success`)
      return y(by.Provider, { value: n, children: y(o.Component, { ...r, ref: i }) });
    throw o.error;
  }
  return r.forwardRef(c);
}
function zm(e, t) {
  try {
    return { status: `success`, Component: t(e) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Bm(e) {
  let t = [];
  return (
    i.forEach(e, (e) => {
      x(e) && e.type === s ? t.push(...Bm(e.props.children)) : e && t.push(e);
    }),
    t
  );
}
function Vm(e, t, n) {
  let r = Math.floor(e / n),
    i = r * n,
    a = 0;
  for (let n = 0; n < t.length; n++) {
    let { end: r } = t[n];
    if (((a = n), r + i > e)) break;
  }
  return a + r * t.length;
}
function Hm(e, t, n, r) {
  if (t.length === 0) return 0;
  let i = t[t.length - 1].end + n,
    a = r ?? e + (t[0]?.end ?? 0),
    o = Vm(e, t, i) + 1,
    s = 0,
    c = !1;
  for (; !c; ) {
    let { start: e, end: n } = t[ne(0, t.length, o)],
      r = Math.floor(o / t.length) * i;
    ((s = e + r), n + r > a ? (c = !0) : o++);
  }
  return s;
}
function Um(e, t, n, r, i) {
  if (t.length === 0) return 0;
  let a = t[t.length - 1].end + n,
    o = r ?? e - (i ?? 0),
    s = Vm(e, t, a),
    c = e,
    l = !1;
  for (; !l; ) {
    let { start: r, end: u } = t[ne(0, t.length, s)],
      d = u - r,
      f = r + Math.floor(s / t.length) * a;
    o <= f + n || f >= e
      ? ((c = f), s--)
      : o <= f
        ? ((c = f), (l = !0))
        : (((i && d > i) || (c === e && o >= f)) && (c = f), (l = !0));
  }
  return c;
}
function Wm() {
  let e = l(FD);
  return (ih(!!e, `useTicker must be used within a Ticker component`), e);
}
function Gm() {
  let e = l(ID);
  return (ih(!!e, `useTickerItem must be used within a TickerItem`), e);
}
function Km(e, t) {
  return (t?.offsetWidth ?? h.innerWidth) - (e.offsetLeft + e.offsetWidth);
}
function qm(e, t) {
  return e === `y` ? zD : t === `ltr` ? RD : BD;
}
function Jm({
  children: e,
  offset: t,
  axis: n,
  listSize: r = 0,
  numItems: i = 0,
  itemIndex: a,
  cloneIndex: o,
  bounds: s,
  alignItems: c,
  reproject: l = !0,
  size: u = `auto`,
  safeMargin: d,
}) {
  let { start: f, end: p } = s,
    { visibleLength: m, direction: h, inset: g } = Wm(),
    { sign: _ } = qm(n, h),
    v = Ee(() => {
      if (!l) return 0;
      let e = t.get();
      if ((!f && !p) || !r) return 0;
      if (e * _ + s.end <= -g - d) return r * _;
      if (d > 0) {
        let t = m - d - g;
        if (e * _ + s.start >= t) return -r * _;
      }
      return 0;
    }),
    b = Ee(() => {
      let e = t.get(),
        n = v.get();
      return (!f && !p) || !r ? 0 : e * _ + f + n * _;
    }),
    x =
      o === void 0
        ? { "aria-hidden": !1, "aria-posinset": a + 1, "aria-setsize": i }
        : { "aria-hidden": !0 },
    S = u === `fill`,
    C = c === `stretch` ? `100%` : `fit-content`,
    w = {
      className: o === void 0 ? `ticker-item` : `clone-item`,
      style: {
        flexGrow: 0,
        flexShrink: 0,
        position: `relative`,
        flexBasis: u === `fill` ? `100%` : void 0,
        display: S ? `grid` : void 0,
        gridTemplateColumns: S ? `1fr` : void 0,
        gridTemplateRows: S ? `1fr` : void 0,
        minWidth: S ? 0 : void 0,
        minHeight: S ? 0 : void 0,
        height: n === `x` ? C : void 0,
        width: n === `y` ? C : void 0,
        x: n === `x` ? v : 0,
        y: n === `y` ? v : 0,
      },
      ...x,
    };
  return y(ID.Provider, {
    value: { start: f, end: p, offset: b, projection: v, itemIndex: a, cloneIndex: o, props: w },
    children: u === `manual` ? e : y(Ym, { children: e }),
  });
}
function Ym({ children: e }) {
  let { props: t } = Gm();
  return y(P.li, { ...t, children: e });
}
function Xm(e, n, r, i, a) {
  let s = t(!1);
  o(() => {
    let t = e.current;
    if (!t) return;
    let o = !1,
      c = new AbortController(),
      l = { signal: c.signal },
      u = { ...l, capture: !0 },
      d = n === `x` ? `scrollLeft` : `scrollTop`,
      f = n === `x` ? `offsetLeft` : `offsetTop`,
      p = n === `x` ? `ArrowLeft` : `ArrowUp`,
      m = n === `x` ? `ArrowRight` : `ArrowDown`,
      g = [],
      _ = 0,
      v = () => {
        let e = g[_];
        e &&
          (e.focus({ preventScroll: !0 }),
          r.set(-e[f]),
          (t[d] = 0),
          Fe.render(() => {
            t[d] = 0;
          }));
      },
      y = (e) => {
        if (e.key === `Tab`) {
          (e.preventDefault(), S());
          let n = Array.from(
            document.querySelectorAll(
              `a, button, input, textarea, select, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]`
            )
          ).filter(Qm);
          n.sort(Zm);
          let r = n[e.shiftKey ? 0 : n.length - 1],
            i = e.shiftKey ? n.length - 1 : 0;
          if (t.contains(r)) {
            n[i].focus();
            return;
          } else {
            let r = n.indexOf(g[_]),
              i = e.shiftKey ? -1 : 1;
            for (let e = r; e < n.length && e >= 0; e += i) {
              let r = n[e];
              if (!t.contains(r)) {
                r.focus();
                return;
              }
            }
          }
          return;
        } else e.key === p ? _-- : e.key === m && _++;
        ((_ = ne(0, g.length, _)), v());
      },
      b = () => {
        s.current ||
          ((g = Array.from(
            t.querySelectorAll(
              `.ticker-item a, .ticker-item button, .ticker-item input, .ticker-item textarea, .ticker-item select, .ticker-item [tabindex]:not([tabindex="-1"]), .ticker-item [contenteditable="true"]`
            )
          ).filter(Qm)),
          (_ = 0),
          g.length &&
            (a(!0),
            (s.current = !0),
            v(),
            h.addEventListener(`focus`, x, u),
            h.addEventListener(`blur`, x, u),
            t.addEventListener(`keydown`, y, l)));
      },
      x = (e) => {
        (!e.target || !(e.target instanceof HTMLElement) || !t.contains(e.target)) && S();
      },
      S = () => {
        s.current &&
          ((s.current = !1),
          a(!1),
          i.set(r.get()),
          h.removeEventListener(`focus`, x),
          h.removeEventListener(`blur`, x),
          t.removeEventListener(`keydown`, y));
      },
      C = (e) => {
        let { target: t } = e;
        Qm(t) && (s.current || b());
      },
      w = () => {
        o || ((o = !0), t.addEventListener(`focus`, C, u), h.addEventListener(`pointermove`, T, l));
      },
      T = () => {
        o &&
          ((o = !1),
          t.removeEventListener(`focus`, C, !0),
          h.removeEventListener(`pointermove`, T, l));
      };
    return (
      h.addEventListener(`keydown`, w, l),
      t.addEventListener(
        `pointerdown`,
        (e) => {
          let t = e.target.closest(`[aria-hidden="true"]`);
          t && t.removeAttribute(`aria-hidden`);
        },
        l
      ),
      t.addEventListener(
        `scroll`,
        () => {
          ((t.scrollLeft = 0), (t.scrollTop = 0));
        },
        l
      ),
      () => {
        (c.abort(), S());
      }
    );
  }, []);
}
function Zm(e, t) {
  return e.tabIndex >= 1 && t.tabIndex >= 1
    ? e.tabIndex - t.tabIndex
    : e.tabIndex >= 1 && t.tabIndex <= 0
      ? -1
      : +(t.tabIndex >= 1 && e.tabIndex <= 0);
}
function Qm(e) {
  return e instanceof HTMLElement;
}
function $m(e) {
  return e.end - e.start;
}
function eh(e) {
  return e[e.length - 1].end - e[0].start;
}
function th(e, t, n) {
  let r = eh(t),
    i = Math.max(...t.map($m)),
    a = 0,
    o = 0;
  for (; o < e; ) ((o = (r + n) * (a + 1) - i), a++);
  return Math.max(a - 1, 0);
}
function nh(
  {
    items: e,
    velocity: n = 50,
    hoverFactor: r = 1,
    gap: i = 10,
    axis: a = `x`,
    align: o = `center`,
    offset: s,
    isStatic: l = !1,
    itemSize: f = `auto`,
    overflow: p = !1,
    loop: m = !0,
    children: g,
    as: _ = `div`,
    snap: v,
    safeMargin: b = 0,
    fade: x = 0,
    fadeTransition: S,
    pageTransition: C,
    ...w
  },
  T
) {
  let E = t(null),
    D = pe(T, E),
    O = t(null),
    [k, A] = c({
      direction: `ltr`,
      visibleLength: 0,
      inset: 0,
      totalItemLength: 0,
      containerLength: 0,
      itemPositions: [],
      isMeasured: !1,
      maxInset: null,
    }),
    j = VD[o] || o,
    { sign: M } = qm(a, k.direction);
  if (l) {
    let t = le(0);
    return y(FD.Provider, {
      value: { ...k, gap: i, clampOffset: be, offset: t, renderedOffset: t },
      children: y(rh, {
        containerProps: w,
        containerRef: D,
        children: g,
        gap: i,
        axis: a,
        alignItems: j,
        offset: t,
        renderedOffset: t,
        items: e,
        itemSize: f,
        state: k,
        overflow: p,
        safeMargin: b,
        isStatic: !0,
        as: _,
        fade: x,
        sign: M,
      }),
    });
  }
  let [ee, te] = c(!1),
    N = le(1),
    re = le(0);
  s ??= re;
  let ie = Ee(() =>
      k.direction === `rtl` && a === `x`
        ? ne(k.totalItemLength + i + k.inset, k.inset, s.get())
        : ne(-k.totalItemLength - i - k.inset, -k.inset, s.get())
    ),
    P = le(0),
    oe = ee ? P : m ? ie : s,
    se = ve(E, { margin: `100px` }),
    ce = Ce(),
    de = se && ce,
    me = fe(),
    he = () => {
      if (!E.current || !O.current) return;
      let e = h.getComputedStyle(E.current).direction,
        { measureItem: t, lengthProp: n, viewportLengthProp: r, getCumulativeInset: i } = qm(a, e),
        o = a === `x` ? `paddingLeft` : `paddingTop`,
        s = a === `x` ? `paddingRight` : `paddingBottom`,
        c = E.current,
        l = O.current.querySelectorAll(`.ticker-item`);
      if (!l.length) return;
      let u = !1,
        d = [];
      for (let e = 0; e < l.length; e++) {
        let n = t(l[e], c);
        d.push(n);
        let r = k.itemPositions[e];
        (!r || n.start !== r.start || n.end !== r.end) && (u = !0);
      }
      let f = Math.min(c[n], h[r]),
        g = p ? h[r] : f;
      b > 0 && (g += b * 2);
      let _ = eh(d),
        v = h.getComputedStyle(c),
        y = parseInt(v[o] ?? 0),
        x = parseInt(v[s] ?? 0),
        S = p ? i(l[0]) : y,
        C = m === !1 ? Math.max(0, _ - f + y + x) : null;
      (g !== k.visibleLength ||
        _ !== k.totalItemLength ||
        S !== k.inset ||
        k.itemPositions.length !== d.length ||
        u) &&
        A({
          direction: e,
          visibleLength: g,
          itemPositions: d,
          totalItemLength: _,
          inset: S,
          containerLength: f,
          maxInset: C,
          isMeasured: !0,
        });
    };
  Se(() => {
    if (!de || !E.current) return;
    he();
    let e = p ? ae(he) : void 0,
      t = ae(E.current, he);
    return () => {
      (e?.(), t());
    };
  }, [e, de, p]);
  let ge = k.totalItemLength > 0;
  ue(
    ge && de && s === re && !me
      ? (e, t) => {
          let r = (t / 1e3) * (n * M * N.get());
          s.set(s.get() - r);
        }
      : be
  );
  let F = u(() => (!ge || !k.visibleLength ? 0 : th(k.visibleLength, k.itemPositions, i)), [ge, k]),
    _e = k.totalItemLength === 0 ? 0 : (k.totalItemLength + i) * (F + 1),
    ye = [];
  if (m)
    for (let t = 0; t < F; t++) {
      let n = [];
      e.forEach((r, o) => {
        let s = k.itemPositions[o],
          c = (k.totalItemLength + i) * (t + 1),
          l = s ? { start: s.start + c, end: s.end + c } : UD;
        n.push(
          y(
            Jm,
            {
              offset: oe,
              axis: a,
              listSize: _e,
              itemIndex: o,
              cloneIndex: o,
              bounds: l,
              alignItems: j,
              size: f,
              safeMargin: b,
              numItems: e.length,
              children: r,
            },
            `clone-${t}-${o}`
          )
        );
      });
      let r = `ticker-group-${t}`;
      ye.push(y(Xe, { id: r, children: n }, r));
    }
  Xm(E, a, P, s, te);
  let xe = d((e) => (k.maxInset === null ? e : Ie(-k.maxInset, 0, e)), [k.maxInset]);
  return y(FD.Provider, {
    value: { ...k, gap: i, clampOffset: xe, offset: s, renderedOffset: oe },
    children: y(rh, {
      containerProps: w,
      children: g,
      containerRef: D,
      listRef: O,
      gap: i,
      axis: a,
      alignItems: j,
      isMeasured: ge,
      isInView: de,
      offset: s,
      renderedOffset: oe,
      items: e,
      itemSize: f,
      clonedItems: ye,
      clampOffset: xe,
      snap: v,
      safeMargin: b,
      onPointerEnter: () => {
        Pe(N, r);
      },
      onPointerLeave: () => {
        Pe(N, 1);
      },
      totalListSize: _e,
      state: k,
      overflow: p,
      loop: m,
      as: _,
      fade: x,
      sign: M,
      fadeTransition: S,
      pageTransition: C,
    }),
  });
}
function rh({
  children: e,
  containerProps: n,
  containerRef: r,
  listRef: i,
  gap: a,
  axis: o,
  alignItems: s,
  isMeasured: c,
  isInView: l,
  isStatic: d,
  items: f,
  offset: p,
  clonedItems: m,
  clampOffset: h,
  renderedOffset: g,
  onPointerEnter: _,
  onPointerLeave: v,
  totalListSize: b,
  itemSize: x,
  overflow: S,
  state: C,
  safeMargin: w,
  snap: T,
  loop: E,
  as: O,
  fade: k,
  sign: j,
  fadeTransition: M = KD,
  pageTransition: ee,
}) {
  let te = u(() => P.create(O), [O]),
    N = {},
    { maxInset: ne } = C;
  ne !== null &&
    (N =
      o === `x`
        ? j > 0
          ? { left: ne * -1, right: 0 }
          : { right: ne, left: 0 }
        : { top: ne * -1, bottom: 0 });
  let {
      drag: re,
      _dragX: ie,
      _dragY: ae,
      dragMomentum: oe = !1,
      onDragEnd: se,
      onPointerDown: ce,
      ...ue
    } = n,
    de = o === `x` ? ie : ae,
    fe = t(null),
    pe = () => {
      fe.current &&= (fe.current.stop(), null);
    };
  !se &&
    re &&
    de &&
    ((ce = () => {
      (de.jump(p.get()), pe());
    }),
    (se = (e, { velocity: t }) => {
      let n = p.get();
      (pe(),
        Fe.postRender(() => {
          let e = n + t[o] * (T ? 0.3 : 0.8);
          if (T)
            if (t[o] < 0) e = -Hm(-n, C.itemPositions, a, -e);
            else if (t[o] > 0) e = -Um(-n, C.itemPositions, a, -e, C.containerLength);
            else {
              let t = -Hm(-n, C.itemPositions, a, -n),
                r = -Um(-n, C.itemPositions, a, -n, C.containerLength);
              e = Math.abs(n - t) < Math.abs(n - r) ? t : r;
            }
          let r = E
            ? {}
            : j > 0
              ? { max: 0, min: N[o === `x` ? `left` : `top`] }
              : { min: 0, max: N.right };
          fe.current = Pe(
            de,
            h(e * j) * j,
            T
              ? ee
              : {
                  type: `inertia`,
                  velocity: t[o],
                  modifyTarget: () => e,
                  bounceDamping: 40,
                  bounceStiffness: 400,
                  ...r,
                }
          );
        }));
    }));
  let me = le(+!E),
    he = le(0),
    ge = qm(o, C.direction),
    F = typeof k == `number` ? `px` : ``,
    _e = Ee(
      () =>
        `linear-gradient(to ${ge.direction}, rgba(0,0,0,${me.get()}) 0px, black ${k}${F}, black calc(100% - ${k}${F}), rgba(0,0,0,${he.get()}) 100%)`
    ),
    ve = k ? { maskImage: _e, WebkitMaskImage: _e } : {},
    ye = t({ start: !0, end: !1 });
  return (
    xe(g, `change`, (e) => {
      if (ne === null) return;
      let t = ne * -1;
      ((e *= j),
        e < 0
          ? ye.current.start && (Pe(me, 0, M), (ye.current.start = !1))
          : ye.current.start || (Pe(me, 1, M), (ye.current.start = !0)),
        e > t
          ? ye.current.end && (Pe(he, 0, M), (ye.current.end = !1))
          : ye.current.end || (Pe(he, 1, M), (ye.current.end = !0)));
    }),
    D(A, {
      children: [
        y(te, {
          ...ue,
          ref: r,
          style: {
            overflowX: !S && o === `x` ? `clip` : void 0,
            overflowY: !S && o === `y` ? `clip` : void 0,
            ...WD,
            ...n.style,
            ...ve,
          },
          onPointerEnter: _,
          onPointerLeave: v,
          drag: re,
          _dragX: ie,
          _dragY: ae,
          dragConstraints: N,
          dragMomentum: oe,
          onPointerDown: ce,
          onDragEnd: se,
          children: D(P.ul, {
            ref: i,
            style: {
              ...GD,
              flexDirection: o === `x` ? `row` : `column`,
              gap: `${a}px`,
              x: o === `x` ? g : 0,
              y: o === `y` ? g : 0,
              opacity: c || d ? 1 : 0,
              alignItems: s,
              willChange: c && l ? `transform` : void 0,
              width: `100%`,
              height: `100%`,
              maxHeight: `100%`,
              maxWidth: `100%`,
            },
            children: [
              f.map((e, t) =>
                y(
                  Jm,
                  {
                    axis: o,
                    offset: g,
                    listSize: b,
                    itemIndex: t,
                    bounds: C.itemPositions[t] ?? UD,
                    alignItems: s,
                    size: x,
                    reproject: E,
                    safeMargin: w,
                    numItems: f.length,
                    children: e,
                  },
                  `original-` + t
                )
              ),
              m || null,
            ],
          }),
        }),
        ` `,
        e,
      ],
    })
  );
}
function ih(e, t) {
  if (!e) throw Error(t);
}
function ah(e, t) {
  if (U(e)) return e;
  if (!R(e)) return;
  let n = e.split(` `),
    r = n[0],
    i = n[1] ?? n[0];
  if (t === `x` && i) return oh(parseInt(i));
  if (t === `y` && r) return oh(parseInt(r));
}
function oh(e) {
  return Number.isNaN(e) ? void 0 : e;
}
function sh(e, t, n) {
  let r = [],
    i = jl(e, t, (e) => r.unshift(e, e));
  if (n) {
    let e = i[i.length - 1];
    if (!z(e)) return eO;
    (i.push(e + 1), r.push(-1));
  }
  let a = i[0];
  return z(a)
    ? a <= 1
      ? { inputRange: i, outputRange: r }
      : { inputRange: [0, Math.max(a - 1, 0), ...i], outputRange: [-1, -1, ...r] }
    : eO;
}
function ch(e) {
  return e.weight !== void 0 && e.style !== void 0;
}
function lh(e, t) {
  let n = t === `normal` ? `Regular` : `Italic`;
  return e === 400 ? n : t === `normal` ? `${lO[e]}` : `${lO[e]} ${n}`;
}
function uh() {
  return h === void 0 ? {} : dO || ((dO = dh()), dO);
}
function dh() {
  let e = h.location,
    t = h?.bootstrap?.services;
  if (t) return t;
  let n;
  try {
    if (((n = h.top.location.origin), (t = h.top?.bootstrap?.services), t)) return t;
  } catch {}
  if (n && n !== e.origin) throw Error(`Unexpectedly embedded by ${n} (expected ${e.origin})`);
  if (e.origin.endsWith(`framer.com`) || e.origin.endsWith(`framer.dev`))
    throw Error(`ServiceMap data was not provided in document`);
  try {
    let n =
      new URLSearchParams(e.search).get(`services`) ||
      new URLSearchParams(e.hash.substring(1)).get(`services`);
    n && (t = JSON.parse(n));
  } catch {}
  if (t && typeof t == `object` && t.api) return t;
  throw Error(`ServiceMap requested but not available`);
}
function fh(e) {
  return e.key + e.extension;
}
function ph(e) {
  return `${uh().userContent}/assets/${e}`;
}
function mh(e) {
  return ph(fh(e));
}
function hh(e, t) {
  return t ? `${e} ${fO}` : e;
}
function gh(e, t) {
  switch (t) {
    case `custom`:
      throw Error(`Custom fonts are not supported`);
    default:
      return hh(e.name, e.isVariable);
  }
}
function _h(e) {
  return !!(e && Array.isArray(e));
}
function vh(e) {
  if (!e || !Array.isArray(e)) return;
  let t = [];
  for (let n of e)
    bh(n) &&
      t.push({
        tag: n.tag,
        name: n.name,
        minValue: n.minValue,
        maxValue: n.maxValue,
        defaultValue: n.defaultValue,
      });
  return t;
}
function yh(e) {
  return !(
    typeof e != `object` ||
    !e ||
    !(`tag` in e) ||
    typeof e.tag != `string` ||
    (`coverage` in e && e.coverage !== void 0 && !Array.isArray(e.coverage))
  );
}
function bh(e) {
  return !(
    typeof e != `object` ||
    !e ||
    !(`tag` in e) ||
    typeof e.tag != `string` ||
    (`name` in e && typeof e.name != `string`) ||
    !(`minValue` in e) ||
    typeof e.minValue != `number` ||
    !(`maxValue` in e) ||
    typeof e.maxValue != `number` ||
    !(`defaultValue` in e) ||
    typeof e.defaultValue != `number`
  );
}
function xh(e) {
  return hO[Ch(e)];
}
function Sh(e, t) {
  let n = e?.find((e) => e.tag === `wght`)?.defaultValue;
  return n !== void 0 && n >= 1 && n <= 1e3 ? n : (t ?? xh(`variable`) ?? 500);
}
function Ch(e) {
  return e.toLowerCase().replace(/\s+/gu, `-`);
}
function wh(e) {
  return (
    (e = e.toLowerCase()),
    e.includes(`italic`) || e.includes(`oblique`) || e.includes(`slanted`) ? `italic` : `normal`
  );
}
function Th(e, t) {
  return { ...Eh(e, t), ...Dh(e, t) };
}
function Eh(e, t) {
  if (t.length === 0)
    return { variantBold: void 0, variantBoldItalic: void 0, variantItalic: void 0 };
  let { weight: n, style: r } = e,
    i = new Map(),
    a = new Map();
  for (let r of t)
    r.isVariable === e.isVariable &&
      (i.set(`${r.weight}-${r.style}`, r),
      !(r.weight <= n) && (a.has(r.style) || a.set(r.style, r)));
  let o = a.get(r),
    s = a.get(`italic`),
    c = e.weight;
  c <= 300
    ? ((o = i.get(`400-${r}`) ?? o), (s = i.get(`400-italic`) ?? s))
    : c <= 500
      ? ((o = i.get(`700-${r}`) ?? o), (s = i.get(`700-italic`) ?? s))
      : ((o = i.get(`900-${r}`) ?? o), (s = i.get(`900-italic`) ?? s));
  let l = i.get(`${n}-italic`);
  return { variantBold: o, variantItalic: l, variantBoldItalic: s };
}
function Dh(e, t) {
  if (t.length === 0) return { variantVariable: void 0, variantVariableItalic: void 0 };
  let n, r, i, a;
  for (let o of t) {
    if (!o.isVariable) continue;
    let t = o.weight === e.weight,
      s = o.weight === 400;
    o.style === `normal`
      ? t
        ? (n = o)
        : s
          ? (i = o)
          : (i ||= o)
      : o.style === `italic` && (t ? (r = o) : s ? (a = o) : (a ||= o));
  }
  return { variantVariable: n ?? i, variantVariableItalic: r ?? a };
}
function Oh(e) {
  return !!e.variationAxes;
}
function kh(e) {
  return Ah(e) || jh(e);
}
function Ah(e) {
  return e.startsWith(vO);
}
function jh(e) {
  return e.startsWith(_O);
}
function Mh(e, t) {
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    if (r) {
      if (r.owner !== t.owner && r.file === t.file)
        return { existingFont: r, index: n, projectDuplicate: !0 };
      if (r && r.selector === t.selector)
        return { existingFont: r, index: n, projectDuplicate: !1 };
    }
  }
}
function Nh(e) {
  let { font: t } = e,
    n = t.fontFamily,
    r = Array.isArray(t.variationAxes);
  if (r && n.toLowerCase().includes(`variable`)) return n;
  let i = r ? fO : t.fontSubFamily.trim();
  return i === `` ? n : `${n} ${i}`;
}
function Ph({ fontFamily: e, fontSubFamily: t, variationAxes: n, faceDescriptors: r }) {
  let i = t.trim() || `Regular`,
    a = i.toLocaleLowerCase().includes(`variable`),
    o = vh(n) && !a ? `Variable ${i}` : i,
    s = `normal`,
    c = 400;
  return (
    r && ((c = r.weight), (s = r.italic || r.oblique ? `italic` : `normal`)),
    { family: e, variant: o, weight: c, style: s }
  );
}
function Fh(e) {
  if (!(!e.weight || !e.style))
    return { weight: e.weight, style: e.style, isVariable: Oh(e), selector: e.selector };
}
function Ih(e) {
  let t = e.fonts.map((e) => Fh(e)).filter((e) => e !== void 0);
  for (let n of e.fonts) {
    let e = Fh(n);
    if (!e) continue;
    let r = Th(e, t);
    ((n.selectorVariable = r.variantVariable?.selector),
      (n.selectorVariableItalic = r.variantVariableItalic?.selector),
      (n.selectorBold = r.variantBold?.selector),
      (n.selectorBoldItalic = r.variantBoldItalic?.selector),
      (n.selectorItalic = r.variantItalic?.selector));
  }
}
function Lh(e) {
  return e.ownerTypes.includes(`team`) ? `team` : `project`;
}
function Rh(e, t, n) {
  let r = e.get(t);
  r || ((r = new Map()), e.set(t, r));
  let i = r.get(n);
  return (i || ((i = { fonts: [] }), r.set(n, i)), i);
}
function zh(e, t) {
  return Array.from(e.entries())
    .sort(([e], [t]) => e.localeCompare(t))
    .map(([e, n]) => ({
      family: e,
      variants: Array.from(n.entries())
        .sort(([e], [t]) => e.localeCompare(t))
        .map(([, e]) => ({
          fonts: e.fonts.map((e) => ({
            ...e,
            selected:
              e.font.assetKey && e.font.owner ? t.has(`${e.font.assetKey}:${e.font.owner}`) : !1,
          })),
        })),
    }));
}
async function Bh(e) {
  switch (e) {
    case `google`:
      return (await import(`./google-FGWL63I4.CgGyHVDp.mjs`)).default;
    case `fontshare`:
      return (await import(`./fontshare-NODQXKXY.CjCmvCKY.mjs`)).default;
    default:
      throw Error(`Unknown font source: ${e}`);
  }
}
async function Vh(e) {
  switch (e) {
    case `google`:
      return (await import(`./google-H6ASLDWC.C2Ym7oQj.mjs`)).default;
    case `fontshare`:
      return (await import(`./fontshare-N6VWZXGT.CuFl42Lb.mjs`)).default;
    case `framer`:
      return (await import(`./framer-font-6VJIZ2IU.BV4yRwNx.mjs`)).default;
    default:
      throw Error(`Unknown font source: ${e}`);
  }
}
function Hh(e) {
  return e
    .split(`,`)
    .map((e) => e.trim().toLowerCase())
    .filter(Uh);
}
function Uh(e) {
  return bO.includes(e);
}
function Wh(e) {
  let t = {
      serif: `serif`,
      sans: `sans-serif`,
      slab: `slab`,
      display: `display`,
      handwritten: `handwriting`,
      script: `handwriting`,
    },
    n = Hh(e)[0];
  return n && t[n];
}
function Gh(e) {
  let t = {
    serif: `serif`,
    "sans-serif": `sans-serif`,
    display: `display`,
    handwriting: `handwriting`,
    monospace: `monospace`,
  };
  if (e) return t[e];
}
function Kh(e, t) {
  return e.reduce((e, n) => ((e[t(n)] = n), e), {});
}
function qh(e, t, n, r) {
  return `${e}-${t}-${n}-${r}`;
}
function Jh(e, t, n) {
  return `${e}-${t}-${n}`;
}
async function Yh(e, t, n = 0) {
  let { family: r, url: i, stretch: a, unicodeRange: o } = e,
    s = e.weight,
    c = e.style || `normal`,
    l = qh(r, c, s, i);
  if (!IO.has(l) || n > 0) {
    let u = new FontFace(r, `url(${i})`, {
        weight: R(s) ? s : s?.toString(),
        style: c,
        stretch: a,
        unicodeRange: o,
      }),
      d = u
        .load()
        .then(() => (t.fonts.add(u), RO.set(l, { fontFace: u, doc: t }), Xh(r, c, s)))
        .catch((l) => {
          if (l.name !== `NetworkError`) throw l;
          if (n < PO) return Yh(e, t, n + 1);
          throw new FO(
            `Font loading failed after ${n} retries due to network error: ${JSON.stringify({ family: r, style: c, weight: s, url: i, stretch: a, unicodeRange: o })}`
          );
        });
    IO.set(l, d);
  }
  await IO.get(l);
}
async function Xh(e, t, n) {
  let r = Jh(e, t, n);
  if (!LO.has(r)) {
    let i = new MO.default(e, { style: t, weight: n }).load(null, NO);
    LO.set(r, i);
  }
  try {
    await LO.get(r);
  } catch {
    throw new FO(
      `Failed to check if font is ready (${NO}ms timeout exceeded): ${JSON.stringify({ family: e, style: t, weight: n })}`
    );
  }
}
function Zh(e) {
  let t = e.style || `normal`,
    { family: n, url: r, weight: i } = e,
    a = qh(n, t, i, r),
    o = RO.get(a);
  (o && (o.doc.fonts.delete(o.fontFace), RO.delete(a)), IO.delete(a), LO.delete(Jh(n, t, i)));
}
function Qh(e) {
  try {
    if (e === `framer`) return $h(BO) ? BO : void 0;
    {
      let t = (async () => {
        switch (e) {
          case `google`:
            return (await import(`./google-NDSGZUS3.dOlWbCKa.mjs`)).default;
          case `fontshare`:
            return (await import(`./fontshare-32OC4HMY.DwUZJPwH.mjs`)).default;
          default:
            H(e);
        }
      })();
      return $h(t) ? t : void 0;
    }
  } catch (e) {
    console.error(e);
    return;
  }
}
function $h(e) {
  return B(e) && Object.values(e).every(tg);
}
function eg(e) {
  return B(e) && R(e.tag);
}
function tg(e) {
  return Array.isArray(e) && e.every(eg);
}
function ng(e, t, n, i = UO) {
  let [a, o] = r.useState(e),
    [s, c] = r.useState(e);
  return (
    t && e !== s && (c(e), o(e)),
    [
      a,
      o,
      r.useCallback(
        (e) => {
          Di(e) ||
            (t && o(i(e)),
            n &&
              r.startTransition(() => {
                n(e);
              }));
        },
        [i, n, t]
      ),
    ]
  );
}
function rg(e, t) {
  return !e || t !== `date` ? e : e.includes(`T`) ? e.split(`T`)[0] : e;
}
function ig() {
  return y(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: y(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
    }),
  });
}
function ag(e, t = !0) {
  let [n, r] = c(e);
  return (n !== t && n !== e && r(e), n);
}
function og(e) {
  return e === void 0 ? `__undefined__` : z(e) ? String(e) : e === `` ? `__empty__` : e;
}
function sg(e, t) {
  o(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (h.addEventListener(`keyup`, n), () => h.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function cg(e, t, n, r) {
  let i = h.innerHeight - r,
    a = Math.min(h.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function lg(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new h.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function ug() {
  return document.getElementById(Fw) ?? document.getElementById(Pw) ?? document.body;
}
function dg(e, t) {
  return z(e) ? e : (t ?? 0);
}
function fg(e) {
  return dg(e?.paddingTop, e?.padding) + dg(e?.paddingBottom, e?.padding);
}
function pg(e) {
  return dg(e?.paddingLeft, e?.padding) + dg(e?.paddingRight, e?.padding);
}
function mg(e, t) {
  if (!e || !t || !t.src) return t;
  let n = new URL(t.src);
  return (
    n.searchParams.delete(`scale-down-to`),
    n.searchParams.delete(`lossless`),
    {
      ...t,
      sizes: `min(100vw, ${e.maxWidth - pg(e)}px)`,
      srcSet: ns(t.nodeFixedSize, t, t.src).srcSet,
    }
  );
}
function hg(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in fk)) continue;
    let n = fk[t],
      r = e[t];
    if (!(!z(n) || !z(r)) && n !== r) return !0;
  }
  return !1;
}
function gg(e) {
  let t = _e.get(e.current);
  if (!t) return !1;
  if (hg(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if (hg(e.latestValues)) return !0;
  return !1;
}
function _g(e) {
  return g(function ({ lightbox: n, lightboxClassName: r, onClick: i, ...a }, f) {
    let p = l(Oe),
      m = l(YD),
      h = !!m,
      g = t(null),
      _ = f ?? g,
      b = t(),
      x = u(() => mg(n, a.background), [n, a.background]),
      [S, C] = c(!1),
      [T, E] = c(),
      O = d(() => {
        if (n) {
          if (S) {
            M(() => {
              C(!0);
            });
            return;
          }
          Fe.read(() => {
            if (!_.current) return;
            let e = getComputedStyle(_.current),
              t =
                _.current.getAttribute(`data-border`) === `true`
                  ? getComputedStyle(_.current, `::after`)
                  : void 0,
              r = _.current.offsetWidth ?? 1,
              i = _.current.offsetHeight ?? 1,
              a = gg(_) || h ? { duration: 0 } : n.transition;
            M(() => {
              (E({
                borderRadius: e.borderRadius,
                aspectRatio: r / (i || 1),
                borderTop: t?.borderTopWidth,
                borderRight: t?.borderRightWidth,
                borderBottom: t?.borderBottomWidth,
                borderLeft: t?.borderLeftWidth,
                borderStyle: t?.borderStyle,
                borderColor: t?.borderColor,
                transition: a,
                imageRendering: e.imageRendering,
                filter: e.filter,
              }),
                C(!0),
                m?.stop());
            });
          });
        }
      }, [n, S, _, m?.stop, h]),
      k = T?.aspectRatio ?? 1,
      j = im(() => {
        if (!n || !x || !x.src) return;
        let e = b.current?.[x.src];
        if (e) return e;
        let t = cg(k, n.maxWidth, pg(n), fg(n)),
          r = lg(x, { width: t, height: t * k });
        return ((b.current = { [x.src]: r }), r);
      }),
      ee = d(
        async (e) => {
          (i?.(e), !(S || !n || !x) && (await j(), O()));
        },
        [i, O, S, x, n, j]
      ),
      te = d((e) => {
        (e?.stopPropagation(),
          M(() => {
            C(!1);
          }));
      }, []);
    (sg(S, te),
      o(() => {
        if (!n) return;
        let e;
        function t() {
          e = setTimeout(() => {
            j();
          }, 50);
        }
        function r() {
          clearTimeout(e);
        }
        let i = _.current;
        return (
          i?.addEventListener(`mouseenter`, t),
          i?.addEventListener(`mouseleave`, r),
          i?.addEventListener(`pointerdown`, j),
          () => {
            (r(),
              i?.removeEventListener(`mouseenter`, t),
              i?.removeEventListener(`mouseleave`, r),
              i?.removeEventListener(`pointerdown`, j));
          }
        );
      }, [j, _, n]));
    let N = v(),
      ne = T?.transition ?? a.transition ?? p.transition,
      re = T?.borderRadius,
      ie = T?.imageRendering,
      ae = T?.filter,
      oe = T?.borderTop,
      se = T?.borderRight,
      ce = T?.borderBottom,
      le = T?.borderLeft,
      ue = T?.borderStyle,
      de = T?.borderColor,
      fe = !!(oe || se || ce || le || ue || de),
      pe = fe
        ? {
            "--border-top-width": oe,
            "--border-right-width": se,
            "--border-bottom-width": ce,
            "--border-left-width": le,
            "--border-style": ue,
            "--border-color": de,
          }
        : void 0,
      me = { [Cw]: a.id },
      he = dg(n?.paddingTop, n?.padding),
      ge = dg(n?.paddingBottom, n?.padding),
      F = dg(n?.paddingLeft, n?.padding),
      _e = dg(n?.paddingRight, n?.padding),
      ve = T?.borderRadius ? { ...a.style, borderRadius: T.borderRadius } : a.style,
      ye = S ? (a.layoutDependency ? `${a.layoutDependency}-open` : `open`) : a.layoutDependency,
      be = h && S ? void 0 : (a.layoutId ?? (n ? N : void 0));
    return D(A, {
      children: [
        y(e, {
          ...a,
          style: ve,
          onClick: ee,
          layoutId: be,
          ref: _,
          layoutDependency: ye,
          transition: ne,
        }),
        y(We, {
          onExitComplete: () => {
            M(() => {
              (E(void 0), m?.start());
            });
          },
          children:
            S &&
            n &&
            x &&
            y(
              s,
              {
                children: w(
                  D(A, {
                    children: [
                      y(P.div, {
                        ...me,
                        className: r,
                        onClick: te,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: n.zIndex,
                          backgroundColor: n.backdrop ?? `transparent`,
                        },
                        transition: ne,
                        initial: pk,
                        animate: mk,
                        exit: pk,
                      }),
                      y(P.div, {
                        ...me,
                        className: r,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${he}px ${_e}px ${ge}px ${F}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: n.zIndex,
                        },
                        children: y(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: k,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: n.maxWidth,
                          },
                          children: y(P.div, {
                            layoutId: be,
                            transition: ne,
                            onClick: O,
                            className: `framer-lightbox-container`,
                            "data-border": fe,
                            style: {
                              aspectRatio: k,
                              borderRadius: re,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: ie,
                              filter: ae,
                              ...pe,
                            },
                            children: y(ds, { image: x, alt: x.alt, draggable: a.draggable }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  ug()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function vg(e, t) {
  return _k && !t
    ? Document.parseHTMLUnsafe(e)
    : ((gk ??= new DOMParser()), gk.parseFromString(e, t ?? `text/html`));
}
function yg(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function bg(e, t, n, r) {
  return e.replace(vk, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = Ou(u.replace(/&amp;/gu, `&`));
    if (!d || !d.target) return e;
    let f = t(d.target);
    if (!xm(f) || !xm(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = Jt(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = Au(u);
    if (!_ || R(_)) return e;
    Gu(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(Lw, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = ur(m, v)), i + o + `"${yg(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function xg(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function Sg(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function Cg(e, n, r) {
  let i = t([]);
  xg(i.current, e) ||
    ((i.current = e),
    HO.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      !n || !r.current || J.current() !== J.canvas || (e > 0 && As(r.current));
    }));
}
function wg() {
  return { current: null };
}
async function Tg(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        if (((n = e), e === null)) {
          t.abort();
          return;
        }
        r(e);
      },
      configurable: !0,
    }),
    i
  );
}
function Eg(e) {
  return e in Sk;
}
function Dg(e, t) {
  let n = {};
  for (let r in e) {
    if (!Eg(r)) continue;
    let i = e[r],
      a = Sk[r];
    ft(i) || ft(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function Og(e, t = `character`, n, r, i) {
  if (r) {
    let t = wg();
    return (n.add(t), y(`span`, { ref: t, style: i, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r;
        return D(
          s,
          {
            children: [
              y(`span`, {
                style: { whiteSpace: e.length <= 12 ? `nowrap` : `unset` },
                children: e.match(Ck)?.map((e, t) => {
                  let r = wg();
                  return (n.add(r), y(`span`, { ref: r, style: i, children: e }, e + t));
                }),
              }),
              a ? null : ` `,
            ],
          },
          e + t + a
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = wg();
        return (
          n.add(o),
          D(
            s,
            { children: [y(`span`, { ref: o, style: i, children: e }), a ? null : ` `] },
            e + t + a
          )
        );
      });
    }
    default:
      return e;
  }
}
function kg(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      H(t);
  }
}
function Ag(e) {
  let t = [];
  return (
    z(e.x) && t.push(`translateX(${e.x}px)`),
    z(e.y) && t.push(`translateY(${e.y}px)`),
    z(e.scale) && t.push(`scale(${e.scale})`),
    z(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    z(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    z(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    z(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    z(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function jg(e, t, n, r) {
  if (!n || !n.effect) return;
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          return !e || !t
            ? void 0
            : {
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : Ag(n.effect),
              };
        default:
          return !e || !t
            ? { display: `inline-block` }
            : {
                display: `inline-block`,
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : Ag(n.effect),
              };
      }
    default:
      H(i);
  }
}
function Mg(e, n, r) {
  let i = Ya(() => new Set()),
    a = Yo(),
    s = r || !a,
    c = Ye(),
    l = t({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  l.current.effect = e;
  let d = e?.trigger ?? `onMount`,
    f = e?.target,
    p = e?.threshold;
  o(() => {
    if (!s || r) return;
    l.current.hasMounted = !0;
    function e() {
      let { effect: e } = l.current;
      if (
        !s ||
        !e ||
        (e?.repeat !== !0 && l.current.hasAnimatedOnce) ||
        (e?.type === `appear` && l.current.isAnimating)
      )
        return;
      Object.assign(l.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      switch (t) {
        case `appear`: {
          let { transition: t, startDelay: n, repeat: r, tokenization: a } = e,
            o = { current: void 0 };
          return (
            Pg(
              a,
              e.effect,
              i,
              t,
              n,
              r,
              c,
              () => {
                Object.assign(l.current, { isAnimating: !1 });
              },
              o
            ),
            () => o.current?.()
          );
        }
        default:
          H(t);
      }
    }
    switch (d) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let t = n?.current;
        return t ? De(t, e, { amount: p ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = f?.ref?.current;
        return t
          ? De(t, e, {
              amount: p ?? 0,
              root: document,
              margin: f?.offset ? `${f.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        H(d);
    }
  }, [s, i, r, n, f, p, d]);
  let m = !!e,
    h = e ? kg(e) : void 0;
  return u(
    () => ({
      getTokenizer: () => {
        if ((i.clear(), !m)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: n } = l.current,
          a = jg(s, r || Ng(e, t, n), l.current.effect, c);
        return {
          text: (e) => Og(e, h, i, c, a),
          props: (e) => {
            if (n?.tokenization !== `element`) return;
            let t = wg();
            return (i.add(t), { ref: t, style: { ...e, ...a } });
          },
        };
      },
      play: () => {
        let { effect: e } = l.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            Pg(h, e.effect, i, t, n, !1, c);
            break;
          }
          default:
            H(t);
        }
      },
    }),
    [s, m, i, r, h]
  );
}
function Ng(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function Pg(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = Dg(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await Fg(n, u);
      if (
        e === null ||
        (Pe(e, l, { ...r, restDelta: 0.001, delay: ze(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        Pe(e, n, { ...r, restDelta: 0.001, delay: ze(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await Tg(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (Fe.read(() => {
          ((e = Ig(n)),
            e.length !== 0 &&
              Fe.update(() => {
                let t = e.map((e, t) =>
                  Pe(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          Pe(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      H(e);
  }
}
async function Fg(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await Tg(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function Ig(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function Lg(e) {
  let t = {};
  for (let n in e) (ye(n) || Kx(n)) && (t[n] = e[n]);
  return t;
}
function Rg(e) {
  return e.type === s;
}
function zg(e) {
  return e.type === `br`;
}
function Bg(e, t, n, r, a = {}, o, s = Rg(e) ? -1 : 0) {
  let c = i.toArray(e.props.children);
  ft(n) || (c = c.slice(0, 1));
  let l = !0;
  c = c.map((e) => {
    if (((!x(e) || !zg(e)) && (l = !1), x(e))) return Bg(e, t, n, r, a, o, s + 1);
    let i = ft(n) ? e : n;
    return R(i) && o ? o.text(i) : i;
  });
  let { "data-preset-tag": u, ...d } = e.props;
  if (R(e.type) || ke(e.type)) {
    let n = F(e.type) || e.type,
      f = u || n,
      p = R(f) ? t?.[f] : void 0;
    ((d.className = ol(`framer-text`, d.className, p)),
      o && s === 0 && !l && Object.assign(d, o.props(d.style)));
    let m = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      h = t?.anchor;
    if (m && h) {
      let e = Vg(c, a);
      d.id = e;
      let t = ol(`framer-text`, h),
        n = y(`a`, { href: `#${e}`, className: t, children: c });
      ((d.style = { ...(d.style ?? {}), scrollMarginTop: r }), (c = [n]));
    }
    f === `ol` &&
      (d.style = {
        ...(d.style ?? {}),
        [Sx]: Ug(d.start ?? 1, i.count(d.children), d.style?.[xx] ?? ``),
      });
  }
  return T(e, d, ...c);
}
function Vg(e, t) {
  let n = ai(e.map(Hg).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function Hg(e) {
  return R(e) || z(e)
    ? e.toString()
    : x(e)
      ? Hg(e.props.children)
      : Array.isArray(e)
        ? e.map(Hg).join(``)
        : ``;
}
function Ug(e, t, n) {
  return Mo(Number(e) || 1, t, n);
}
function Wg(e) {
  let t = (e * Math.PI) / 180,
    n = { x: -Math.sin(t) * 100, y: Math.cos(t) * 100 },
    r = sa(n.x, n.y),
    i = zb(sa(0.5, 0.5), r),
    a = Y.points({ x: 0, y: 0, width: 1, height: 1 }),
    o = a
      .map((e) => ({ point: e, distance: sa.distance(r, e) }))
      .sort((e, t) => e.distance - t.distance),
    s = o[0]?.point,
    c = o[1]?.point;
  V(s && c, `linearGradientLine: Must have 2 closest points.`);
  let [l, u] = a.filter((e) => !sa.isEqual(e, s) && !sa.isEqual(e, c));
  V(l && u, `linearGradientLine: Must have 2 opposing points.`);
  let d = zb.intersection(i, zb(s, c)),
    f = zb.intersection(i, zb(l, u));
  return (V(d && f, `linearGradientLine: Must have a start and end point.`), zb(d, f));
}
function Gg(e, t) {
  let n = Wg(e.angle),
    r = zs(e),
    i = r[0]?.position ?? 0,
    a = r[r.length - 1]?.position ?? 1,
    o = zb.pointAtPercentDistance(n, i),
    s = zb.pointAtPercentDistance(n, a),
    c = ot([i, a], [0, 1]);
  return {
    id: `id${t}g${SS.hash(e)}`,
    x1: o.x,
    y1: o.y,
    x2: s.x,
    y2: s.y,
    stops: r.map((t) => ({
      color: t.value,
      alpha: gS.getAlpha(t.value) * e.alpha,
      position: c(t.position),
    })),
  };
}
function Kg(e, t) {
  return {
    id: `id${t}g${wS.hash(e)}`,
    widthFactor: e.widthFactor,
    heightFactor: e.heightFactor,
    centerAnchorX: e.centerAnchorX,
    centerAnchorY: e.centerAnchorY,
    stops: zs(e).map((t) => ({
      color: t.value,
      alpha: gS.getAlpha(t.value) * e.alpha,
      position: t.position,
    })),
  };
}
function qg(e) {
  if (!R(e) || e.charAt(e.length - 1) !== `%`) return !1;
  let t = e.slice(0, -1);
  return z(parseFloat(t));
}
function Jg(e) {
  let t = e.slice(0, -1),
    n = parseFloat(t);
  return z(n) ? n : 50;
}
function Yg(e) {
  return qg(e) ? Jg(e) / 100 : e === `left` ? 0 : e === `right` ? 1 : 0.5;
}
function Xg(e) {
  return qg(e) ? Jg(e) / 100 : e === `top` ? 0 : e === `bottom` ? 1 : 0.5;
}
function Zg(e, t, n, r) {
  if (((e = cb.get(e, `#09F`)), !iS.isImageObject(e) || !e.pixelWidth || !e.pixelHeight)) return;
  let i = e.pixelWidth,
    a = e.pixelHeight,
    o,
    { fit: s } = e,
    c = 1,
    l = 1,
    u = 0,
    d = 0;
  if (s === `fill` || s === `fit` || s === `tile` || !s) {
    let n = 1,
      f = 1,
      p = i / a,
      m = t.height * p,
      h = t.width / p,
      g = m / t.width,
      _ = h / t.height;
    if (s === `tile`) {
      ((e.backgroundSize ??= 1),
        (c = Math.round(e.backgroundSize * (i / 2))),
        (l = Math.round(e.backgroundSize * (a / 2))));
      let n = t.x ?? 0,
        s = t.y ?? 0,
        f = 0,
        p = 0;
      (r && ((f = n), (p = s)),
        (u = (t.width - c) * Yg(e.positionX) + f),
        (d = (t.height - l) * Xg(e.positionY) + p),
        (o = `translate(${u + n}, ${d + s})`));
    } else
      ((s === `fill` || !s ? _ > g : _ < g)
        ? ((f = _), (d = (1 - _) * Xg(e.positionY)))
        : ((n = g), (u = (1 - g) * Yg(e.positionX))),
        (o = `translate(${u}, ${d}) scale(${n}, ${f})`));
  }
  return {
    id: `id${n}g-fillImage`,
    path: e.src ?? ``,
    transform: o,
    width: c,
    height: l,
    offsetX: u,
    offsetY: d,
  };
}
function Qg(e) {
  return e.startsWith(`data:${jk}`);
}
function $g(e, t) {
  if (/^\w+:/u.test(e) && !Qg(e)) return e;
  t = typeof t == `number` ? (t <= 512 ? 512 : t <= 1024 ? 1024 : t <= 2048 ? 2048 : 4096) : void 0;
  let n = J.current() === J.export;
  return Zx.assetResolver(e, { pixelSize: t, isExport: n }) ?? ``;
}
function e_(e, t) {
  return (o(() => Lk.subscribeToTemplate(e), [e]), Lk.template(e, t));
}
function t_(e) {
  try {
    let t = vg(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function n_(e, t) {
  i_(e, r_(t));
}
function r_(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function i_(e, t) {
  (a_(e, t),
    Array.from(e.children).forEach((e) => {
      i_(e, t);
    }));
}
function a_(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function o_(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (!(t?.[1] === void 0 || t?.[2] === void 0) && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (Rk[t[2]] || 1));
}
function s_(e) {
  let t = o_(e.getAttribute(`width`)),
    n = o_(e.getAttribute(`height`));
  if (!(typeof t != `number` || typeof n != `number`) && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function c_(e) {
  return e.indexOf(`image`) >= 0;
}
function l_(e) {
  return e.indexOf(`var(--`) >= 0;
}
function u_(e) {
  return !!(
    e.borderRadius ||
    e.borderBottomLeftRadius ||
    e.borderBottomRightRadius ||
    e.borderTopLeftRadius ||
    e.borderTopRightRadius
  );
}
function d_(e, t) {
  let n = e.current;
  if (!n) return;
  let r = t.providedWindow ?? K,
    i = n.firstElementChild;
  if (!i || !(i instanceof r.SVGSVGElement)) return;
  if (!i.getAttribute(`viewBox`)) {
    let e = Lk.getViewBox(t.svg);
    e && i.setAttribute(`viewBox`, e);
  }
  let { withExternalLayout: a, parentSize: o } = t;
  if (!a && fo(t) && o !== 1 && o !== 2) return;
  let { intrinsicWidth: s, intrinsicHeight: c, _constraints: l } = t;
  (i.viewBox?.baseVal?.width === 0 &&
    i.viewBox?.baseVal?.height === 0 &&
    U(s) &&
    U(c) &&
    i.setAttribute(`viewBox`, `0 0 ${s} ${c}`),
    l && l.aspectRatio
      ? i.setAttribute(`preserveAspectRatio`, ``)
      : i.setAttribute(`preserveAspectRatio`, `none`),
    i.setAttribute(`width`, `100%`),
    i.setAttribute(`height`, `100%`));
}
function f_({ height: e, width: t, children: n }) {
  let r = p_();
  if (!r || !n) return n;
  let { props: i } = r;
  return y(P.li, {
    ...i,
    style: { ...i.style, width: t ?? `fit-content`, height: e ?? `fit-content` },
    children: n,
  });
}
function p_() {
  try {
    return Gm();
  } catch {
    return;
  }
}
function m_(e) {
  return e > Uk ? `lazy` : void 0;
}
function h_(e, t, n) {
  let r = v_(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function g_(e) {
  return e ? (e.fonts ?? Bi()) : Bi();
}
function __(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : v_(e);
}
function v_(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    y_(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(b_) })
      : t.fonts.push(b_(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function y_(e) {
  return Wk in e;
}
function b_(e) {
  let t = x_(e) || S_(e) ? e : C_(e);
  return S_(t) ? t : w_(t);
}
function x_(e) {
  return `source` in e;
}
function S_(e) {
  return `cssFamilyName` in e;
}
function C_(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function w_(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${fO}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function T_(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
function E_(e) {
  return e.loader;
}
function D_(e, t, n) {
  let r = E_(e);
  return r ? r.load(t, n) : Promise.resolve(void 0);
}
var O_,
  k_,
  A_,
  j_,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  K,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  eb,
  tb,
  nb,
  rb,
  ib,
  ab,
  ob,
  sb,
  cb,
  lb,
  ub,
  db,
  fb,
  pb,
  mb,
  hb,
  gb,
  _b,
  vb,
  yb,
  bb,
  xb,
  q,
  Sb,
  Cb,
  wb,
  Tb,
  Eb,
  Db,
  Ob,
  kb,
  Ab,
  jb,
  J,
  Mb,
  Nb,
  Pb,
  Fb,
  Ib,
  Lb,
  Rb,
  zb,
  Y,
  Bb,
  Vb,
  Hb,
  Ub,
  Wb,
  Gb,
  Kb,
  qb,
  Jb,
  Yb,
  Xb,
  Zb,
  Qb,
  $b,
  ex,
  tx,
  nx,
  rx,
  ix,
  X,
  ax,
  ox,
  sx,
  cx,
  lx,
  Z,
  ux,
  dx,
  fx,
  px,
  mx,
  hx,
  gx,
  _x,
  vx,
  yx,
  bx,
  xx,
  Sx,
  Cx,
  wx,
  Tx,
  Ex,
  Dx,
  Ox,
  kx,
  Ax,
  jx,
  Mx,
  Nx,
  Px,
  Fx,
  Ix,
  Lx,
  Rx,
  zx,
  Bx,
  Vx,
  Hx,
  Ux,
  Wx,
  Gx,
  Kx,
  qx,
  Jx,
  Yx,
  Xx,
  Zx,
  Qx,
  $x,
  eS,
  tS,
  nS,
  rS,
  iS,
  aS,
  oS,
  sS,
  cS,
  lS,
  uS,
  dS,
  fS,
  pS,
  mS,
  hS,
  gS,
  _S,
  vS,
  yS,
  bS,
  xS,
  SS,
  CS,
  wS,
  TS,
  ES,
  DS,
  OS,
  kS,
  AS,
  jS,
  MS,
  NS,
  PS,
  FS,
  IS,
  LS,
  RS,
  zS,
  BS,
  VS,
  HS,
  US,
  WS,
  GS,
  KS,
  qS,
  JS,
  YS,
  XS,
  ZS,
  QS,
  $S,
  eC,
  tC,
  nC,
  rC,
  iC,
  aC,
  oC,
  sC,
  cC,
  lC,
  uC,
  dC,
  fC,
  pC,
  mC,
  hC,
  gC,
  _C,
  vC,
  yC,
  bC,
  xC,
  SC,
  CC,
  wC,
  TC,
  EC,
  DC,
  OC,
  kC,
  AC,
  jC,
  MC,
  NC,
  PC,
  FC,
  IC,
  LC,
  RC,
  zC,
  BC,
  VC,
  HC,
  UC,
  WC,
  GC,
  KC,
  qC,
  JC,
  YC,
  XC,
  ZC,
  QC,
  $C,
  ew,
  tw,
  nw,
  rw,
  iw,
  aw,
  ow,
  sw,
  cw,
  lw,
  uw,
  dw,
  fw,
  pw,
  mw,
  hw,
  gw,
  _w,
  vw,
  yw,
  bw,
  xw,
  Sw,
  Cw,
  ww,
  Tw,
  Ew,
  Dw,
  Ow,
  kw,
  Aw,
  jw,
  Mw,
  Nw,
  Pw,
  Fw,
  Iw,
  Lw,
  Rw,
  zw,
  Bw,
  Vw,
  Hw,
  Uw,
  Ww,
  Gw,
  Kw,
  qw,
  Jw,
  Yw,
  Xw,
  Zw,
  Qw,
  $w,
  eT,
  tT,
  nT,
  rT,
  iT,
  aT,
  oT,
  sT,
  cT,
  lT,
  uT,
  dT,
  fT,
  pT,
  mT,
  hT,
  gT,
  _T,
  vT,
  yT,
  bT,
  xT,
  ST,
  CT,
  wT,
  TT,
  ET,
  DT,
  OT,
  kT,
  AT,
  jT,
  MT,
  NT,
  PT,
  FT,
  IT,
  LT,
  RT,
  zT,
  BT,
  VT,
  HT,
  UT,
  WT,
  GT,
  KT,
  qT,
  JT,
  YT,
  XT,
  ZT,
  QT,
  $T,
  eE,
  tE,
  nE,
  rE,
  iE,
  aE,
  oE,
  Q,
  sE,
  cE,
  lE,
  uE,
  dE,
  fE,
  pE,
  mE,
  hE,
  gE,
  _E,
  $,
  vE,
  yE,
  bE,
  xE,
  SE,
  CE,
  wE,
  TE,
  EE,
  DE,
  OE,
  kE,
  AE,
  jE,
  ME,
  NE,
  PE,
  FE,
  IE,
  LE,
  RE,
  zE,
  BE,
  VE,
  HE,
  UE,
  WE,
  GE,
  KE,
  qE,
  JE,
  YE,
  XE,
  ZE,
  QE,
  $E,
  eD,
  tD,
  nD,
  rD,
  iD,
  aD,
  oD,
  sD,
  cD,
  lD,
  uD,
  dD,
  fD,
  pD,
  mD,
  hD,
  gD,
  _D,
  vD,
  yD,
  bD,
  xD,
  SD,
  CD,
  wD,
  TD,
  ED,
  DD,
  OD,
  kD,
  AD,
  jD,
  MD,
  ND,
  PD,
  FD,
  ID,
  LD,
  RD,
  zD,
  BD,
  VD,
  HD,
  UD,
  WD,
  GD,
  KD,
  qD,
  JD,
  YD,
  XD,
  ZD,
  QD,
  $D,
  eO,
  tO,
  nO,
  rO,
  iO,
  aO,
  oO,
  sO,
  cO,
  lO,
  uO,
  dO,
  fO,
  pO,
  mO,
  hO,
  gO,
  _O,
  vO,
  yO,
  bO,
  xO,
  SO,
  CO,
  wO,
  TO,
  EO,
  DO,
  OO,
  kO,
  AO,
  jO,
  MO,
  NO,
  PO,
  FO,
  IO,
  LO,
  RO,
  zO,
  BO,
  VO,
  HO,
  UO,
  WO,
  GO,
  KO,
  qO,
  JO,
  YO,
  XO,
  ZO,
  QO,
  $O,
  ek,
  tk,
  nk,
  rk,
  ik,
  ak,
  ok,
  sk,
  ck,
  lk,
  uk,
  dk,
  fk,
  pk,
  mk,
  hk,
  gk,
  _k,
  vk,
  yk,
  bk,
  xk,
  Sk,
  Ck,
  wk,
  Tk,
  Ek,
  Dk,
  Ok,
  kk,
  Ak,
  jk,
  Mk,
  Nk,
  Pk,
  Fk,
  Ik,
  Lk,
  Rk,
  zk,
  Bk,
  Vk,
  Hk,
  Uk,
  Wk,
  Gk = e(() => {
    (N(),
      rt(),
      Me(),
      a(),
      k(),
      _(),
      (O_ = Ne({
        "../../../node_modules/hsluv/dist/hsluv.cjs"(e) {
          (Object.defineProperty(e, "__esModule", { value: !0 }), (e.Hsluv = void 0));
          var t = class e {
            constructor() {
              ((this.hex = `#000000`),
                (this.rgb_r = 0),
                (this.rgb_g = 0),
                (this.rgb_b = 0),
                (this.xyz_x = 0),
                (this.xyz_y = 0),
                (this.xyz_z = 0),
                (this.luv_l = 0),
                (this.luv_u = 0),
                (this.luv_v = 0),
                (this.lch_l = 0),
                (this.lch_c = 0),
                (this.lch_h = 0),
                (this.hsluv_h = 0),
                (this.hsluv_s = 0),
                (this.hsluv_l = 0),
                (this.hpluv_h = 0),
                (this.hpluv_p = 0),
                (this.hpluv_l = 0),
                (this.r0s = 0),
                (this.r0i = 0),
                (this.r1s = 0),
                (this.r1i = 0),
                (this.g0s = 0),
                (this.g0i = 0),
                (this.g1s = 0),
                (this.g1i = 0),
                (this.b0s = 0),
                (this.b0i = 0),
                (this.b1s = 0),
                (this.b1i = 0));
            }
            static fromLinear(e) {
              return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
            }
            static toLinear(e) {
              return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
            }
            static yToL(t) {
              return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
            }
            static lToY(t) {
              return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
            }
            static rgbChannelToHex(t) {
              let n = Math.round(t * 255),
                r = n % 16,
                i = ((n - r) / 16) | 0;
              return e.hexChars.charAt(i) + e.hexChars.charAt(r);
            }
            static hexToRgbChannel(t, n) {
              let r = e.hexChars.indexOf(t.charAt(n)),
                i = e.hexChars.indexOf(t.charAt(n + 1));
              return (r * 16 + i) / 255;
            }
            static distanceFromOriginAngle(e, t, n) {
              let r = t / (Math.sin(n) - e * Math.cos(n));
              return r < 0 ? 1 / 0 : r;
            }
            static distanceFromOrigin(e, t) {
              return Math.abs(t) / Math.sqrt(e ** 2 + 1);
            }
            static min6(e, t, n, r, i, a) {
              return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
            }
            rgbToHex() {
              ((this.hex = `#`),
                (this.hex += e.rgbChannelToHex(this.rgb_r)),
                (this.hex += e.rgbChannelToHex(this.rgb_g)),
                (this.hex += e.rgbChannelToHex(this.rgb_b)));
            }
            hexToRgb() {
              ((this.hex = this.hex.toLowerCase()),
                (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
                (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
                (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
            }
            xyzToRgb() {
              ((this.rgb_r = e.fromLinear(
                e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
              )),
                (this.rgb_g = e.fromLinear(
                  e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
                )),
                (this.rgb_b = e.fromLinear(
                  e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
                )));
            }
            rgbToXyz() {
              let t = e.toLinear(this.rgb_r),
                n = e.toLinear(this.rgb_g),
                r = e.toLinear(this.rgb_b);
              ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
                (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
                (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
            }
            xyzToLuv() {
              let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
                n = 4 * this.xyz_x,
                r = 9 * this.xyz_y;
              (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
                (this.luv_l = e.yToL(this.xyz_y)),
                this.luv_l === 0
                  ? ((this.luv_u = 0), (this.luv_v = 0))
                  : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                    (this.luv_v = 13 * this.luv_l * (r - e.refV))));
            }
            luvToXyz() {
              if (this.luv_l === 0) {
                ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
                return;
              }
              let t = this.luv_u / (13 * this.luv_l) + e.refU,
                n = this.luv_v / (13 * this.luv_l) + e.refV;
              ((this.xyz_y = e.lToY(this.luv_l)),
                (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
                (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
            }
            luvToLch() {
              if (
                ((this.lch_l = this.luv_l),
                (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
                this.lch_c < 1e-8)
              )
                this.lch_h = 0;
              else {
                let e = Math.atan2(this.luv_v, this.luv_u);
                ((this.lch_h = (e * 180) / Math.PI),
                  this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
              }
            }
            lchToLuv() {
              let e = (this.lch_h / 180) * Math.PI;
              ((this.luv_l = this.lch_l),
                (this.luv_u = Math.cos(e) * this.lch_c),
                (this.luv_v = Math.sin(e) * this.lch_c));
            }
            calculateBoundingLines(t) {
              let n = (t + 16) ** 3 / 1560896,
                r = n > e.epsilon ? n : t / e.kappa,
                i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
                a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
                o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
                s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
                c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
                l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
                u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
                d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
                f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
              ((this.r0s = i / o),
                (this.r0i = (a * t) / o),
                (this.r1s = i / (o + 126452)),
                (this.r1i = ((a - 769860) * t) / (o + 126452)),
                (this.g0s = s / l),
                (this.g0i = (c * t) / l),
                (this.g1s = s / (l + 126452)),
                (this.g1i = ((c - 769860) * t) / (l + 126452)),
                (this.b0s = u / f),
                (this.b0i = (d * t) / f),
                (this.b1s = u / (f + 126452)),
                (this.b1i = ((d - 769860) * t) / (f + 126452)));
            }
            calcMaxChromaHpluv() {
              let t = e.distanceFromOrigin(this.r0s, this.r0i),
                n = e.distanceFromOrigin(this.r1s, this.r1i),
                r = e.distanceFromOrigin(this.g0s, this.g0i),
                i = e.distanceFromOrigin(this.g1s, this.g1i),
                a = e.distanceFromOrigin(this.b0s, this.b0i),
                o = e.distanceFromOrigin(this.b1s, this.b1i);
              return e.min6(t, n, r, i, a, o);
            }
            calcMaxChromaHsluv(t) {
              let n = (t / 360) * Math.PI * 2,
                r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
                i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
                a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
                o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
                s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
                c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
              return e.min6(r, i, a, o, s, c);
            }
            hsluvToLch() {
              if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
              else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
              else {
                ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
                let e = this.calcMaxChromaHsluv(this.hsluv_h);
                this.lch_c = (e / 100) * this.hsluv_s;
              }
              this.lch_h = this.hsluv_h;
            }
            lchToHsluv() {
              if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
              else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
              else {
                this.calculateBoundingLines(this.lch_l);
                let e = this.calcMaxChromaHsluv(this.lch_h);
                ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
              }
              this.hsluv_h = this.lch_h;
            }
            hpluvToLch() {
              if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
              else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
              else {
                ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
                let e = this.calcMaxChromaHpluv();
                this.lch_c = (e / 100) * this.hpluv_p;
              }
              this.lch_h = this.hpluv_h;
            }
            lchToHpluv() {
              if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
              else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
              else {
                this.calculateBoundingLines(this.lch_l);
                let e = this.calcMaxChromaHpluv();
                ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
              }
              this.hpluv_h = this.lch_h;
            }
            hsluvToRgb() {
              (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
            }
            hpluvToRgb() {
              (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
            }
            hsluvToHex() {
              (this.hsluvToRgb(), this.rgbToHex());
            }
            hpluvToHex() {
              (this.hpluvToRgb(), this.rgbToHex());
            }
            rgbToHsluv() {
              (this.rgbToXyz(),
                this.xyzToLuv(),
                this.luvToLch(),
                this.lchToHpluv(),
                this.lchToHsluv());
            }
            rgbToHpluv() {
              (this.rgbToXyz(),
                this.xyzToLuv(),
                this.luvToLch(),
                this.lchToHpluv(),
                this.lchToHpluv());
            }
            hexToHsluv() {
              (this.hexToRgb(), this.rgbToHsluv());
            }
            hexToHpluv() {
              (this.hexToRgb(), this.rgbToHpluv());
            }
          };
          ((e.Hsluv = t),
            (t.hexChars = `0123456789abcdef`),
            (t.refY = 1),
            (t.refU = 0.19783000664283),
            (t.refV = 0.46831999493879),
            (t.kappa = 903.2962962),
            (t.epsilon = 0.0088564516),
            (t.m_r0 = 3.240969941904521),
            (t.m_r1 = -1.537383177570093),
            (t.m_r2 = -0.498610760293),
            (t.m_g0 = -0.96924363628087),
            (t.m_g1 = 1.87596750150772),
            (t.m_g2 = 0.041555057407175),
            (t.m_b0 = 0.055630079696993),
            (t.m_b1 = -0.20397695888897),
            (t.m_b2 = 1.056971514242878));
        },
      })),
      (k_ = Ne({
        "../../../node_modules/eventemitter3/index.js"(e, t) {
          var n = Object.prototype.hasOwnProperty,
            r = `~`;
          function i() {}
          Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
          function a(e, t, n) {
            ((this.fn = e), (this.context = t), (this.once = n || !1));
          }
          function o(e, t, n, i, o) {
            if (typeof n != `function`) throw TypeError(`The listener must be a function`);
            var s = new a(n, i || e, o),
              c = r ? r + t : t;
            return (
              e._events[c]
                ? e._events[c].fn
                  ? (e._events[c] = [e._events[c], s])
                  : e._events[c].push(s)
                : ((e._events[c] = s), e._eventsCount++),
              e
            );
          }
          function s(e, t) {
            --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
          }
          function c() {
            ((this._events = new i()), (this._eventsCount = 0));
          }
          ((c.prototype.eventNames = function () {
            var e = [],
              t,
              i;
            if (this._eventsCount === 0) return e;
            for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
            return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
          }),
            (c.prototype.listeners = function (e) {
              var t = r ? r + e : e,
                n = this._events[t];
              if (!n) return [];
              if (n.fn) return [n.fn];
              for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
              return o;
            }),
            (c.prototype.listenerCount = function (e) {
              var t = r ? r + e : e,
                n = this._events[t];
              return n ? (n.fn ? 1 : n.length) : 0;
            }),
            (c.prototype.emit = function (e, t, n, i, a, o) {
              var s = r ? r + e : e;
              if (!this._events[s]) return !1;
              var c = this._events[s],
                l = arguments.length,
                u,
                d;
              if (c.fn) {
                switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                  case 1:
                    return (c.fn.call(c.context), !0);
                  case 2:
                    return (c.fn.call(c.context, t), !0);
                  case 3:
                    return (c.fn.call(c.context, t, n), !0);
                  case 4:
                    return (c.fn.call(c.context, t, n, i), !0);
                  case 5:
                    return (c.fn.call(c.context, t, n, i, a), !0);
                  case 6:
                    return (c.fn.call(c.context, t, n, i, a, o), !0);
                }
                for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
                c.fn.apply(c.context, u);
              } else {
                var f = c.length,
                  p;
                for (d = 0; d < f; d++)
                  switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                    case 1:
                      c[d].fn.call(c[d].context);
                      break;
                    case 2:
                      c[d].fn.call(c[d].context, t);
                      break;
                    case 3:
                      c[d].fn.call(c[d].context, t, n);
                      break;
                    case 4:
                      c[d].fn.call(c[d].context, t, n, i);
                      break;
                    default:
                      if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                      c[d].fn.apply(c[d].context, u);
                  }
              }
              return !0;
            }),
            (c.prototype.on = function (e, t, n) {
              return o(this, e, t, n, !1);
            }),
            (c.prototype.once = function (e, t, n) {
              return o(this, e, t, n, !0);
            }),
            (c.prototype.removeListener = function (e, t, n, i) {
              var a = r ? r + e : e;
              if (!this._events[a]) return this;
              if (!t) return (s(this, a), this);
              var o = this._events[a];
              if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
              else {
                for (var c = 0, l = [], u = o.length; c < u; c++)
                  (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
                l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
              }
              return this;
            }),
            (c.prototype.removeAllListeners = function (e) {
              var t;
              return (
                e
                  ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                  : ((this._events = new i()), (this._eventsCount = 0)),
                this
              );
            }),
            (c.prototype.off = c.prototype.removeListener),
            (c.prototype.addListener = c.prototype.on),
            (c.prefixed = r),
            (c.EventEmitter = c),
            t !== void 0 && (t.exports = c));
        },
      })),
      (A_ = Ne({
        "../../../node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js"(
          e
        ) {
          var t = typeof Symbol == `function` && Symbol.for,
            n = t ? Symbol.for(`react.element`) : 60103,
            r = t ? Symbol.for(`react.portal`) : 60106,
            i = t ? Symbol.for(`react.fragment`) : 60107,
            a = t ? Symbol.for(`react.strict_mode`) : 60108,
            o = t ? Symbol.for(`react.profiler`) : 60114,
            s = t ? Symbol.for(`react.provider`) : 60109,
            c = t ? Symbol.for(`react.context`) : 60110,
            l = t ? Symbol.for(`react.async_mode`) : 60111,
            u = t ? Symbol.for(`react.concurrent_mode`) : 60111,
            d = t ? Symbol.for(`react.forward_ref`) : 60112,
            f = t ? Symbol.for(`react.suspense`) : 60113,
            p = t ? Symbol.for(`react.suspense_list`) : 60120,
            m = t ? Symbol.for(`react.memo`) : 60115,
            h = t ? Symbol.for(`react.lazy`) : 60116,
            g = t ? Symbol.for(`react.block`) : 60121,
            _ = t ? Symbol.for(`react.fundamental`) : 60117,
            v = t ? Symbol.for(`react.responder`) : 60118,
            y = t ? Symbol.for(`react.scope`) : 60119;
          function b(e) {
            if (typeof e == `object` && e) {
              var t = e.$$typeof;
              switch (t) {
                case n:
                  switch (((e = e.type), e)) {
                    case l:
                    case u:
                    case i:
                    case o:
                    case a:
                    case f:
                      return e;
                    default:
                      switch (((e &&= e.$$typeof), e)) {
                        case c:
                        case d:
                        case h:
                        case m:
                        case s:
                          return e;
                        default:
                          return t;
                      }
                  }
                case r:
                  return t;
              }
            }
          }
          function x(e) {
            return b(e) === u;
          }
          ((e.AsyncMode = l),
            (e.ConcurrentMode = u),
            (e.ContextConsumer = c),
            (e.ContextProvider = s),
            (e.Element = n),
            (e.ForwardRef = d),
            (e.Fragment = i),
            (e.Lazy = h),
            (e.Memo = m),
            (e.Portal = r),
            (e.Profiler = o),
            (e.StrictMode = a),
            (e.Suspense = f),
            (e.isAsyncMode = function (e) {
              return x(e) || b(e) === l;
            }),
            (e.isConcurrentMode = x),
            (e.isContextConsumer = function (e) {
              return b(e) === c;
            }),
            (e.isContextProvider = function (e) {
              return b(e) === s;
            }),
            (e.isElement = function (e) {
              return typeof e == `object` && !!e && e.$$typeof === n;
            }),
            (e.isForwardRef = function (e) {
              return b(e) === d;
            }),
            (e.isFragment = function (e) {
              return b(e) === i;
            }),
            (e.isLazy = function (e) {
              return b(e) === h;
            }),
            (e.isMemo = function (e) {
              return b(e) === m;
            }),
            (e.isPortal = function (e) {
              return b(e) === r;
            }),
            (e.isProfiler = function (e) {
              return b(e) === o;
            }),
            (e.isStrictMode = function (e) {
              return b(e) === a;
            }),
            (e.isSuspense = function (e) {
              return b(e) === f;
            }),
            (e.isValidElementType = function (e) {
              return (
                typeof e == `string` ||
                typeof e == `function` ||
                e === i ||
                e === u ||
                e === o ||
                e === a ||
                e === f ||
                e === p ||
                (typeof e == `object` &&
                  !!e &&
                  (e.$$typeof === h ||
                    e.$$typeof === m ||
                    e.$$typeof === s ||
                    e.$$typeof === c ||
                    e.$$typeof === d ||
                    e.$$typeof === _ ||
                    e.$$typeof === v ||
                    e.$$typeof === y ||
                    e.$$typeof === g))
              );
            }),
            (e.typeOf = b));
        },
      })),
      (j_ = Ne({
        "../../../node_modules/hoist-non-react-statics/node_modules/react-is/index.js"(e, t) {
          t.exports = A_();
        },
      })),
      (M_ = Ne({
        "../../../node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js"(e, t) {
          var n = j_(),
            r = {
              childContextTypes: !0,
              contextType: !0,
              contextTypes: !0,
              defaultProps: !0,
              displayName: !0,
              getDefaultProps: !0,
              getDerivedStateFromError: !0,
              getDerivedStateFromProps: !0,
              mixins: !0,
              propTypes: !0,
              type: !0,
            },
            i = {
              name: !0,
              length: !0,
              prototype: !0,
              caller: !0,
              callee: !0,
              arguments: !0,
              arity: !0,
            },
            a = { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 },
            o = {
              $$typeof: !0,
              compare: !0,
              defaultProps: !0,
              displayName: !0,
              propTypes: !0,
              type: !0,
            },
            s = {};
          ((s[n.ForwardRef] = a), (s[n.Memo] = o));
          function c(e) {
            return n.isMemo(e) ? o : s[e.$$typeof] || r;
          }
          var l = Object.defineProperty,
            u = Object.getOwnPropertyNames,
            d = Object.getOwnPropertySymbols,
            f = Object.getOwnPropertyDescriptor,
            p = Object.getPrototypeOf,
            m = Object.prototype;
          function h(e, t, n) {
            if (typeof t != `string`) {
              if (m) {
                var r = p(t);
                r && r !== m && h(e, r, n);
              }
              var a = u(t);
              d && (a = a.concat(d(t)));
              for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
                var _ = a[g];
                if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
                  var v = f(t, _);
                  try {
                    l(e, _, v);
                  } catch {}
                }
              }
            }
            return e;
          }
          t.exports = h;
        },
      })),
      (N_ = Ne({
        "../../../node_modules/fontfaceobserver/fontfaceobserver.standalone.js"(e, t) {
          (function () {
            function e(e, t) {
              document.addEventListener
                ? e.addEventListener(`scroll`, t, !1)
                : e.attachEvent(`scroll`, t);
            }
            function n(e) {
              document.body
                ? e()
                : document.addEventListener
                  ? document.addEventListener(`DOMContentLoaded`, function t() {
                      (document.removeEventListener(`DOMContentLoaded`, t), e());
                    })
                  : document.attachEvent(`onreadystatechange`, function t() {
                      (document.readyState == `interactive` || document.readyState == `complete`) &&
                        (document.detachEvent(`onreadystatechange`, t), e());
                    });
            }
            function r(e) {
              ((this.g = document.createElement(`div`)),
                this.g.setAttribute(`aria-hidden`, `true`),
                this.g.appendChild(document.createTextNode(e)),
                (this.h = document.createElement(`span`)),
                (this.i = document.createElement(`span`)),
                (this.m = document.createElement(`span`)),
                (this.j = document.createElement(`span`)),
                (this.l = -1),
                (this.h.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`),
                (this.i.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`),
                (this.j.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`),
                (this.m.style.cssText = `display:inline-block;width:200%;height:200%;font-size:16px;max-width:none;`),
                this.h.appendChild(this.m),
                this.i.appendChild(this.j),
                this.g.appendChild(this.h),
                this.g.appendChild(this.i));
            }
            function i(e, t) {
              e.g.style.cssText =
                `max-width:none;min-width:20px;min-height:20px;display:inline-block;overflow:hidden;position:absolute;width:auto;margin:0;padding:0;top:-999px;white-space:nowrap;font-synthesis:none;font:` +
                t +
                `;`;
            }
            function a(e) {
              var t = e.g.offsetWidth,
                n = t + 100;
              return (
                (e.j.style.width = n + `px`),
                (e.i.scrollLeft = n),
                (e.h.scrollLeft = e.h.scrollWidth + 100),
                e.l === t ? !1 : ((e.l = t), !0)
              );
            }
            function o(t, n) {
              function r() {
                var e = i;
                a(e) && e.g.parentNode !== null && n(e.l);
              }
              var i = t;
              (e(t.h, r), e(t.i, r), a(t));
            }
            function s(e, t, n) {
              ((t ||= {}),
                (n ||= h),
                (this.family = e),
                (this.style = t.style || `normal`),
                (this.weight = t.weight || `normal`),
                (this.stretch = t.stretch || `normal`),
                (this.context = n));
            }
            var c = null,
              l = null,
              u = null,
              d = null;
            function f(e) {
              return (
                l === null &&
                  (p(e) && /Apple/.test(h.navigator.vendor)
                    ? ((e = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(
                        h.navigator.userAgent
                      )),
                      (l = !!e && 603 > parseInt(e[1], 10)))
                    : (l = !1)),
                l
              );
            }
            function p(e) {
              return (d === null && (d = !!e.document.fonts), d);
            }
            function m(e, t) {
              var n = e.style,
                r = e.weight;
              if (u === null) {
                var i = document.createElement(`div`);
                try {
                  i.style.font = `condensed 100px sans-serif`;
                } catch {}
                u = i.style.font !== ``;
              }
              return [n, r, u ? e.stretch : ``, `100px`, t].join(` `);
            }
            ((s.prototype.load = function (e, t) {
              var a = this,
                s = e || `BESbswy`,
                l = 0,
                u = t || 3e3,
                d = new Date().getTime();
              return new Promise(function (e, t) {
                if (p(a.context) && !f(a.context)) {
                  var g = new Promise(function (e, t) {
                      function n() {
                        new Date().getTime() - d >= u
                          ? t(Error(`` + u + `ms timeout exceeded`))
                          : a.context.document.fonts
                              .load(m(a, `"` + a.family + `"`), s)
                              .then(function (t) {
                                1 <= t.length ? e() : setTimeout(n, 25);
                              }, t);
                      }
                      n();
                    }),
                    _ = new Promise(function (e, t) {
                      l = setTimeout(function () {
                        t(Error(`` + u + `ms timeout exceeded`));
                      }, u);
                    });
                  Promise.race([_, g]).then(function () {
                    (clearTimeout(l), e(a));
                  }, t);
                } else
                  n(function () {
                    function n() {
                      var t;
                      ((t = (v != -1 && y != -1) || (v != -1 && b != -1) || (y != -1 && b != -1)) &&
                        ((t = v != y && v != b && y != b) ||
                          (c === null &&
                            ((t = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(
                              h.navigator.userAgent
                            )),
                            (c =
                              !!t &&
                              (536 > parseInt(t[1], 10) ||
                                (parseInt(t[1], 10) === 536 && 11 >= parseInt(t[2], 10))))),
                          (t =
                            c &&
                            ((v == x && y == x && b == x) ||
                              (v == S && y == S && b == S) ||
                              (v == C && y == C && b == C)))),
                        (t = !t)),
                        t &&
                          (w.parentNode !== null && w.parentNode.removeChild(w),
                          clearTimeout(l),
                          e(a)));
                    }
                    function f() {
                      if (new Date().getTime() - d >= u)
                        (w.parentNode !== null && w.parentNode.removeChild(w),
                          t(Error(`` + u + `ms timeout exceeded`)));
                      else {
                        var e = a.context.document.hidden;
                        ((!0 === e || e === void 0) &&
                          ((v = p.g.offsetWidth),
                          (y = g.g.offsetWidth),
                          (b = _.g.offsetWidth),
                          n()),
                          (l = setTimeout(f, 50)));
                      }
                    }
                    var p = new r(s),
                      g = new r(s),
                      _ = new r(s),
                      v = -1,
                      y = -1,
                      b = -1,
                      x = -1,
                      S = -1,
                      C = -1,
                      w = document.createElement(`div`);
                    ((w.dir = `ltr`),
                      i(p, m(a, `sans-serif`)),
                      i(g, m(a, `serif`)),
                      i(_, m(a, `monospace`)),
                      w.appendChild(p.g),
                      w.appendChild(g.g),
                      w.appendChild(_.g),
                      a.context.document.body.appendChild(w),
                      (x = p.g.offsetWidth),
                      (S = g.g.offsetWidth),
                      (C = _.g.offsetWidth),
                      f(),
                      o(p, function (e) {
                        ((v = e), n());
                      }),
                      i(p, m(a, `"` + a.family + `",sans-serif`)),
                      o(g, function (e) {
                        ((y = e), n());
                      }),
                      i(g, m(a, `"` + a.family + `",serif`)),
                      o(_, function (e) {
                        ((b = e), n());
                      }),
                      i(_, m(a, `"` + a.family + `",monospace`)));
                  });
              });
            }),
              typeof t == `object`
                ? (t.exports = s)
                : ((h.FontFaceObserver = s),
                  (h.FontFaceObserver.prototype.load = s.prototype.load)));
          })();
        },
      })),
      (P_ = () => {}),
      (F_ = h !== void 0),
      (I_ =
        F_ &&
        (n.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(n.userAgent))),
      (L_ = F_ && typeof h.requestIdleCallback == `function`),
      (R_ = L_ ? h.requestIdleCallback : setTimeout),
      (z_ = () => () => {}),
      (B_ = () => !0),
      (V_ = () => !1),
      (H_ = new Map()),
      (U_ = new Map()),
      (W_ = new Set()),
      (G_ = `:`),
      (K_ = F_ ? void 0 : new Set()),
      (q_ = `preload`),
      (J_ = Object.keys),
      (Y_ = `equals`),
      (X_ = r.createContext({})),
      (Z_ = r.createContext({})),
      (Q_ = []),
      ($_ = `default`),
      (ev = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (tv = class e {
        constructor(e, t) {
          (L(this, `resolver`, e),
            L(this, `cacheHash`, t),
            L(this, `promiseState`, ev.Pending),
            L(this, `preloadPromise`),
            L(this, `value`),
            L(this, `reason`),
            L(this, `read`, () => {
              if (this.promiseState === ev.Fulfilled) return this.value;
              throw this.promiseState === ev.Rejected
                ? this.reason
                : Error(`Need to call preload() before read()`);
            }),
            t !== void 0 && Ct(t, e));
        }
        static is(t) {
          return t instanceof e;
        }
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        then(e, t) {
          return this.promiseState === ev.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === ev.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== ev.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && K_ !== void 0 && K_.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = ev.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = ev.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && H_.has(this.cacheHash) ? H_.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!vt(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (nv = -1),
      (rv = -2),
      (iv = -3),
      (av = -4),
      (ov = -5),
      (sv = -6),
      (cv = -7),
      (lv = 2 ** 32 - 1),
      (uv = lv - 1),
      (dv = class extends Error {
        constructor(e, t, n, r) {
          (super(e),
            (this.name = `DevalueError`),
            (this.path = t.join(``)),
            (this.value = n),
            (this.root = r));
        }
      }),
      (fv = Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`)),
      (pv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/),
      (mv = typeof Uint8Array.fromBase64 == `function`),
      (hv = typeof process == `object` && process.versions?.node !== void 0),
      (gv = mv ? un : hv ? fn : mn),
      (_v = mv ? dn : hv ? pn : hn),
      (K = F_
        ? h
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (vv = 2),
      (yv = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (bv = { QueryCache: 0, CollectionUtilsCache: 1 }),
      (Sv = class {
        constructor() {
          (L(this, `payload`, Cn()), L(this, `isEmpty`, !0));
        }
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        toString() {
          if (!this.isEmpty)
            try {
              return vn(this.payload);
            } catch (e) {
              console.error(`Failed to serialize handover data.`, e);
              return;
            }
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (Cv = F_ ? void 0 : new Sv()),
      (wv = bv.CollectionUtilsCache),
      (Tv = new WeakMap()),
      (Ev = f(void 0)),
      (Dv = class {
        constructor(e, t) {
          (L(this, `collectionId`, t),
            L(this, `module`),
            L(this, `cacheMap`, new Map()),
            (this.module = new tv(async () => {
              try {
                let t = await e();
                return (V(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error(xt(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          let r = On(n),
            i = kn(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (Cv !== void 0) {
              if (vt(e)) return e.then((e) => (Cv.set(wv, i, e), e));
              Cv.set(wv, i, e);
            }
            return e;
          }
          if (En(wv, i)) {
            let e = Dn(wv, i);
            return (this.cacheMap.set(i, new tv(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = vt(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e](t, n)) : a?.[e](t, n);
          } catch (e) {
            (console.error(xt(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (Cv !== void 0 && Cv.set(wv, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new tv(() =>
            s
              .then((e) => (Cv !== void 0 && Cv.set(wv, i, e), e))
              .catch((e) => {
                console.error(xt(`Failed to call CollectionUtils method.`, e));
              })
          );
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
      }),
      (Ov = K.scheduler && `yield` in K.scheduler),
      (kv = K.scheduler && `postTask` in K.scheduler),
      (Av = new Set()),
      (jv = !I_),
      (Mv = /Mac/u),
      (Nv = /iPhone|iPod|iPad/iu),
      (Pv = /MacIntel/iu),
      (Fv = /Edg\//u),
      (Iv = /Chrome/u),
      (Lv = /Google Inc/u),
      (Rv = /Safari/u),
      (zv = /Apple Computer/u),
      (Bv = /Firefox\/\d+\.\d+$/u),
      (Vv = /Version\/([\d.]+)/u),
      (Hv = /FramerX/u),
      (Uv = /tablet|iPad|Nexus 9/iu),
      (Wv = /mobi/iu),
      (Gv = {}),
      (Kv = () => Gv),
      (qv = (e) => {
        Gv = e;
      }),
      (Jv = RegExp(`:([a-z]\\w*)`, `gi`)),
      (Yv = `framer_variant`),
      (Xv = 46),
      (Zv = 47),
      (Qv = (e, t) => e.charCodeAt(t)),
      ($v = (e, t) => e.lastIndexOf(t)),
      (ey = (e, t, n) => e.slice(t, n)),
      (ty = !1),
      (ny = `/`),
      (ry = (e) => e === Zv),
      (iy = new Set([`/404.html`, `/404`, `/404/`])),
      (ay = !1),
      (oy = r.createContext({ global: void 0, routes: {} })),
      (sy = 10),
      (cy = 1e4),
      (ly = (e) => `--view-transition-${e}`),
      (uy = {
        circle: {
          makeKeyframe: (e, t) => {
            let { x: n, y: r } = Cr(e);
            return t === `start`
              ? `clip-path: circle(0 at ${n}px ${r}px);`
              : `clip-path: circle(${Math.hypot(Math.max(n, h.innerWidth - n), Math.max(r, h.innerHeight - r))}px at ${n}px ${r}px);`;
          },
        },
        conic: {
          makeKeyframe: (e, t, n) => {
            let r = 0;
            return (
              ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
                (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
                (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
                (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
                (r = (e.sweepAngle / 360) * 100),
              `${ly(`conic-offset`)}: ${r}%;`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${ly(`conic-offset`)})`,
              r =
                (t === `exit` && e.angularDirection === `clockwise`) ||
                (t === `enter` && e.angularDirection === `counter-clockwise`),
              i = r ? `transparent` : `black`,
              a = r ? `black` : `transparent`,
              o = `conic-gradient(from `;
            return (
              (o += `${e.angle}deg at ${e.x} ${e.y}, `),
              (o += `${i} 0%, ${i} ${n}, `),
              (o += `${a} ${n}, ${a} 100%)`),
              `mask-image: ${o}; -webkit-mask-image: ${o};`
            );
          },
          makePropertyRules: () => `
        @property ${ly(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
        },
        inset: {
          makeKeyframe: (e, t) => {
            let { x: n, y: r } = Cr(e),
              i = h.innerHeight - r,
              a = h.innerWidth - n;
            return t === `start`
              ? `clip-path: inset(${r}px ${a}px ${i}px ${n}px round ${e.round}px);`
              : `clip-path: inset(0 round 0);`;
          },
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Sr(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${ly(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${ly(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${ly(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${ly(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${ly(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${ly(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (dy = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (fy = `view-transition-styles`),
      (py = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (my = () => {}),
      (gy = () => {
        (hy ||
          ((hy = document.createElement(`div`)),
          hy.setAttribute(`aria-live`, `assertive`),
          hy.setAttribute(`aria-atomic`, `true`),
          (hy.style.position = `absolute`),
          (hy.style.transform = `scale(0)`),
          document.body.append(hy)),
          setTimeout(() => {
            hy.textContent = document.title;
          }, 60));
      }),
      (vy =
        F_ &&
        typeof h.navigation?.back == `function` &&
        !(() => {
          if (n === void 0) return !1;
          let e = n.userAgent,
            t = e.indexOf(`Chrome/`),
            r = +e.slice(t + 7, e.indexOf(`.`, t));
          return r > 101 && r < 128;
        })() &&
        !Yn()),
      (yy = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (by = r.createContext(null)),
      (xy = (() => {
        let e = f(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (Sy = async () => {}),
      (Cy = { activeLocale: null, locales: [], setLocale: Sy }),
      (wy = (() => {
        let e = r.createContext(Cy);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (Ty = (() => {
        let e = r.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (Ey = new Set()),
      (Dy = (() => {
        let e = f({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (Oy = `__f_replay`),
      (ky = `__f_replay_ignore`),
      (Ay = () => F_),
      (jy =
        `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (My = (e) => {
        e.target?.closest?.(`#main`) &&
          (Ei(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (Ny = !1),
      (Xy = [ji]),
      (Yy = [ji]),
      (Jy = [ji]),
      (qy = [ji]),
      (Ky = [ji]),
      (Gy = [ji]),
      (Wy = [ji]),
      (Uy = [ji]),
      (Hy = [ji]),
      (Vy = [ji]),
      (By = [ji]),
      (zy = [ji]),
      (Ry = [ji]),
      (Ly = [ji]),
      (Iy = [ji]),
      (Fy = [ji]),
      (Py = [ji]),
      (Qy = class {
        constructor() {
          (He(Zy, 5, this),
            L(this, `render`, {
              markStart: () => this.markRenderStart(),
              markEnd: () => this.markRenderEnd(),
            }),
            L(this, `mutationEffects`, { measure: () => this.measureMutationEffects() }),
            L(this, `useInsertionEffects`, {
              markStart: () => this.markUseInsertionEffectsStart(),
              markRouterStart: () => this.markUseInsertionEffectRouterStart(),
              markEnd: () => this.markUseInsertionEffectsEnd(),
            }),
            L(this, `useLayoutEffects`, {
              markStart: () => this.markUseLayoutEffectsStart(),
              markRouterStart: () => this.markRouterUseLayoutEffectStart(),
              markEnd: () => this.markUseLayoutEffectsEnd(),
            }),
            L(this, `useEffects`, {
              markStart: () => this.markUseEffectsStart(),
              markRouterStart: () => this.markUseEffectsRouterStart(),
              markEnd: () => this.markUseEffectsEnd(),
              markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
            }),
            L(this, `browserRendering`, {
              hasStarted: !1,
              requestAnimationFrame: {
                markStart: () => this.markRafStart(),
                markEnd: () => this.markRafEnd(),
              },
              layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
            }),
            L(this, `unattributedHydrationOverhead`, {
              measure: () => this.measureUnattributedHydrationOverhead(),
            }));
        }
        markRenderStart() {
          performance.mark(`framer-hydration-start`);
        }
        markRenderEnd() {
          (performance.mark(`framer-hydration-render-end`),
            Mi(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        }
        markUseInsertionEffectsStart() {
          performance.mark(`framer-hydration-insertion-effects-start`);
        }
        markUseInsertionEffectRouterStart() {
          performance.mark(`framer-hydration-router-insertion-effect`);
        }
        markUseInsertionEffectsEnd() {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            Mi(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        }
        markUseLayoutEffectsStart() {
          performance.mark(`framer-hydration-layout-effects-start`);
        }
        markRouterUseLayoutEffectStart() {
          performance.mark(`framer-hydration-router-layout-effect`);
        }
        markUseLayoutEffectsEnd() {
          (performance.mark(`framer-hydration-layout-effects-end`),
            Mi(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        }
        markUseEffectsStart() {
          performance.mark(`framer-hydration-effects-start`);
        }
        markUseEffectsRouterStart() {
          performance.mark(`framer-hydration-router-effect`);
        }
        markUseEffectsAreSynchronous() {
          performance.mark(`framer-hydration-effects-sync`);
        }
        markUseEffectsEnd() {
          (performance.mark(`framer-hydration-effects-end`),
            Mi(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        }
        markRafStart() {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        }
        markRafEnd() {
          (performance.mark(`framer-hydration-browser-raf-end`),
            Mi(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        }
        markLayoutStylePaintEnd() {
          (performance.mark(`framer-hydration-first-paint`),
            Mi(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            Mi(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        }
        measureMutationEffects() {
          Mi(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        }
        measureUnattributedHydrationOverhead() {
          Mi(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        }
      }),
      (Zy = Ze(null)),
      et(Zy, 1, `markRenderStart`, Xy, Qy),
      et(Zy, 1, `markRenderEnd`, Yy, Qy),
      et(Zy, 1, `markUseInsertionEffectsStart`, Jy, Qy),
      et(Zy, 1, `markUseInsertionEffectRouterStart`, qy, Qy),
      et(Zy, 1, `markUseInsertionEffectsEnd`, Ky, Qy),
      et(Zy, 1, `markUseLayoutEffectsStart`, Gy, Qy),
      et(Zy, 1, `markRouterUseLayoutEffectStart`, Wy, Qy),
      et(Zy, 1, `markUseLayoutEffectsEnd`, Uy, Qy),
      et(Zy, 1, `markUseEffectsStart`, Hy, Qy),
      et(Zy, 1, `markUseEffectsRouterStart`, Vy, Qy),
      et(Zy, 1, `markUseEffectsAreSynchronous`, By, Qy),
      et(Zy, 1, `markUseEffectsEnd`, zy, Qy),
      et(Zy, 1, `markRafStart`, Ry, Qy),
      et(Zy, 1, `markRafEnd`, Ly, Qy),
      et(Zy, 1, `markLayoutStylePaintEnd`, Iy, Qy),
      et(Zy, 1, `measureMutationEffects`, Fy, Qy),
      et(Zy, 1, `measureUnattributedHydrationOverhead`, Py, Qy),
      Ge(Zy, Qy),
      (eb = !1),
      (tb = { Start: Li, End: Ri }),
      (nb = class extends Error {}),
      (rb = class extends b {
        constructor(e) {
          (super(e), (this.state = { error: void 0, forceUpdateKey: e.forceUpdateKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.forceUpdateKey !== t.forceUpdateKey) {
            let n = { forceUpdateKey: e.forceUpdateKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof nb)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return zi(e, t);
        }
      }),
      (ib = Object.freeze([])),
      (ob = new Set()),
      (sb = class {
        constructor() {
          (L(this, `observers`, new Set()), L(this, `transactions`, {}));
        }
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (cb = (() => {
        function e(e) {
          return (
            ta(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            na(e) ? e : new db(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : na(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              na(r) ? (t[n] = r.get()) : (t[n] = r);
            }
            return t;
          }),
          e
        );
      })()),
      (lb = `onUpdate`),
      (ub = `finishTransaction`),
      (db = class {
        constructor(e) {
          (L(this, `value`, e), L(this, `observers`, new sb()));
        }
        static interpolationFor(e, t) {
          if (na(e)) return ra(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (na(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      ((e) => {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: aa(e.x, t.x), y: aa(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }));
        function t(e, t) {
          return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
        }
        e.center = t;
        function n(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e) => {
              ((t += e.x), (n += e.y));
            }),
            { x: t / e.length, y: n / e.length }
          );
        }
        e.centroid = n;
        function r(t) {
          let n = e.centroid(t),
            r = new Map();
          for (let e = 0; e < t.length; e++) {
            let i = t[e];
            i && r.set(i, Math.atan2(i.y - n.y, i.x - n.x));
          }
          return t.sort((e, t) => (r.get(e) ?? 0) - (r.get(t) ?? 0));
        }
        e.sortClockwise = r;
      })((sa ||= {})),
      (fb = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (pb = new (O_().Hsluv)()),
      (mb = {
        rgb: RegExp(
          `rgb[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        rgba: RegExp(
          `rgba[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsl: RegExp(
          `hsl[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsla: RegExp(
          `hsla[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsv: RegExp(
          `hsv[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsva: RegExp(
          `hsva[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
        hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
        hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
      }),
      (hb =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (gb = (e) => {
        let { r: t, g: n, b: r, a: i } = ja(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (_b = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        Na({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (vb = (e) => {
        let { r: t, g: n, b: r, a: i } = ja(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (yb = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        Na({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (bb = class e {
        constructor(e) {
          (L(this, `format`, `p3`),
            L(this, `r`),
            L(this, `g`),
            L(this, `b`),
            L(this, `a`),
            (this.r = e.r ?? 0),
            (this.g = e.g ?? 0),
            (this.b = e.b ?? 0),
            (this.a = e.a ?? 1));
        }
        hsv() {
          return Pa(this);
        }
        rgb() {
          return Ra(this);
        }
        hsl() {
          return _a(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(Ia(t));
            case `srgb`:
              return new e(La(Ia(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            La({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = q(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = ka(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!R(t) || !q.isP3String(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (xb = new Map()),
      (q = (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = xb.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (xb.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = za(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          } else return;
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && Ea(e) !== !1),
          (e.isColorObject = (e) =>
            B(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => ga(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && bb.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...fa(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = ba(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = ba(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = ga(e.r, e.g, e.b, !0);
            for (let e of Object.keys(fb)) if (fb[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: ca(i, [0, 1], [t.r, r.r], a),
                g: ca(i, [0, 1], [t.g, r.g], a),
                b: ca(i, [0, 1], [t.b, r.b], a),
                a: ca(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: ca(i, [0, 1], [u, u + f], a),
                s: ca(i, [0, 1], [c.s, l.s], a),
                l: ca(i, [0, 1], [c.l, l.l], a),
                a: ca(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(pa(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => _a(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !!(
              (t.toLowerCase().slice(-5) === `color` || t === `fill` || t === `stroke`) &&
              typeof n == `string` &&
              e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        let r = ot([0, 255], [0, 1]);
        function i(e) {
          e = r(e);
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: r, b: a } = e.toRgb(t);
            return 0.2126 * i(n) + 0.7152 * i(r) + 0.0722 * i(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (Sb = (e) => e instanceof Qe),
      (Cb = k_().EventEmitter),
      (wb = class {
        constructor() {
          L(this, `_emitter`, new Cb());
        }
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (Tb = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (Eb = K.requestAnimationFrame || Tb),
      (Db = (e) => Eb(e)),
      (Ob = 1 / 60),
      (kb = class extends wb {
        constructor(e = !1) {
          (super(),
            L(this, `_started`, !1),
            L(this, `_frame`, 0),
            L(this, `_frameTasks`, []),
            L(this, `tick`, () => {
              this._started &&
                (Db(this.tick),
                this.emit(`update`, this._frame, Ob),
                this.emit(`render`, this._frame, Ob),
                this._processFrameTasks(),
                this._frame++);
            }),
            e && this.start());
        }
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          Ob = e;
        }
        static get TimeStep() {
          return Ob;
        }
        start() {
          return this._started
            ? this
            : ((this._frame = 0), (this._started = !0), Db(this.tick), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * Ob;
        }
      }),
      (Ab = new kb()),
      (jb = { target: Ga() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (J = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => jb.target,
        hasRestrictions: () => {
          let e = jb.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (Mb = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      je({
        borderTopWidth: Mb(`y`),
        borderLeftWidth: Mb(`x`),
        borderRightWidth: Mb(`x`),
        borderBottomWidth: Mb(`y`),
      }),
      (Nb = r.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (Pb = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (Fb = {
        ...Pb,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (Ib = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (Lb = { ...Ib, fontWeight: 500 }),
      (Rb = {
        ...Ib,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (zb = (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = to(sa.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(sa(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => sa.distance(e.a, e.b)),
          e
        );
      })()),
      (Y = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => Y.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: ia(e.x, t),
          y: ia(e.y, t),
          width: ia(e.width, t),
          height: ia(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: Y.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: Y.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: sa.distance(t, n), height: sa.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(Y.minX)), y: Math.min(...e.map(Y.minY)) },
            n = { x: Math.max(...e.map(Y.maxX)), y: Math.max(...e.map(Y.maxY)) };
          return Y.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: Y.minX(e), y: Y.minY(e) },
          { x: Y.minX(e), y: Y.maxY(e) },
          { x: Y.maxX(e), y: Y.minY(e) },
          { x: Y.maxX(e), y: Y.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < Y.minX(e) ||
            t.x > Y.maxX(e) ||
            t.y < Y.minY(e) ||
            t.y > Y.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of Y.points(t)) if (!Y.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= Y.maxX(e) || Y.maxX(t) <= e.x || t.y >= Y.maxY(e) || Y.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = Y.maxX(e),
            r = Y.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = Y.maxY(e),
            r = Y.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => t.find((t) => Y.intersects(t, e)) === void 0,
        isEqual: (e, t) => Y.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > Y.maxX(e) && (n = t.x - Y.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > Y.maxY(e) && (r = t.y - Y.maxY(e)),
            sa.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: Y.minX(e), y: Y.minY(e) },
            r = { x: Y.minX(t), y: Y.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = Y.minX(e),
            r = Y.minY(e),
            i = Y.maxX(e),
            a = Y.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = Y.cornerPoints(e);
          return [zb(t, n), zb(n, r), zb(r, i), zb(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  H(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              H(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  H(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              H(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = zb(t, Y.center(e)),
            r = Y.edges(e);
          for (let e = 0; e < r.length; e++) {
            let t = r[e];
            if (t && zb.intersection(n, t, !0)) {
              let n = Bb[e];
              return (V(n, () => `Invalid edge name: ${JSON.stringify(Bb)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          V(r, `Rect array is empty`);
          let i = Y.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            V(o);
            let s = Y.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      (Bb = [`top`, `right`, `bottom`, `left`]),
      (Vb = {
        quickfix: (e) => (
          (no(e.widthType) || no(e.heightType)) && (e.aspectRatio = null),
          U(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || no(e.widthType) || U(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || no(e.heightType) || U(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (Hb = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = Vb.quickfix({
              left: U(t) || na(t),
              right: U(n) || na(n),
              top: U(r) || na(r),
              bottom: U(i) || na(i),
              widthType: ro(a),
              heightType: ro(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = cb.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = cb.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? cb.getNumber(t) : null,
              right: d.right ? cb.getNumber(n) : null,
              top: d.top ? cb.getNumber(r) : null,
              bottom: d.bottom ? cb.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? cb.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? cb.getNumber(t?.sizing.height) : null,
            c = lo(e.left, e.right);
          if (o && U(c)) i = o - c;
          else if (n && no(e.widthType)) i = n.width;
          else if (U(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                H(e.widthType);
            }
          let l = lo(e.top, e.bottom);
          if (s && U(l)) a = s - l;
          else if (n && no(e.heightType)) a = n.height;
          else if (U(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                H(e.heightType);
            }
          return co(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = Hb.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? cb.getNumber(l.width) : null,
            d = l ? cb.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? Y.pixelAligned(f) : f;
        },
      }),
      (Ub = 200),
      (Wb = 200),
      (Gb = r.createContext({ parentSize: 0 })),
      (Kb = (e) => {
        let t = vo(),
          { parentSize: n, children: i } = e,
          a = r.useMemo(() => ({ parentSize: n }), [bo(n), xo(n)]);
        return t === 1
          ? i
            ? y(A, { children: i })
            : null
          : y(Gb.Provider, { value: a, children: i });
      }),
      (qb = ((e) => (
        (e.Boolean = `boolean`),
        (e.Number = `number`),
        (e.String = `string`),
        (e.RichText = `richtext`),
        (e.FusedNumber = `fusednumber`),
        (e.Enum = `enum`),
        (e.SegmentedEnum = `segmentedenum`),
        (e.Color = `color`),
        (e.Image = `image`),
        (e.ResponsiveImage = `responsiveimage`),
        (e.File = `file`),
        (e.ComponentInstance = `componentinstance`),
        (e.Slot = `slot`),
        (e.Array = `array`),
        (e.EventHandler = `eventhandler`),
        (e.ChangeHandler = `changehandler`),
        (e.Transition = `transition`),
        (e.BoxShadow = `boxshadow`),
        (e.Link = `link`),
        (e.Date = `date`),
        (e.Object = `object`),
        (e.Font = `font`),
        (e.PageScope = `pagescope`),
        (e.ScrollSectionRef = `scrollsectionref`),
        (e.CustomCursor = `customcursor`),
        (e.Border = `border`),
        (e.Cursor = `cursor`),
        (e.Padding = `padding`),
        (e.BorderRadius = `borderradius`),
        (e.Gap = `gap`),
        (e.CollectionReference = `collectionreference`),
        (e.MultiCollectionReference = `multicollectionreference`),
        (e.TrackingId = `trackingid`),
        (e.VectorSetItem = `vectorsetitem`),
        (e.LinkRelValues = `linkrelvalues`),
        (e.Location = `location`),
        e
      ))(qb || {})),
      (Jb = r.createContext(void 0)),
      (Yb = new Set()),
      (Zb = `style[data-framer-css-ssr-minified]`),
      (Qb = (() => {
        if (!Zn()) return new Set();
        let e = document.querySelector(Zb)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : new Set();
      })()),
      ($b = `data-framer-css-ssr`),
      (ex = (e, t, n) =>
        r.forwardRef((i, a) => {
          let { sheet: o, cache: s } = r.useContext(Jb) ?? {},
            c = n;
          if (!Zn()) {
            ct(t) && (t = t(Do(), i));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            nx.add(e, c);
          }
          return (
            m(() => {
              (c && Qb.has(c)) ||
                (ct(t)
                  ? t(Do(), i)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && Eo(e, o, s));
            }, []),
            y(e, { ...i, ref: a })
          );
        })),
      (tx = class {
        constructor() {
          (L(this, `styles`, new Set()), L(this, `componentIds`, new Set()));
        }
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (nx = new tx()),
      (rx = [
        `[data-framer-component-type="DeprecatedRichText"] { cursor: inherit; }`,
        `
[data-framer-component-type="DeprecatedRichText"] .text-styles-preset-reset {
    --framer-font-family: Inter, Inter Placeholder, sans-serif;
    --framer-font-style: normal;
    --framer-font-weight: 500;
    --framer-text-color: #000;
    --framer-font-size: 16px;
    --framer-letter-spacing: 0;
    --framer-text-transform: none;
    --framer-text-decoration: none;
    --framer-line-height: 1.2em;
    --framer-text-alignment: start;
    --framer-font-open-type-features: normal;
    --font-variation-settings: normal;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] p,
[data-framer-component-type="DeprecatedRichText"] div,
[data-framer-component-type="DeprecatedRichText"] h1,
[data-framer-component-type="DeprecatedRichText"] h2,
[data-framer-component-type="DeprecatedRichText"] h3,
[data-framer-component-type="DeprecatedRichText"] h4,
[data-framer-component-type="DeprecatedRichText"] h5,
[data-framer-component-type="DeprecatedRichText"] h6 {
    margin: 0;
    padding: 0;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] p,
[data-framer-component-type="DeprecatedRichText"] div,
[data-framer-component-type="DeprecatedRichText"] h1,
[data-framer-component-type="DeprecatedRichText"] h2,
[data-framer-component-type="DeprecatedRichText"] h3,
[data-framer-component-type="DeprecatedRichText"] h4,
[data-framer-component-type="DeprecatedRichText"] h5,
[data-framer-component-type="DeprecatedRichText"] h6,
[data-framer-component-type="DeprecatedRichText"] li,
[data-framer-component-type="DeprecatedRichText"] ol,
[data-framer-component-type="DeprecatedRichText"] ul,
[data-framer-component-type="DeprecatedRichText"] span:not([data-text-fill]) {
    font-family: var(--framer-font-family, Inter, Inter Placeholder, sans-serif);
    font-style: var(--framer-font-style, normal);
    font-weight: var(--framer-font-weight, 400);
    color: var(--framer-text-color, #000);
    font-size: var(--framer-font-size, 16px);
    letter-spacing: var(--framer-letter-spacing, 0);
    text-transform: var(--framer-text-transform, none);
    text-decoration: var(--framer-text-decoration, none);
    line-height: var(--framer-line-height, 1.2em);
    text-align: var(--framer-text-alignment, start);
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] p:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] div:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h1:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h2:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h3:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h4:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h5:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h6:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] ol:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] ul:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] .framer-image:not(:first-child) {
    margin-top: var(--framer-paragraph-spacing, 0);
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] span[data-text-fill] {
    display: inline-block;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a,
[data-framer-component-type="DeprecatedRichText"] a span:not([data-text-fill]) {
    font-family: var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
    font-style: var(--framer-link-font-style, var(--framer-font-style, normal));
    font-weight: var(--framer-link-font-weight, var(--framer-font-weight, 400));
    color: var(--framer-link-text-color, var(--framer-text-color, #000));
    font-size: var(--framer-link-font-size, var(--framer-font-size, 16px));
    text-transform: var(--framer-link-text-transform, var(--framer-text-transform, none));
    text-decoration: var(--framer-link-text-decoration, var(--framer-text-decoration, none));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a:hover,
[data-framer-component-type="DeprecatedRichText"] a:hover span:not([data-text-fill]) {
    font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));
    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));
    color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
    font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));
    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current],
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current] span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));
    font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));
    color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
    font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));
    text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
    text-decoration: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover,
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
    font-style: var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
    color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
    font-size: var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))));
    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] strong {
    font-weight: bolder;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] em {
    font-style: italic;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] .framer-image {
    display: block;
    max-width: 100%;
    height: auto;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] ul,
[data-framer-component-type="DeprecatedRichText"] ol {
    display: table;
    width: 100%;
    padding-left: 0;
    margin: 0;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] li {
    display: table-row;
    counter-increment: list-item;
    list-style: none;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] ol > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: counter(list-item) ".";
    white-space: nowrap;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] ul > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: "•";
}
`,
      ]),
      (ix = ((e) => (
        (e.Padding = `--framer-input-padding`),
        (e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`),
        (e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`),
        (e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`),
        (e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`),
        (e.CornerShape = `--framer-input-corner-shape`),
        (e.BorderColor = `--framer-input-border-color`),
        (e.BorderTopWidth = `--framer-input-border-top-width`),
        (e.BorderRightWidth = `--framer-input-border-right-width`),
        (e.BorderBottomWidth = `--framer-input-border-bottom-width`),
        (e.BorderLeftWidth = `--framer-input-border-left-width`),
        (e.BorderStyle = `--framer-input-border-style`),
        (e.Background = `--framer-input-background`),
        (e.FontFamily = `--framer-input-font-family`),
        (e.FontWeight = `--framer-input-font-weight`),
        (e.FontSize = `--framer-input-font-size`),
        (e.FontColor = `--framer-input-font-color`),
        (e.FontStyle = `--framer-input-font-style`),
        (e.FontLetterSpacing = `--framer-input-font-letter-spacing`),
        (e.FontTextAlignment = `--framer-input-font-text-alignment`),
        (e.FontLineHeight = `--framer-input-font-line-height`),
        (e.FontOpenType = `--framer-input-font-open-type-features`),
        (e.FontVariationAxes = `--framer-input-font-variation-axes`),
        (e.PlaceholderColor = `--framer-input-placeholder-color`),
        (e.BoxShadow = `--framer-input-box-shadow`),
        (e.FocusedBorderColor = `--framer-input-focused-border-color`),
        (e.FocusedBorderWidth = `--framer-input-focused-border-width`),
        (e.FocusedBorderStyle = `--framer-input-focused-border-style`),
        (e.FocusedBackground = `--framer-input-focused-background`),
        (e.FocusedBoxShadow = `--framer-input-focused-box-shadow`),
        (e.FocusedTransition = `--framer-input-focused-transition`),
        (e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`),
        (e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`),
        (e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`),
        (e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`),
        (e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`),
        (e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`),
        (e.InvalidTextColor = `--framer-input-invalid-text-color`),
        (e.IconBackgroundImage = `--framer-input-icon-image`),
        (e.IconMaskImage = `--framer-input-icon-mask-image`),
        (e.IconColor = `--framer-input-icon-color`),
        (e.IconContent = `--framer-input-icon-content`),
        (e.WrapperHeight = `--framer-input-wrapper-height`),
        e
      ))(ix || {})),
      (X = ix),
      (ax = `framer-form-input`),
      (ox = `framer-form-input-wrapper`),
      (sx = `framer-form-input-empty`),
      (cx = `framer-form-input-forced-focus`),
      (lx = `framer-form-input-forced-checked`),
      (Z = (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (V(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${Oo(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            V(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (ux = [
        Z(`.${ax}`, {
          padding: Z.variable(X.Padding),
          background: `transparent`,
          fontFamily: Z.variable(X.FontFamily),
          fontWeight: Z.variable(X.FontWeight),
          fontSize: Z.variable(X.FontSize),
          fontStyle: Z.variable(X.FontStyle),
          color: Z.variable(X.FontColor),
          fontFeatureSettings: Z.variable(X.FontOpenType),
          fontVariationSettings: Z.variable(X.FontVariationAxes),
          border: `none`,
          textOverflow: `ellipsis`,
          whiteSpace: `nowrap`,
          overflow: `hidden`,
          width: `100%`,
          height: Z.variable(X.WrapperHeight, `100%`),
          letterSpacing: Z.variable(X.FontLetterSpacing),
          textAlign: Z.variable(X.FontTextAlignment),
          lineHeight: Z.variable(X.FontLineHeight),
        }),
        Z(`.${ax}:focus-visible`, { outline: `none` }),
      ]),
      (dx = [Z(`.${ox}`, { overflow: `hidden` })]),
      (fx = `var(${X.BorderTopWidth}) var(${X.BorderRightWidth}) var(${X.BorderBottomWidth}) var(${X.BorderLeftWidth})`),
      (px = [
        `.${ox}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${X.BorderRadiusTopLeft});
        border-top-right-radius: var(${X.BorderRadiusTopRight});
        border-bottom-right-radius: var(${X.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${X.BorderRadiusBottomLeft});
        corner-shape: var(${X.CornerShape});
        border-color: var(${X.BorderColor});
        border-top-width: var(${X.BorderTopWidth});
        border-right-width: var(${X.BorderRightWidth});
        border-bottom-width: var(${X.BorderBottomWidth});
        border-left-width: var(${X.BorderLeftWidth});
        border-style: var(${X.BorderStyle});
        transition: var(${X.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`,
      ]),
      (mx = `customError`),
      (hx = `valid`),
      (gx = 10),
      (_x = 8),
      (vx = 16),
      (yx = {
        backgroundRepeat: `no-repeat`,
        backgroundSize: `${vx}px`,
        maskRepeat: `no-repeat`,
        maskSize: `${vx}px`,
        backgroundColor: Z.variable(X.IconColor),
      }),
      (bx = {
        content: ``,
        display: `block`,
        position: `absolute`,
        right: 0,
        top: 0,
        bottom: 0,
        width: `${vx}px`,
        boxSizing: `content-box`,
        padding: Z.variable(X.Padding),
        border: `none`,
        pointerEvents: `none`,
        ...yx,
      }),
      (xx = `--list-style-type`),
      (Sx = `--max-list-digits`),
      (Cx = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]),
      (wx = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (Tx = { display: `inline-block` }),
      (Ex = { display: `block` }),
      (Dx = [
        `
        [data-framer-component-type="RichTextContainer"] {
            display: ${wx.display};
            flex-direction: ${wx.flexDirection};
            justify-content: ${wx.justifyContent};
            outline: none;
            flex-shrink: 0;
        }
    `,
        `
        p.framer-text,
        div.framer-text,
        figure.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        ol.framer-text,
        ul.framer-text {
            margin: 0;
            padding: 0;
        }
    `,
        `
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text,
        mark.framer-text,
        span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
            font-style: var(--framer-font-style-preview, var(--framer-blockquote-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-font-weight-preview, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-text-color, #000));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            text-transform: var(--framer-blockquote-text-transform, var(--framer-text-transform, none));
            text-decoration-line: var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial));
            text-decoration-style: var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial));
            text-decoration-color: var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial));
            text-decoration-thickness: var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial));
            text-decoration-skip-ink: var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial));
            text-underline-offset: var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
            text-align: var(--framer-blockquote-text-alignment, var(--framer-text-alignment, start));
            -webkit-text-stroke-width: var(--framer-text-stroke-width, initial);
            -webkit-text-stroke-color: var(--framer-text-stroke-color, initial);
            -moz-font-feature-settings: var(--framer-font-open-type-features, initial);
            -webkit-font-feature-settings: var(--framer-font-open-type-features, initial);
            font-feature-settings: var(--framer-font-open-type-features, initial);
            font-variation-settings: var(--framer-font-variation-axes-preview, var(--framer-font-variation-axes, normal));
            text-wrap: var(--framer-text-wrap-override, var(--framer-text-wrap));
        }
    `,
        `
        mark.framer-text,
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text {
            background-color: var(--framer-blockquote-text-background-color, var(--framer-text-background-color, initial));
            border-radius: var(--framer-blockquote-text-background-radius, var(--framer-text-background-radius, initial));
            corner-shape: var(--framer-blockquote-text-background-corner-shape, var(--framer-text-background-corner-shape, initial));
            padding: var(--framer-blockquote-text-background-padding, var(--framer-text-background-padding, initial));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            p.framer-text,
            div.framer-text,
            h1.framer-text,
            h2.framer-text,
            h3.framer-text,
            h4.framer-text,
            h5.framer-text,
            h6.framer-text,
            li.framer-text,
            ol.framer-text,
            ul.framer-text,
            span.framer-text:not([data-text-fill]) {
                color: ${Lo([`--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                -webkit-text-stroke-color: ${Lo([`--framer-text-stroke-color`], `initial`)};
            }

            mark.framer-text {
                background-color: ${Lo([`--framer-blockquote-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `,
        `
        .framer-fit-text .framer-text {
            white-space: nowrap;
            white-space-collapse: preserve;
        }
    `,
        `
        strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold, var(--framer-font-family-bold));
            font-style: var(--framer-blockquote-font-style-bold, var(--framer-font-style-bold));
            font-weight: var(--framer-blockquote-font-weight-bold, var(--framer-font-weight-bold, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold, var(--framer-font-variation-axes-bold));
        }
    `,
        `
        em.framer-text {
            font-family: var(--framer-blockquote-font-family-italic, var(--framer-font-family-italic));
            font-style: var(--framer-blockquote-font-style-italic, var(--framer-font-style-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-italic, var(--framer-font-weight-italic));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-italic, var(--framer-font-variation-axes-italic));
        }
    `,
        `
        em.framer-text > strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold-italic, var(--framer-font-family-bold-italic));
            font-style: var(--framer-blockquote-font-style-bold-italic, var(--framer-font-style-bold-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-bold-italic, var(--framer-font-weight-bold-italic, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold-italic, var(--framer-font-variation-axes-bold-italic));
        }
    `,
        `
        p.framer-text:not(:first-child),
        div.framer-text:not(:first-child),
        h1.framer-text:not(:first-child),
        h2.framer-text:not(:first-child),
        h3.framer-text:not(:first-child),
        h4.framer-text:not(:first-child),
        h5.framer-text:not(:first-child),
        h6.framer-text:not(:first-child),
        ol.framer-text:not(:first-child),
        ul.framer-text:not(:first-child),
        blockquote.framer-text:not(:first-child),
        table.framer-text:not(:first-child),
        figure.framer-text:not(:first-child),
        .framer-image.framer-text:not(:first-child) {
            margin-top: var(--framer-blockquote-paragraph-spacing, var(--framer-paragraph-spacing, 0));
        }
    `,
        `
        li.framer-text > ul.framer-text:nth-child(2),
        li.framer-text > ol.framer-text:nth-child(2) {
            margin-top: 0;
        }
    `,
        `
        .framer-text[data-text-fill] {
            display: ${Tx.display};
            background-clip: text;
            -webkit-background-clip: text;
            /* make this a transparent color if you want to visualise the clipping  */
            -webkit-text-fill-color: transparent;
            padding: max(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / 2));
            margin: min(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / -2));
        }
    `,
        `
        code.framer-text,
        code.framer-text span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text,
            code.framer-text span.framer-text:not([data-text-fill]) {
                color: ${Lo([`--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
            }
        }
    `,
        `
        blockquote.framer-text {
            margin-block-start: initial;
            margin-block-end: initial;
            margin-inline-start: initial;
            margin-inline-end: initial;
            unicode-bidi: initial;
        }
    `,
        `
        a.framer-text,
        a.framer-text span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link],
        span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none)));
            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */
            cursor: var(--framer-custom-cursors, pointer);
            /* Don't inherit background styles from any parent text style. */
            background-color: initial;
            border-radius: var(--framer-link-text-background-radius, initial);
            corner-shape: var(--framer-link-text-background-corner-shape, initial);
            padding: var(--framer-link-text-background-padding, initial);
        }
    `,
        `
        a.framer-text,
        span.framer-text[data-nested-link] {
            color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            /* Don't inherit background styles from any parent text style. */
            background-color: var(--framer-link-text-background-color, initial);
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text,
            span.framer-text[data-nested-link] {
                color: ${Lo([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Lo([`--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${Lo([`--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
    code.framer-text a.framer-text,
    code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
    code.framer-text span.framer-text[data-nested-link],
    code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
        font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
        font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
        font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
        color: inherit;
        font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
    }
`,
        `
    code.framer-text a.framer-text,
    code.framer-text span.framer-text[data-nested-link] {
        color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
    }
`,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text,
        code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-nested-link],
        code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            color: ${Lo([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
`,
        `
        a.framer-text:hover,
        a.framer-text:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link]:hover,
        span.framer-text[data-nested-link]:hover span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-blockquote-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-text-background-radius, var(--framer-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-text-background-corner-shape, var(--framer-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-text-background-padding, var(--framer-text-background-padding, initial)));
        }
    `,
        `
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: ${Lo([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
            background-color: ${Lo([`--framer-link-hover-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            text-decoration-color: ${Lo([`--framer-link-hover-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
        }
    }
    `,
        `
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: ${Lo([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
   `,
        `
        a.framer-text[data-framer-page-link-current],
        a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
            border-radius: var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial));
            corner-shape: var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial));
            padding: var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial));
        }
    `,
        `
        a.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            background-color: var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current],
            span.framer-text[data-framer-page-link-current]{
                color: ${Lo([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Lo([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
                text-decoration-color: ${Lo([`--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-code-font-style, var(--framer-font-style, normal));
            font-weight: var(--framer-code-font-weight, var(--framer-font-weight, 400));
            color: inherit;
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current],
            code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current],
            code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
                color: ${Lo([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Lo([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `,
        `
        a.framer-text[data-framer-page-link-current]:hover,
        a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial)));
        }
    `,
        `
        a.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, initial)));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current]:hover,
            span.framer-text[data-framer-page-link-current]:hover {
                color: ${Lo([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Lo([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${Lo([`--framer-link-hover-text-decoration-color`, `--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current]:hover,
        code.framer-text span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current]:hover,
            code.framer-text a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current]:hover,
            code.framer-text span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
                color: ${Lo([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Lo([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
            }
        }
    `,
        `
        .framer-image.framer-text {
            display: ${Ex.display};
            max-width: 100%;
            height: auto;
        }
    `,
        `
        .text-styles-preset-reset.framer-text {
            --framer-font-family: Inter, Inter Placeholder, sans-serif;
            --framer-font-style: normal;
            --framer-font-weight: 500;
            --framer-text-color: #000;
            --framer-font-size: 16px;
            --framer-letter-spacing: 0;
            --framer-text-transform: none;
            --framer-text-decoration: none;
            --framer-text-decoration-style: none;
            --framer-text-decoration-color: none;
            --framer-text-decoration-thickness: none;
            --framer-text-decoration-skip-ink: none;
            --framer-text-decoration-offset: none;
            --framer-line-height: 1.2em;
            --framer-text-alignment: start;
            --framer-font-open-type-features: normal;
            --framer-text-background-color: initial;
            --framer-text-background-radius: initial;
            --framer-text-background-corner-shape: initial;
            --framer-text-background-padding: initial;
        }
    `,
        `
        ol.framer-text {
            --list-style-type: decimal;
        }
    `,
        `
        ul.framer-text,
        ol.framer-text {
            padding-inline-start: 0;
            position: relative;
        }
    `,
        `
        li.framer-text {
            counter-increment: list-item;
            list-style: none;
            padding-inline-start: 2ch;
        }
    `,
        `
        ol.framer-text > li.framer-text {
            padding-inline-start: calc(calc(var(${Sx}, 1) + 1) * 1ch);
        }
    `,
        `
        ol.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: counter(list-item, var(--list-style-type)) ".";
            font-variant-numeric: tabular-nums;
        }
    `,
        `
        ul.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: "•";
        }
    `,
        `
        .framer-table-wrapper {
            overflow-x: auto;
        }
    `,
        `
        table.framer-text,
        .framer-table-wrapper table.framer-text {
            border-collapse: separate;
            border-spacing: 0;
            table-layout: auto;
            word-break: normal;
            width: 100%;
        }
    `,
        `
        td.framer-text,
        th.framer-text {
            min-width: 16ch;
            overflow-wrap: anywhere;
            vertical-align: top;
        }
    `,
        `
        ${Ro(`.framer-text-module[data-width="fill"]`, `:first-child`)} {
            width: 100% !important;
        }
    `,
      ]),
      (Ox = `--text-truncation-display-inline-for-safari-16`),
      (kx = `--text-truncation-display-none-for-safari-16`),
      (Ax = `--text-truncation-line-break-for-safari-16`),
      (jx = [
        `div.framer-text`,
        `p.framer-text`,
        `h1.framer-text`,
        `h2.framer-text`,
        `h3.framer-text`,
        `h4.framer-text`,
        `h5.framer-text`,
        `h6.framer-text`,
        `ol.framer-text`,
        `ul.framer-text`,
        `li.framer-text`,
        `blockquote.framer-text`,
        `.framer-text.framer-image`,
      ]),
      (Mx = `(background: -webkit-named-image(i))`),
      (Nx = `(contain-intrinsic-size: inherit)`),
      (Px = [
        `@supports ${Mx} and (not ${Nx}) {
        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */
        ${jx.join(`, `)} { display: var(${Ox}, revert) }

        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */
        ${jx.map((e) => `${e}::after`).join(`, `)} { content: var(${Ax}); white-space: pre; }

        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */
        .framer-text.framer-text-module,
        .framer-text.framer-table-wrapper { display: var(${kx}, revert) }

        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */
        p.framer-text[data-text-fill] { display: var(${Ox}, ${Tx.display}) }
    }`,
      ]),
      (Fx = `--framer-will-change-override`),
      (Ix = `--framer-will-change-effect-override`),
      (Lx = `--framer-will-change-filter-override`),
      (Rx = `--overflow-clip-fallback`),
      (zx = `--one-if-corner-shape-supported`),
      (Bx = (e) => {
        let t = [
            `[data-framer-component-type="Text"] { cursor: inherit; }`,
            `[data-framer-component-text-autosized] * { white-space: pre; }`,
            `
[data-framer-component-type="Text"] > * {
    text-align: var(--framer-text-alignment, start);
}`,
            `
[data-framer-component-type="Text"] span span,
[data-framer-component-type="Text"] p span,
[data-framer-component-type="Text"] h1 span,
[data-framer-component-type="Text"] h2 span,
[data-framer-component-type="Text"] h3 span,
[data-framer-component-type="Text"] h4 span,
[data-framer-component-type="Text"] h5 span,
[data-framer-component-type="Text"] h6 span {
    display: block;
}`,
            `
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span {
    display: unset;
}`,
            `
[data-framer-component-type="Text"] div div span,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span,
[data-framer-component-type="Text"] a {
    font-family: var(--font-family);
    font-style: var(--font-style);
    font-weight: min(calc(var(--framer-font-weight-increase, 0) + var(--font-weight, 400)), 900);
    color: var(--text-color);
    letter-spacing: var(--letter-spacing);
    font-size: var(--font-size);
    text-transform: var(--text-transform);
    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);
    --text-underline-offset: var(--framer-text-decoration-offset);
    line-height: var(--line-height);
}`,
            `
[data-framer-component-type="Text"] div div span,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span,
[data-framer-component-type="Text"] a {
    --font-family: var(--framer-font-family);
    --font-style: var(--framer-font-style);
    --font-weight: var(--framer-font-weight);
    --text-color: var(--framer-text-color);
    --letter-spacing: var(--framer-letter-spacing);
    --font-size: var(--framer-font-size);
    --text-transform: var(--framer-text-transform);
    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);
    --text-underline-offset: var(--framer-text-decoration-offset);
    --line-height: var(--framer-line-height);
}`,
            `
[data-framer-component-type="Text"] a,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] a span span span,
[data-framer-component-type="Text"] a p span span,
[data-framer-component-type="Text"] a h1 span span,
[data-framer-component-type="Text"] a h2 span span,
[data-framer-component-type="Text"] a h3 span span,
[data-framer-component-type="Text"] a h4 span span,
[data-framer-component-type="Text"] a h5 span span,
[data-framer-component-type="Text"] a h6 span span {
    --font-family: var(--framer-link-font-family, var(--framer-font-family));
    --font-style: var(--framer-link-font-style, var(--framer-font-style));
    --font-weight: var(--framer-link-font-weight, var(--framer-font-weight));
    --text-color: var(--framer-link-text-color, var(--framer-text-color));
    --font-size: var(--framer-link-font-size, var(--framer-font-size));
    --text-transform: var(--framer-link-text-transform, var(--framer-text-transform));
    --text-decoration: var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid)) var(--framer-link-text-decoration, var(--framer-text-decoration, none)) var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor)) var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto));
    --text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink));
    --text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset));
}`,
            `
[data-framer-component-type="Text"] a:hover,
[data-framer-component-type="Text"] a div span:hover,
[data-framer-component-type="Text"] a span span span:hover,
[data-framer-component-type="Text"] a p span span:hover,
[data-framer-component-type="Text"] a h1 span span:hover,
[data-framer-component-type="Text"] a h2 span span:hover,
[data-framer-component-type="Text"] a h3 span span:hover,
[data-framer-component-type="Text"] a h4 span span:hover,
[data-framer-component-type="Text"] a h5 span span:hover,
[data-framer-component-type="Text"] a h6 span span:hover {
    --font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family)));
    --font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style)));
    --font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));
    --text-color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color)));
    --font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size)));
    --text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));
    --text-decoration: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));
    --text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));
}`,
            `
[data-framer-component-type="Text"].isCurrent a,
[data-framer-component-type="Text"].isCurrent a div span,
[data-framer-component-type="Text"].isCurrent a span span span,
[data-framer-component-type="Text"].isCurrent a p span span,
[data-framer-component-type="Text"].isCurrent a h1 span span,
[data-framer-component-type="Text"].isCurrent a h2 span span,
[data-framer-component-type="Text"].isCurrent a h3 span span,
[data-framer-component-type="Text"].isCurrent a h4 span span,
[data-framer-component-type="Text"].isCurrent a h5 span span,
[data-framer-component-type="Text"].isCurrent a h6 span span {
    --font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family)));
    --font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style)));
    --font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));
    --text-color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color)));
    --font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size)));
    --text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));
    --text-decoration: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));
    --text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));
}`,
          ],
          n = [
            `[data-framer-component-type="Scroll"]::-webkit-scrollbar { display: none; }`,
            `[data-framer-component-type="ScrollContentWrapper"] > * { position: relative; }`,
          ],
          r = [
            `[data-framer-component-type="NativeScroll"] { -webkit-overflow-scrolling: touch; }`,
            `[data-framer-component-type="NativeScroll"] > * { position: relative; }`,
            `[data-framer-component-type="NativeScroll"].direction-both { overflow-x: auto; overflow-y: auto; }`,
            `[data-framer-component-type="NativeScroll"].direction-vertical { overflow-x: hidden; overflow-y: auto; }`,
            `[data-framer-component-type="NativeScroll"].direction-horizontal { overflow-x: auto; overflow-y: hidden; }`,
            `[data-framer-component-type="NativeScroll"].direction-vertical > * { width: 100% !important; }`,
            `[data-framer-component-type="NativeScroll"].direction-horizontal > * { height: 100% !important; }`,
            `[data-framer-component-type="NativeScroll"].scrollbar-hidden::-webkit-scrollbar { display: none; }`,
          ],
          i = [
            `[data-framer-cursor="pointer"] { cursor: pointer; }`,
            `[data-framer-cursor="grab"] { cursor: grab; }`,
            `[data-framer-cursor="grab"]:active { cursor: grabbing; }`,
          ],
          a = [
            `[data-framer-component-type="Frame"] *, [data-framer-component-type="Stack"] * { pointer-events: auto; }`,
            `[data-framer-generated] * { pointer-events: unset }`,
          ],
          o = [
            `[data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`,
            `[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`,
            `[data-hide-scrollbars="true"] { scrollbar-width: none; }`,
          ],
          s = `(background: -webkit-named-image(i))`,
          c = (e) =>
            e
              ? [
                  `body { ${Fx}: none; }`,
                  `@supports ${s} and (not (grid-template-rows: subgrid)) { body { ${Fx}: transform; } }`,
                ]
              : [`body { ${Fx}: none; ${Ix}: none; }`],
          l = (e) =>
            e
              ? [
                  `body { ${Lx}: none; }`,
                  `@supports ${s} and (not (position-area: top right)) { body { ${Lx}: filter; } }`,
                ]
              : [`body { ${Lx}: none; }`],
          u = (e) => (e ? a : []),
          d = `@supports (not (overflow: clip)) {
        :root { ${Rx}: hidden; }
    }`,
          f = `@supports (corner-shape: superellipse(2)) { :root { ${zx}: 1 } }`;
        return [
          ...c(e),
          ...l(e),
          `[data-framer-component-type] { position: absolute; }`,
          ...t,
          ...Dx,
          ...rx,
          `
[data-framer-component-type="Stack"]:not([data-framer-generated]) > *,
[data-framer-component-type="Stack"]:not([data-framer-generated]) > [data-framer-component-type] {
    position: relative;
}`,
          `
NavigationContainer
[data-framer-component-type="NavigationContainer"] > *,
[data-framer-component-type="NavigationContainer"] > [data-framer-component-type] {
    position: relative;
}`,
          ...n,
          ...r,
          `[data-framer-component-type="PageContentWrapper"] > *, [data-framer-component-type="PageContentWrapper"] > [data-framer-component-type] { position: relative; }`,
          `[data-framer-component-type="DeviceComponent"].no-device > * { width: 100% !important; height: 100% !important; }`,
          `[data-is-present="false"], [data-is-present="false"] * { pointer-events: none !important; }`,
          ...i,
          ...u(e),
          `.svgContainer svg { display: block; }`,
          `[data-reset="button"] {
        border-width: 0;
        padding: 0;
        background: none;
}`,
          ...o,
          d,
          `.framer-lightbox-container { opacity: 1 !important; pointer-events: auto !important; }`,
          ...Px,
          f,
        ];
      }),
      (Vx = To(() => Bx(!1))),
      (Hx = To(() => Bx(!0))),
      (Ux = `optional`),
      (Wx = (e) => e),
      (Gx =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (Kx = Zo(
        (e) =>
          Gx.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (qx = (e) => () => {
        ea(e);
      }),
      (Jx = () => () => {}),
      (Yx = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = Zx.useImageSource(e, t, n);
          return u(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        isOnPageCanvas: !1,
      }),
      (Xx = !1),
      (Zx = new Proxy(Yx, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? Jx()
              : qx(
                  Xx
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (Qx = { borderRadius: `inherit`, cornerShape: `inherit` }),
      ($x = [1, 2, 2.2]),
      (eS = [512, 1024, 2048, 4096]),
      (tS = 512),
      (nS = { position: `absolute`, ...Qx, top: 0, right: 0, bottom: 0, left: 0 }),
      (rS = `src`),
      (iS = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && rS in e;
        },
      }),
      (aS = Jn()),
      (oS = typeof document < `u` ? ee : o),
      (sS = r.createContext(!1)),
      (cS = class {
        constructor() {
          (L(this, `sharedResizeObserver`),
            L(this, `callbacks`, new WeakMap()),
            (this.sharedResizeObserver = new ResizeObserver(
              this.updateResizedElements.bind(this)
            )));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (lS = Zn() ? new cS() : void 0),
      (uS = `data-framer-size-compatibility-wrapper`),
      (dS = `0.000001px`),
      (fS = ` translateZ(${dS})`),
      (pS = $n() || Yn() || er()),
      (mS = (() => {
        class e extends b {
          constructor() {
            (super(...arguments),
              L(this, `layerElement`, null),
              L(this, `setLayerElement`, (e) => {
                this.layerElement = e;
              }));
          }
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? js(t) : Ms(t));
          }
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !zt(this.props, e);
          }
          componentDidUpdate(e) {
            Wx(this.props).clip &&
              Wx(this.props).radius === 0 &&
              Wx(e).radius !== 0 &&
              Ps(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return (L(e, `defaultProps`, {}), e);
      })()),
      (hS = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (gS = {
        hueRotate: (e, t) => q.toHslString(q.hueRotate(q(e), t)),
        setAlpha: (e, t) => q.toRgbString(q.alpha(q(e), t)),
        getAlpha: (e) => {
          let t = Ea(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => q.toRgbString(q.multiplyAlpha(q(e), t)),
        toHexValue: (e) => q.toHex(q(e)).toUpperCase(),
        toHex: (e) => q.toHexString(q(e)).toUpperCase(),
        toRgb: (e) => q.toRgb(q(e)),
        toRgbString: (e) => q.toRgbString(q(e)),
        toHSV: (e) => q.toHsv(q(e)),
        toHSL: (e) => q.toHsl(q(e)),
        toHslString: (e) => q.toHslString(q(e)),
        toHsvString: (e) => q.toHsvString(q(e)),
        hsvToHSLString: (e) => q.toHslString(q(ma(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => q.toHex(q(ma(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => q.toHexString(q(ma(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => q.toRgbString(q(ma(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => ma(e.h, e.s, e.v),
        rgbaToString: (e) => q.toRgbString(q(e)),
        rgbToHexValue: (e) => q.toHex(q(e)),
        rgbToHexString: (e) => q.toHexString(q(e)),
        hslToString: (e) => q.toHslString(q(e)),
        hslToRgbString: (e) => q.toRgbString(q(e)),
        toColorPickerSquare: (e) => q.toRgbString(q({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => q(e).isValid !== !1,
        equals: (e, t) =>
          q.isP3String(e) || q.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = q(e)),
              typeof t == `string` && (t = q(t)),
              q.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = q(e);
          return t.a === 1 ? q.toHexString(t) : q.toRgbString(t);
        },
        toFormatString: (e) => (q.isP3String(e) ? e : q.toRgbString(q(e))),
      }),
      (_S = /var\(.+\)/u),
      (vS = new Map()),
      (yS = [`stops`]),
      (bS = [`start`, `end`]),
      (xS = [`angle`, `alpha`]),
      (SS = {
        isLinearGradient: (e) => B(e) && xS.every((t) => t in e) && (Hs(e) || Vs(e)),
        hash: (e) => e.angle ^ Bs(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = zs(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (CS = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (wS = {
        isRadialGradient: (e) => B(e) && CS.every((t) => t in e) && (Hs(e) || Vs(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ Bs(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = zs(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (TS = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (ES = new Set([...TS, ...TS.map((e) => `${e}Capture`)])),
      (DS = `overflow`),
      (OS = { x: 0, y: 0, width: 200, height: 200 }),
      (kS = new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (AS = g(function (e, n) {
        let { name: r, center: i, border: a, _border: o, __portal: s } = e,
          { props: c, children: u } = xs(e),
          d = $s(c),
          f = Cs(e),
          p = Js(e),
          m = t(null),
          h = n ?? m,
          g = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": p,
            "data-framer-highlight": p === `pointer` || void 0,
            "data-layoutid": f,
            "data-framer-offset-parent-id": Wx(e)[`data-framer-offset-parent-id`],
          };
        !ec(e) && r && (Wx(g)[`data-framer-name`] = r);
        let [_, v] = Qs(c),
          b = Zs(c),
          x = wo(b);
        (i && !(v && !x && fo(b))
          ? ((d.transformTemplate ||= Ss(i)), Object.assign(g, ys(i)))
          : (d.transformTemplate ||= void 0),
          ks(e, h));
        let S = hs(e),
          C = tc(c, b, v, l(sS)),
          w = So(
            D(A, {
              children: [
                S
                  ? y(ds, {
                      alt: e.alt ?? ``,
                      image: S,
                      containerSize: v ?? void 0,
                      nodeId: e.id && bs(e.id),
                      layoutId: f,
                    })
                  : null,
                u,
                y(ps, { ...o, border: a, layoutId: f }),
              ],
            }),
            C
          ),
          T = _s(e.as),
          E = gs(S);
        return (
          e.fitImageDimension &&
            E &&
            ((_[e.fitImageDimension] = `auto`), (_.aspectRatio = E.width / E.height)),
          D(T, { ...g, ...d, layoutId: f, style: _, ref: h, children: [w, s] })
        );
      })),
      (jS = Bo(
        g(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? y(AS, { ...e, ref: t }) : null;
        })
      )),
      (MS = `__LAYOUT_TREE_ROOT`),
      (NS = r.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (PS = class extends b {
        constructor() {
          (super(...arguments),
            L(this, `shouldAnimate`, !1),
            L(this, `transition`),
            L(this, `lead`),
            L(this, `follow`),
            L(this, `scheduledPromotion`, !1),
            L(this, `scheduledDidUpdate`, !1),
            L(this, `scheduleProjectionDidUpdate`, () => {
              this.scheduledDidUpdate = !0;
            }),
            L(this, `schedulePromoteTree`, (e, t, n) => {
              ((this.follow = this.lead),
                (this.shouldAnimate = n),
                (this.lead = e),
                (this.transition = t),
                (this.scheduledPromotion = !0));
            }),
            L(this, `initLead`, (e, t) => {
              ((this.follow = this.lead),
                (this.lead = e),
                this.follow && t && (this.follow.layoutMaybeMutated = !0));
            }),
            L(this, `sharedLayoutContext`, {
              schedulePromoteTree: this.schedulePromoteTree,
              scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
              initLead: this.initLead,
            }));
        }
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity: t.options.layoutId === MS && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        render() {
          return y(NS.Provider, { value: this.sharedLayoutContext, children: this.props.children });
        }
      }),
      (FS = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (IS = class {
        constructor(e) {
          (L(this, `sharedIntersectionObserver`),
            L(this, `callbacks`, new WeakMap()),
            (this.sharedIntersectionObserver = new IntersectionObserver(
              this.intersectionObserverCallback.bind(this),
              e
            )));
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (LS = f(new Map())),
      (RS = typeof IntersectionObserver > `u` ? P_ : lc),
      (zS = Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (BS = r.createContext(null)),
      (VS = class extends b {
        constructor() {
          (super(...arguments),
            L(this, `layoutMaybeMutated`, !1),
            L(this, `projectionNodes`, new Map()),
            L(this, `rootProjectionNode`),
            L(this, `isExiting`),
            L(
              this,
              `shouldPreserveFollowOpacity`,
              (e) => e.options.layoutId === MS && !this.props.isExiting
            ),
            L(this, `switchLayoutGroupContext`, {
              register: (e) => this.addChild(e),
              deregister: (e) => this.removeChild(e),
              transition:
                this.props.isLead !== void 0 && this.props.animatesLayout
                  ? this.props.transition
                  : void 0,
              shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
            }));
        }
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return y(Ve.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (HS = (e) => {
        let t = r.useContext(NS);
        return y(VS, { ...e, sharedLayoutContext: t });
      }),
      (US = r.createContext(!0)),
      (WS = f({ register: () => {}, deregister: () => {} })),
      (GS = ({ isCurrent: e, isOverlayed: n, children: r }) => {
        let i = mc(),
          a = t({
            register: d(
              (e) => {
                if (i.has(e)) {
                  console.warn(`NavigationTargetWrapper: already registered`);
                  return;
                }
                i.set(e, void 0);
              },
              [i]
            ),
            deregister: d(
              (e) => {
                (i.get(e)?.(), i.delete(e));
              },
              [i]
            ),
          }).current;
        return (
          o(
            () => (
              i.forEach((t, r) => {
                let a = r(e, n);
                i.set(r, ct(a) ? a : void 0);
              }),
              () => {
                i.forEach((e, t) => {
                  e && (e(), i.set(t, void 0));
                });
              }
            ),
            [e, n, i]
          ),
          y(WS.Provider, { value: a, children: r })
        );
      }),
      (KS = r.memo(function ({
        isLayeredContainer: e,
        isCurrent: n,
        isPrevious: r,
        isOverlayed: i = !1,
        visible: a,
        transitionProps: s,
        children: c,
        backdropColor: u,
        onTapBackdrop: d,
        backfaceVisible: f,
        exitBackfaceVisible: p,
        animation: m,
        exitAnimation: h,
        instant: g,
        initialProps: _,
        exitProps: v,
        position: b = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: x,
        index: S,
        areMagicMotionLayersPresent: C,
        id: w,
        isInitial: T,
      }) {
        let E = se(),
          O = l(Ae),
          { persistLayoutIdCache: k } = l(Nb),
          A = t({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: _c({}, _, s),
          }),
          j = t(null),
          M = O !== null && !O.isPresent;
        (n && A.current.wasCurrent === void 0 && k(),
          o(() => {
            if (e || !E) return;
            if (M) {
              A.current = { ...A.current, wasBeingRemoved: M };
              return;
            }
            let { wasPrevious: t, wasCurrent: i } = A.current,
              a = (n && !i) || (!M && A.current.wasBeingRemoved && n),
              o = r && !t,
              c = _c(A.current.origins, _, s),
              l = A.current.wasReset;
            (a || o
              ? (E.stop(), E.start({ zIndex: S, ...c, ...s }), (l = !1))
              : l === !1 && (E.stop(), E.set({ zIndex: S, ...qS, opacity: 0 }), (l = !0)),
              (A.current = {
                wasCurrent: !!n,
                wasPrevious: !!r,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [n, r, M]));
        let ee = g ? { type: !1 } : `velocity` in m ? { ...m, velocity: 0 } : m,
          te = g ? { type: !1 } : h || m,
          N = { ...b };
        ((N.left === void 0 || N.right === void 0) && (N.width = `auto`),
          (N.top === void 0 || N.bottom === void 0) && (N.height = `auto`));
        let ne = (vc(s) || vc(_)) && (e || n || r) ? 1200 : void 0,
          re = { ...qS, ...A.current.origins },
          ie = e
            ? {
                initial: { ...re, ..._ },
                animate: { ...re, ...s, transition: ee },
                exit: { ...re, ...v, transition: m },
              }
            : { animate: E, exit: { ...re, ...v, transition: te } },
          P = !(M || C === !1),
          ae = !!n && P,
          oe = n && T;
        return D(jS, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || M || (n && x) ? S : void 0,
            pointerEvents: void 0,
            visibility: a ? `visible` : `hidden`,
            perspective: ne,
          },
          children: [
            e &&
              y(jS, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: m,
                initial: { opacity: g && a ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: u || `transparent`,
                onTap: M ? void 0 : d,
              }),
            y(jS, {
              ...N,
              ...ie,
              transition: {
                default: ee,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: M ? p : f,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!n,
              style: { pointerEvents: void 0, opacity: oe || e || (n && x) ? 1 : 0 },
              "data-is-present": P ? void 0 : !1,
              ref: j,
              children: y(BS.Provider, {
                value: j,
                children: y(US.Provider, {
                  value: ae,
                  children: y(GS, {
                    isCurrent: ae,
                    isOverlayed: i,
                    children: y(HS, {
                      isLead: n,
                      animatesLayout: !!x,
                      transition: ee,
                      isExiting: !P,
                      isOverlayed: i,
                      id: w,
                      children: c,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, gc)),
      (qS = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      (JS = class {
        constructor() {
          (L(this, `warning`, () => {
            ea(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
          }),
            L(this, `goBack`, () => this.warning()),
            L(this, `instant`, () => this.warning()),
            L(this, `fade`, () => this.warning()),
            L(this, `push`, () => this.warning()),
            L(this, `modal`, () => this.warning()),
            L(this, `overlay`, () => this.warning()),
            L(this, `flip`, () => this.warning()),
            L(this, `customTransition`, () => this.warning()),
            L(this, `magicMotion`, () => this.warning()));
        }
      }),
      (YS = f(new JS())),
      (XS = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (ZS = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (QS = J_(qS)),
      ($S = r.createContext(void 0)),
      (eC = r.createContext(void 0)),
      (tC = (() => {
        var e, t, n, r, i, a;
        class o extends b {
          constructor(n) {
            (super(n),
              Re(this, t),
              Re(this, e, null),
              L(this, `state`, ZS()),
              Re(this, i, (e) => {
                if (!this.props.enabled && this.state.history.length > 0) return;
                let t = Sc(this.state, e);
                if (!t) return;
                let { skipLayoutAnimation: n } = this.props,
                  r = t.history[t.current],
                  i =
                    (e.type === `add` && e.transition.withMagicMotion) ||
                    (e.type === `forward` && r?.transition.withMagicMotion) ||
                    (e.type === `remove` && !!t.previousTransition),
                  a = () => {
                    (this.setState(t), r?.key && this.context?.(r.key));
                  };
                n && !i ? n(a) : a();
              }),
              L(this, `goBack`, () => {
                if (!qe(this, t, r).call(this))
                  return (
                    $e(this, e, globalThis.event?.timeStamp || null),
                    this.state.currentOverlay === -1
                      ? I(this, i).call(this, { type: `remove` })
                      : I(this, i).call(this, { type: `removeOverlay` })
                  );
              }));
            let a = this.props.children;
            if (!a || !eo(a) || !$a(a)) return;
            let o = { ...XS.Instant },
              s = {
                type: `add`,
                key: a.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: o,
                component: a,
              },
              c = Sc(this.state, s);
            c && (this.state = c);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let n = e.children;
            if (!eo(n) || !$a(n)) return;
            let r = n.key?.toString();
            r &&
              (this.state.history.length === 0
                ? qe(this, t, a).call(this, n, XS.Instant)
                : I(this, i).call(this, { type: `update`, key: r, component: n }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          instant(e) {
            qe(this, t, a).call(this, e, XS.Instant, void 0);
          }
          fade(e, n) {
            qe(this, t, a).call(this, e, XS.Fade, n);
          }
          push(e, n) {
            qe(this, t, a).call(this, e, yc(n), n);
          }
          modal(e, n) {
            qe(this, t, a).call(this, e, XS.Modal, n);
          }
          overlay(e, n) {
            qe(this, t, a).call(this, e, bc(n), n);
          }
          flip(e, n) {
            qe(this, t, a).call(this, e, xc(n), n);
          }
          magicMotion(e, n) {
            qe(this, t, a).call(this, e, XS.MagicMotion, n);
          }
          customTransition(e, n) {
            qe(this, t, a).call(this, e, n);
          }
          render() {
            let e = qe(this, t, n).call(this, { overCurrentContext: !1 }),
              r = qe(this, t, n).call(this, { overCurrentContext: !0 }),
              i = Lc(r),
              a = r.current > -1,
              o = this.state.history.length === 1,
              s = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let r = this.state.containerIndex[t];
              V(r !== void 0, `Container's index must be registered`);
              let i = this.state.containerVisualIndex[t];
              V(i !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[r],
                u = this.state.transitionForContainer[t],
                d = r === this.state.current,
                f = r === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              s.push(
                y(
                  KS,
                  {
                    id: t,
                    index: i,
                    isInitial: o,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: a,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: qc(r, e),
                    transitionProps: u,
                    animation: Kc(r, e),
                    backfaceVisible: Wc(r, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: y(nc, { children: Yc({ component: n, transition: l?.transition }) }),
                  },
                  t
                )
              );
            }
            let c = this.state.overlayStack.map((e, t) =>
              y(
                KS,
                {
                  isLayeredContainer: !0,
                  isCurrent: t === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: Uc(t, r),
                  transitionProps: Gc(t, r),
                  instant: qc(t, r, !0),
                  animation: Kc(t, r),
                  exitProps: e.transition.enter,
                  visible: Jc(t, r),
                  backdropColor: Vc(e.transition),
                  backfaceVisible: Hc(t, r),
                  onTapBackdrop: Xc(e.transition, this.goBack),
                  index: this.state.current + 1 + t,
                  children: Yc({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return y(jS, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: y(YS.Provider, {
                value: this,
                children: D(eC.Provider, {
                  value: o,
                  children: [
                    y(KS, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: Rc(i),
                      animation: zc(i),
                      backfaceVisible: Bc(i),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: y(Ka, {
                        children: y(PS, {
                          children: y(We, { presenceAffectsLayout: !1, children: s }),
                        }),
                      }),
                    }),
                    y(We, { children: c }),
                  ],
                }),
              }),
            });
          }
        }
        return (
          (e = new WeakMap()),
          (t = new WeakSet()),
          (n = function (e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }),
          (r = function () {
            return globalThis.event ? I(this, e) === globalThis.event.timeStamp : !1;
          }),
          (i = new WeakMap()),
          (a = function (n, a, o) {
            if (
              qe(this, t, r).call(this) ||
              ($e(this, e, globalThis.event?.timeStamp || null), !n || !eo(n) || !$a(n))
            )
              return;
            let s = { ...a, ...o };
            if (s.overCurrentContext)
              return I(this, i).call(this, { type: `addOverlay`, transition: s, component: n });
            let c = n.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            I(this, i).call(this, { type: `add`, key: c, transition: s, component: n });
          }),
          L(o, `defaultProps`, { enabled: !0 }),
          L(o, `contextType`, $S),
          o
        );
      })()),
      (nC = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (rC = Bo(r.forwardRef(Zc))),
      nt(M_(), 1),
      nt(M_(), 1),
      nt(M_(), 1),
      (iC = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (aC = Symbol(`private`)),
      (oC = (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [aC]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new sb(),
                reset() {
                  for (let t in i)
                    if (iC(i, t)) {
                      let n = iC(e, t) ? Wx(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: new Set(),
              },
            },
            i = new Proxy(r, cC);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[aC].reset()),
          (e.addObserver = (e, t) => e[aC].observers.add(t)),
          e
        );
      })()),
      (sC = class {
        constructor() {
          (L(this, `set`, (e, t, n, r) => {
            if (t === aC) return !1;
            let i = e[aC],
              a,
              o;
            if (
              (na(n) ? ((a = n), (o = a.get())) : (o = n),
              i.makeAnimatables &&
                typeof n != `function` &&
                typeof n != `object` &&
                !a &&
                (a = cb(n)),
              i.observeAnimatables && a)
            ) {
              let e = i.transactions;
              a.onUpdate({
                update: (t, n) => {
                  (n && e.add(n), i.observers.notify({ value: r }, n));
                },
                finish: (t) => {
                  e.delete(t) && i.observers.finishTransaction(t);
                },
              });
            }
            let s = !1,
              c = !0,
              l = Wx(e)[t];
            if (l !== void 0) {
              na(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (Wx(e)[t] = o));
              let n = typeof o == `object` && !!o;
              ((Array.isArray(o) || n) && (c = !0), (s = !0));
            } else (a && (n = a), (s = Reflect.set(e, t, n)));
            return (c && i.observers.notify({ value: r }), s);
          }),
            L(this, `get`, (e, t, n) => {
              if (t === aC) return Wx(e)[t];
              let r = Reflect.get(e, t, n);
              return typeof r == `function` ? r.bind(n) : r;
            }));
        }
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[aC].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(aC);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== aC) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (cC = new sC()),
      (lC = `opacity`),
      (uC = (() => {
        function e(t = {}) {
          let n = oC(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => oC.resetObject(e));
          }),
          (e.addObserver = (e, t) => oC.addObserver(e, t)),
          e
        );
      })()),
      (dC = { update: 0 }),
      (fC = r.createContext({ update: NaN })),
      (pC = class extends b {
        constructor() {
          (super(...arguments),
            L(this, `observers`, []),
            L(this, `state`, dC),
            L(this, `taskAdded`, !1),
            L(this, `frameTask`, () => {
              (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
            }),
            L(this, `observer`, () => {
              this.taskAdded || ((this.taskAdded = !0), Ab.addFrameTask(this.frameTask));
            }));
        }
        componentWillUnmount() {
          (this.observers.map((e) => e()), uC.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            uC._stores.forEach((e) => {
              let t = uC.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            y(fC.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      nt(M_(), 1),
      (mC = `__framer__`),
      (hC = mC.length),
      (gC = r.createContext(void 0)),
      (_C = r.createContext(void 0)),
      (vC = `ssr-variant`),
      (yC = `ssr-variant-group-separator`),
      (bC = r.forwardRef(function (e, t) {
        let n = ul(t),
          i = r.useContext(_C),
          a = r.useSyncExternalStore(z_, V_, B_),
          o = Ya(() => (a ? (Zn() ? 1 : 2) : 0)),
          s = r.useContext(gC);
        return ci(() => {
          let { breakpoint: t, overrides: r, children: a, ...c } = e;
          if (!s)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(a, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = s,
            d = i?.primaryVariantId === l ? i?.variants : void 0;
          switch (o) {
            case 0:
              return n(a, vl(t, c, r));
            case 1:
              return pl(r, a, c, u, l, d, n, t);
            case 2:
              return pl(r, a, c, u, l, d, ll, void 0);
            default:
              H(o);
          }
        }, [s, i, n, e]);
      })),
      (xC = ex(bC, `.${vC} { display: contents }`, `PropertyOverrides`)),
      (SC = `default`),
      (CC = new Set([SC])),
      (TC = class {
        constructor() {
          (L(this, `entries`, new Map()), Re(this, wC, {}));
        }
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (V(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (V(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
              break;
            default:
              break;
          }
        }
        setHash(e, t = SC, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return SC;
          let n = I(this, wC)[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (I(this, wC)[e] = ml(r)) : SC;
        }
        setAll(e, t = CC, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = ct(n.transformTemplate) ? n.transformTemplate?.({}, DC) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: B(a) ? a : void 0,
              animate: B(o) ? o : void 0,
              transformTemplate: R(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (wC = new WeakMap()),
      (EC = new TC()),
      (DC = `__Appear_Animation_Transform__`),
      (OC = `data-framer-appear-id`),
      (kC = `data-framer-appear-animation`),
      (AC = (e) => {
        if (Yo())
          return {
            animate: bl(e.animate) ? e.animate : void 0,
            initial: bl(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (jC = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (MC = (e) => ({
        x: it(e?.x ?? 0),
        y: it(e?.y ?? 0),
        opacity: it(e?.opacity ?? 1),
        scale: it(e?.scale ?? 1),
        rotate: it(e?.rotate ?? 0),
        rotateX: it(e?.rotateX ?? 0),
        rotateY: it(e?.rotateY ?? 0),
        skewX: it(e?.skewX ?? 0),
        skewY: it(e?.skewY ?? 0),
        transformPerspective: it(e?.transformPerspective ?? 0),
      })),
      (NC = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      (PC = { willChange: `transform` }),
      Object.freeze(PC),
      (FC = {}),
      Object.freeze(FC),
      (IC = new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (LC = () => {
        let e = t();
        return (
          o(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (RC = new Set([`speed`, `adjustPosition`, `offset`, `parallaxTransformEnabled`])),
      (zC = new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (BC = 1),
      (VC = 4),
      (HC = new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (UC = [`animate`, `animate`]),
      (WC = { inputRange: [], outputRange: [] }),
      (GC = new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      (KC = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (qC = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      (JC = [0, 1]),
      (YC = { parallax: RC, styleAppear: HC, styleTransform: GC, loop: IC, presence: zC }),
      (XC = J_(YC)),
      (ZC = (e) => e.reduce((e, t) => (e += t), 0)),
      (QC = (e) => e.reduce((e, t) => (e *= t), 1)),
      ($C = `current`),
      (ew = (e) =>
        r.forwardRef((t, n) => {
          if (t.__withFX)
            return y(e, { ...t, animate: void 0, initial: void 0, exit: void 0, ref: n });
          let i = AC(t);
          if (i) return y(e, { ...t, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: f,
              inSmartComponent: p = !1,
            } = Ul(t),
            m = oc(n),
            { values: h, style: g } = kl(c, m, p, t.style, t[oe]),
            { values: _, style: v } = Tl(a, m, t.style?.visibility),
            { values: b, style: x } = Vl(s, m),
            { values: S, style: C } = Ll(o, m),
            { values: w, style: T } = Cl(l, m),
            E = r.useMemo(() => {
              let e = new Qe(d ?? 1);
              return {
                scale: [S.scale, w.scale, h.scale, b.scale],
                opacity: [S.opacity, w.opacity, h.opacity, e, b.opacity],
                x: [S.x, w.x, h.x, b.x],
                y: [S.y, w.y, _.y, h.y, b.y],
                rotate: [S.rotate, w.rotate, h.rotate, b.rotate],
                rotateX: [S.rotateX, w.rotateX, h.rotateX, b.rotateX],
                rotateY: [S.rotateY, w.rotateY, h.rotateY, b.rotateY],
                skewX: [S.skewX, w.skewX, h.skewX, b.skewX],
                skewY: [S.skewY, w.skewY, h.skewY, b.skewY],
                transformPerspective: [b.transformPerspective, S.transformPerspective],
              };
            }, [d, b, _, S, w, h]);
          Gl(t.style, E);
          let D = Ee(E.scale, QC),
            O = Ee(E.opacity, QC),
            k = Ee(E.x, ZC),
            A = Ee(E.y, ZC),
            j = Ee(E.rotate, ZC),
            M = Ee(E.rotateX, ZC),
            ee = Ee(E.rotateY, ZC),
            te = Ee(E.skewX, ZC),
            N = Ee(E.skewY, ZC),
            ne = Ee(E.transformPerspective, ZC),
            { drag: re, dragConstraints: ie } = u;
          Ts(re && Wl(ie) ? ie : void 0);
          let P = {
            opacity: O,
            scale: D,
            x: k,
            y: A,
            rotate: j,
            rotateX: M,
            rotateY: ee,
            skewX: te,
            skewY: N,
          };
          ft(f) && (P.transformPerspective = ne);
          let ae = Kl(t.animate) ? t.animate : void 0,
            se = Kl(t.initial) ? t.initial : void 0,
            ce = Kl(t.exit) ? t.exit : void 0,
            le = p && !c.presenceInitial ? { initial: se, animate: ae, exit: ce } : {};
          return y(e, {
            ...u,
            ...le,
            __withFX: !0,
            style: { ...t.style, ...v, ...x, ...T, ...P, ...C, ...g },
            values: h,
            ref: m,
          });
        })),
      (tw = f({})),
      (nw = r.createContext({})),
      (rw = r.forwardRef(function ({ width: e, height: t, y: n, children: i, ...a }, o) {
        let s = r.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          c = ul(o);
        return y(nw.Provider, { value: s, children: c(i, a) });
      })),
      (iw = (e) =>
        r.forwardRef((t, n) =>
          y(e, { layoutId: Cs(t), ...t, layoutIdKey: void 0, duplicatedFrom: void 0, ref: n })
        )),
      (aw = !1),
      (ow = class extends b {
        constructor() {
          (super(...arguments), L(this, `state`, { error: void 0 }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!Yl(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              xt(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          xn(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!Yl(e)) throw e;
          return ((aw = !0), this.props.children);
        }
      }),
      (sw = h === void 0 ? null : new Promise(() => {})),
      (cw = y(Xl, {})),
      (lw = f(!1)),
      (lw.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`),
      (uw = y(Ql, {})),
      (dw = class extends b {
        constructor() {
          (super(...arguments), L(this, `state`, { hasError: !1 }));
        }
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (eu(this.props.getErrorMessage(), t?.componentStack), $l(e, t));
        }
        render() {
          let { children: e, fallback: t = uw } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (fw = class extends b {
        constructor() {
          (super(...arguments), L(this, `state`, { hasError: !1 }));
        }
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            $l(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (pw = r.createContext(void 0)),
      (mw = `code-crash:`),
      (hw = iw(
        r.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            isModuleExternal: s,
            inComponentSlot: c,
            ...l
          },
          u
        ) {
          let d = Ya(() => (t ? `${t}-container` : void 0)),
            f = _s(n),
            p = mu(
              r.Children.map(e, (e) =>
                r.isValidElement(e) ? r.cloneElement(e, { layoutId: t }) : e
              ),
              i,
              a,
              o,
              s,
              c
            );
          return y(f, {
            layoutId: d,
            ...l,
            ref: u,
            children: y(sS.Provider, {
              value: !0,
              children: y(by.Provider, {
                value: a ?? null,
                children: y(Ja, {
                  enabled: !1,
                  children: y(Xe, { id: t ?? ``, inherit: l.layout ? !0 : `id`, children: p }),
                }),
              }),
            }),
          });
        })
      )),
      (gw = r.forwardRef(function (e, t) {
        let {
            as: n,
            children: r,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            rendersWithMotion: s,
            isModuleExternal: c,
            inComponentSlot: l,
            ...u
          } = e,
          d = mu(r, i, a, o, c, l),
          f = e.as ?? `div`;
        if (e.rendersWithMotion) {
          let n = _s(f);
          return y(by.Provider, {
            value: a ?? null,
            children: y(n, { ...u, ref: t, style: e.style, children: d }),
          });
        } else {
          let n = f,
            { layoutId: r, layoutDependency: i, ...o } = u;
          return y(by.Provider, {
            value: a ?? null,
            children: y(n, { ...o, ref: t, style: e.style, children: d }),
          });
        }
      })),
      (_w = f({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (vw = `framer-cursor-none`),
      (yw = `framer-pointer-events-none`),
      (bw = S(function ({ children: e }) {
        let t = Ya(() => {
            let e = new Set(),
              t = {},
              n = new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = hu(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = Ye();
        return D(_w.Provider, { value: t, children: [e, !n && y(ww, {})] });
      })),
      (xw = ex(
        bw,
        [
          `.${vw}, .${vw} * { cursor: none !important; }`,
          `.${yw}, .${yw} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (Sw = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (Cw = `data-framer-portal-id`),
      (ww = S(function () {
        let { onRegisterCursors: e } = l(_w),
          [n, r] = c(!1),
          i = le(0),
          a = le(0),
          s = le(0),
          u = t(null),
          f = t({ cursors: {}, cursorHash: void 0 }),
          p = ws();
        (ee(() => {
          let e = K.matchMedia(`(any-hover: none)`);
          function t(e) {
            e.matches ? M(() => r(!1)) : r(!0);
          }
          return (
            e.addEventListener(`change`, t),
            e.matches || r(!0),
            () => {
              e.removeEventListener(`change`, t);
            }
          );
        }, []),
          o(() => {
            if (!n) return;
            let e = 0,
              t = 0;
            function r() {
              (i.set(e), a.set(t), Pe(s, 1, { type: `tween`, duration: 0.2 }));
            }
            let o = () => {
              if (dt(f.current.cursors)) return;
              let n = yu(e, t);
              n !== f.current.cursorHash && ((f.current.cursorHash = n), Fe.update(() => p()));
            };
            function c(n) {
              if (n.pointerType === `touch`) {
                Ue(o);
                return;
              }
              (Fe.read(o, !0), (e = n.clientX), (t = n.clientY), Fe.update(r));
            }
            function l(e) {
              if (e.target === u.current || !u.current) return;
              let t = new PointerEvent(e.type, {
                bubbles: !0,
                cancelable: e.cancelable,
                pointerType: e.pointerType,
                pointerId: e.pointerId,
                composed: e.composed,
                isPrimary: e.isPrimary,
                buttons: e.buttons,
                button: e.button,
              });
              Fe.update(() => {
                u.current?.dispatchEvent(t);
              });
            }
            return (
              K.addEventListener(`pointermove`, c),
              document.addEventListener(`pointerdown`, l),
              document.addEventListener(`pointerup`, l),
              Fe.read(o, !0),
              () => {
                (K.removeEventListener(`pointermove`, c),
                  document.removeEventListener(`pointerdown`, l),
                  document.removeEventListener(`pointerup`, l),
                  Ue(o));
              }
            );
          }, [s, i, a, p, n]),
          o(() => {
            if (!n) return;
            function e() {
              Pe(s, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              K.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), K.removeEventListener(`blur`, e));
              }
            );
          }, [s, n]),
          ee(() => {
            function t(e) {
              ((f.current.cursors = e),
                (f.current.cursorHash = dt(e) ? null : yu(i.get(), a.get())),
                p());
            }
            let n = e(t);
            return () => {
              (n(), document.body.classList.toggle(vw, !1));
            };
          }, [i, a, e, p]));
        let { cursors: m, cursorHash: h } = f.current,
          g = h ? m[h] : null,
          _ = gu(g);
        ee(() => {
          n && document.body.classList.toggle(vw, _);
        }, [_, n]);
        let v = g?.component,
          b = g?.transition ?? { duration: 0 },
          x = b.duration === void 0 ? b : { ...b, duration: b.duration * 1e3 },
          S = we(i, x),
          C = we(a, x),
          w = Ee(() => S.get() + (g?.offset?.x ?? 0)),
          T = Ee(() => C.get() + (g?.offset?.y ?? 0)),
          E = g?.alignment,
          D = g?.placement,
          k = d((e, t) => `translate(${vu(D, E)}) ${t}`, [E, D]);
        return !n || !g || !v
          ? null
          : y(O, {
              children: y(v, {
                transformTemplate: k,
                style: { ...Sw, x: w, y: T, opacity: s },
                globalTapTarget: !0,
                variant: g?.variant,
                ref: u,
                className: yw,
              }),
            });
      })),
      (Tw = `webPageId`),
      (Ew = class {
        constructor() {
          (L(this, `collectedLinks`, new Map()), L(this, `nestingInfo`, new Map()));
        }
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            V(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (V(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((F_ && !er()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(Su(e), e), this.collectedLinks.set(Su(t), t));
          let n = this.nestingInfo.get(Su(e)) ?? new Set();
          (n.add(Su(t)), this.nestingInfo.set(Su(e), n));
        }
      }),
      (Dw = new Ew()),
      (Ow = `element`),
      (kw = `collection`),
      (Aw = `collectionItemId`),
      (jw = `pathVariables`),
      (Mw = `framer/page-link,`),
      (Nw = f(void 0)),
      (Pw = `overlay`),
      (Fw = `template-overlay`),
      (Iw = class extends b {
        constructor() {
          (super(...arguments),
            L(this, `state`, { error: void 0 }),
            L(this, `message`, `Made UI non-interactive due to an error.`),
            L(this, `messageFatal`, `Fatal error.`));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((h.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error(xt(I_ ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          xn(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (I_ && document.getElementById(`main`)?.innerHTML) || ``;
          return y(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${xt()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (Lw = /:([a-z]\w*)/gi),
      (Rw = f(void 0)),
      (zw = 500),
      (Bw = 0.9),
      (Vw = 1.7),
      (Hw = 4),
      (Uw = 1 / 0),
      (Ww = new WeakMap()),
      (Gw = new Set()),
      (Kw = new Map()),
      (qw = !jv || typeof IntersectionObserver > `u` ? null : Ku()),
      (Jw = Bu(
        g(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: o,
            nodeId: s,
            scopeId: c,
            motionChild: l,
            ...d
          },
          f
        ) {
          let p = Ht(),
            m = Wt(),
            h = Wu(),
            { activeLocale: g, locales: _ } = ui(),
            v = $u(),
            y = zn(),
            b = Cu(),
            S = ed({ nodeId: s, clickTrackingId: i, router: p, href: t, activeLocale: g }),
            C = u(() => {
              if (!t) return {};
              let e = xu(t) ? t : Au(t);
              if (!e) return {};
              if (R(e))
                return id(
                  e,
                  p,
                  m,
                  {
                    openInNewTab: n,
                    trackLinkClick: S,
                    rel: a?.join(` `),
                    preserveParams: o,
                    smoothScroll: r,
                  },
                  y,
                  g?.id,
                  _,
                  h
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: s } = e,
                c = v(i, s, g);
              if (vt(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: f,
                  locale: b,
                } = Vu(p, m, e, g, c, h),
                x = Ju(n, !0),
                C = x === `_blank`,
                w = { pathVariables: f, locale: b },
                T = (e) => nd(p, l, () => y(l, w, !1, !C), d, f, r, e);
              return {
                href: u,
                target: x,
                onClick: rd(u, S, T),
                "data-framer-page-link-current": (m && Gu(m, e, h)) || void 0,
                navigate: T,
                preload: () => y(l, w, !0, !C),
                _routeId: l,
                _pathVariables: f,
                _locale: b,
              };
            }, [t, p, g, h, n, m, r, S, a, _, o, v, y]),
            w = oc(x(e) && `ref` in e ? e.ref : void 0),
            { navigate: T, preload: E, _routeId: D, _pathVariables: O, _locale: k, ...A } = C;
          sc(
            w,
            (e) => {
              if (!(e === null || !D || !E || b))
                return qw?.(e, E, `${D}:${k?.id}:${JSON.stringify(O)}`);
            },
            [E, D, O, k]
          );
          let j = !!T;
          return Mu(
            ul(f).cloneAsArray(e, (e) => ad(e, { ...d, ...sd(A, l, j) }, w)),
            c,
            s,
            t,
            C,
            w
          );
        })
      )),
      (Yw = `framer`),
      (Xw = 3),
      (Zw = 30),
      (Qw = 1e4),
      ($w = `3`),
      (eT = `__framer`),
      (tT = [
        `website`,
        `company`,
        `message`,
        `subject`,
        `title`,
        `description`,
        `feedback`,
        `notes`,
        `details`,
        `remarks`,
        `comments`,
      ]),
      (nT = Date.now()),
      (rT = {
        name: 0,
        value: 1,
        setAttribute: 2,
        valueProperty: 3,
        isInputEventTrusted: 4,
        inputChangeTimeSinceModuleLoad: 5,
        wasFilledBeforeHydration: 6,
      }),
      (iT = {
        fieldData: 0,
        fieldCount: 1,
        fieldFilledCount: 2,
        hpVersion: 3,
        siteId: 4,
        timeToSubmissionSinceModuleLoad: 5,
      }),
      (aT = () => ((Date.now() - nT) / 1e3).toFixed(2)),
      (oT = ({ inputStateRef: e }) => {
        let { inputRef: t, originalName: n } = e;
        return (
          r.useLayoutEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed;
            n.value && (r.wasFilledBeforeHydration = !0);
          }, [t, e]),
          r.useEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed,
              i = Element.prototype.setAttribute,
              a = i.bind(n);
            n.setAttribute = function (e, t) {
              (e === `value` && ((r.setAttribute = !0), (r.inputChangeTimeSinceModuleLoad = aT())),
                a(e, t));
            };
            let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
            o &&
              Object.defineProperty(n, "value", {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  return o.get?.call(this) ?? ``;
                },
                set: function (e) {
                  ((r.valueProperty = !0),
                    (r.inputChangeTimeSinceModuleLoad = aT()),
                    o.set?.call(this, e));
                },
              });
            let s = (e) => {
              ((r.isInputEventTrusted = e.isTrusted), (r.inputChangeTimeSinceModuleLoad = aT()));
            };
            return (
              n.addEventListener(`input`, s),
              () => {
                ((n.setAttribute = i.bind(n)),
                  o && Object.defineProperty(n, "value", o),
                  n.removeEventListener(`input`, s));
              }
            );
          }, [t, e]),
          y(`input`, {
            ref: t,
            type: `text`,
            name: n,
            suppressHydrationWarning: !0,
            tabIndex: -1,
            autoComplete: `one-time-code`,
            "aria-hidden": `true`,
            style: { position: `absolute`, transform: `scale(0)` },
            defaultValue: ``,
            "data-1p-ignore": !0,
            "data-lpignore": `true`,
            "data-form-type": `other`,
            "data-bwignore": !0,
          })
        );
      }),
      (sT = { state: `pending` }),
      (cT = { state: `success` }),
      (lT = { state: `incomplete` }),
      (uT = { state: `complete` }),
      (dT = { state: `error` }),
      (fT = r.createContext(void 0)),
      (pT = r.forwardRef(function (
        {
          action: e,
          children: t,
          redirectUrl: n,
          onSuccess: i,
          onError: a,
          onLoading: o,
          submitTrackingId: s,
          nodeId: c,
          ...u
        },
        d
      ) {
        let f = r.useRef(null),
          p = d ?? f,
          {
            states: m,
            convertHoneypotFieldsForSubmission: h,
            replaceHoneypotWithMetadata: g,
          } = md(),
          _ = Ht(),
          v = Wt(),
          b = Wu(),
          x = Mn(),
          [S, C] = r.useReducer(vd, lT),
          { activeLocale: w, locales: T } = ui(),
          E = l(fT),
          O = r.useRef({ onSuccess: i, onError: a, onLoading: o });
        O.current = { onSuccess: i, onError: a, onLoading: o };
        let k = r.useRef(!1);
        async function A(e) {
          if (R(e)) {
            let t = Hu(_, e, b, T);
            if (!t) {
              xd(e, p);
              return;
            }
            let { routeId: n, elementId: r, pathVariables: i } = t;
            _.navigate?.(n, r, i);
            return;
          }
          V(
            xu(e),
            () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`
          );
          let t = await Zu(e.unresolvedPathSlugs, e.unresolvedHashSlugs, w, x),
            { routeId: n, elementId: r, pathVariables: i } = Vu(_, v, e, w, t, b);
          _.navigate?.(n, r, i);
        }
        let j = async (t) => {
            if ((t.preventDefault(), !e || !E || k.current)) return;
            ((k.current = !0), h());
            let r = new FormData(t.currentTarget);
            (await Rn({ priority: `user-visible`, continueAfter: `paint` }),
              g(r),
              M(() => C({ type: `submit` })),
              pd(r, K.document));
            for (let [e, t] of r) t instanceof File && r.delete(e);
            try {
              (O.current.onLoading?.(),
                gd({ router: _, nodeId: c, submitTrackingId: s, activeLocale: w }),
                await Cd(e, r, E),
                M(() => C({ type: `success` })),
                O.current.onSuccess?.(),
                n && (await A(n)));
            } catch (e) {
              (M(() => C({ type: `error` })), O.current.onError?.(), console.error(e));
            }
            k.current = !1;
          },
          ee = (e) => {
            let { target: t, currentTarget: n, key: r } = e;
            t instanceof HTMLTextAreaElement ||
              (r === `Enter` && n.checkValidity() && (e.preventDefault(), j(e)));
          },
          te = async (e) => {
            let t = e.currentTarget;
            (await Rn({ priority: `background`, continueAfter: `paint` }),
              M(() => C({ type: Sd(t) ? `incomplete` : `complete` })));
          };
        return D(P.form, {
          ...u,
          onSubmit: yd(S) ? j : bd,
          onKeyDown: ee,
          onChange: te,
          ref: p,
          children: [t(S), y(hd, { states: m })],
        });
      })),
      (mT = `__framer_force_showing_editorbar_since`),
      (hT = class extends b {
        constructor() {
          (super(...arguments), L(this, `state`, { error: void 0 }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (gT = () => {
        try {
          return !!localStorage[mT];
        } catch {
          return !1;
        }
      }),
      (_T = () => !gT()),
      (vT = (() => {
        let e = f(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (yT = `main`),
      (bT = `framerGeneratedPage`),
      (xT = `<!-- Start of headStart -->`),
      (ST = `<!-- End of headStart -->`),
      (CT = `<!-- Start of headEnd -->`),
      (wT = `<!-- End of headEnd -->`),
      (TT = `<!-- Start of bodyStart -->`),
      (ET = `<!-- End of bodyStart -->`),
      (DT = `<!-- Start of bodyEnd -->`),
      (OT = `<!-- End of bodyEnd -->`),
      (kT = r.createContext(void 0)),
      (AT = null),
      (jT = null),
      R_(Wd),
      (MT = (e, n, r, i, a, s) => {
        let c = l(fT),
          u = t(),
          d = Mn(),
          f = t(!0);
        return (
          o(() => {
            function t() {
              (!AT || !jT) && Wd();
              let t = r ? new URL(r, K.location.href) : K.location,
                o = {
                  version: vv,
                  abTestId: e?.abTestId,
                  framerSiteId: c ?? null,
                  webPageId: e?.abTestingVariantId ?? n,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: a?.code || null,
                  referrer: null,
                  url: t.href,
                  hostname: t.hostname,
                  pathname: t.pathname,
                  search: t.search || null,
                  hash: t.hash || null,
                  timezone: AT,
                  locale: jT,
                },
                l = f.current && s !== void 0 ? s : void 0;
              return e?.collectionId && i
                ? (async () => {
                    let t = l ?? null;
                    if (l === void 0) {
                      let n = e.collectionId && d?.get(e.collectionId),
                        [r] = Object.values(i);
                      if (n && R(r)) {
                        let e = n.getRecordIdBySlug(r, a || void 0);
                        t = (vt(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...o, collectionItemId: t };
                  })()
                : o;
            }
            (async () => {
              let e = (u.current = t()),
                n = e instanceof Promise ? await e : e;
              ((u.current = n),
                f.current ? (f.current = !1) : xn(`published_site_pageview`, n, `eager`));
            })();
            let o = async (e) => {
              if (e.persisted) {
                let e = (u.current = t()),
                  n = e instanceof Promise ? await e : e;
                ((u.current = n), xn(`published_site_pageview`, n, `eager`));
              }
            };
            return (
              h.addEventListener(`pageshow`, o),
              () => {
                h.removeEventListener(`pageshow`, o);
              }
            );
          }, [e, n, r, i, a, c, d, s]),
          u
        );
      }),
      (FT = 0),
      (IT = 500),
      (LT = 200),
      (RT = { status: `loading`, data: void 0 }),
      (zT = 5e3),
      (BT = () => {}),
      (qT = class e {
        constructor() {
          (L(this, `responseValues`, new Map()),
            Re(this, VT, new Map()),
            Re(this, HT, new Set()),
            Re(this, UT, new Map()),
            Re(this, WT, new Map()),
            Re(this, GT, new Map()),
            Re(this, KT, new Map()),
            L(
              this,
              `persistCache`,
              al(() => {
                let t = {};
                for (let [e, n] of this.responseValues) {
                  if (!n || n.status !== `success`) continue;
                  let r = I(this, UT).get(e);
                  if (!r || r === 0) continue;
                  let i = I(this, WT).get(e);
                  i && ((i && Ef(i, r)) || (t[e] = [i, r, n.data]));
                }
                try {
                  localStorage.setItem(e.cacheKey, JSON.stringify(t));
                } catch {}
              }, 500)
            ));
        }
        unmount() {
          for (let [e, t] of I(this, KT)) (clearInterval(t), I(this, KT).delete(e));
        }
        stopQueryRefetching(e) {
          let t = Sf(e),
            n = I(this, KT).get(t);
          n && (clearInterval(n), I(this, KT).delete(t));
        }
        startQueryRefetching(e) {
          let t = Sf(e),
            n = I(this, KT).get(t),
            r = I(this, UT).get(t);
          if (n || !r) return;
          let i = K.setInterval(() => {
            if (document.visibilityState === `hidden`) return;
            let n = I(this, WT).get(t);
            !r || !n || this.fetchWithCache({ ...e, cacheDuration: r });
          }, r);
          I(this, KT).set(t, i);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              Ef(r, i) ||
                (I(this, WT).set(e, r),
                I(this, UT).set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = I(this, VT).get(e);
          if (n) for (let e of n) e();
        }
        async prefetch(e) {
          if (!Zn() || !Tu(e.url, !1)) return;
          let t = Sf(e);
          (I(this, HT).add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = I(this, VT).get(t);
          for (let e of r ?? []) e();
          let i = Tf(n, e);
          return (e.resultOutputType === `image` && R(i) && (await yf(i).catch(BT)), i);
        }
        async fetchWithCache(e) {
          if (!Zn()) return;
          let t = Sf(e),
            n = I(this, GT).get(t);
          if (n) return n;
          let r = I(this, WT).get(t),
            i = r && Ef(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, RT);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                I(this, WT).set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            I(this, GT).set(t, a),
            a.finally(() => {
              I(this, GT).delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!(t && !I(this, HT).has(e))) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!Tu(r, !1)) return BT;
          let a = Sf(e),
            o = I(this, UT).get(a);
          ((!o || i < o) && I(this, UT).set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = I(this, VT).get(a) ?? new Set();
          return (
            s.add(t),
            I(this, VT).set(a, s),
            () => {
              let n = I(this, VT).get(a);
              n &&
                (n.delete(t),
                n.size === 0 && I(this, VT).delete(a),
                I(this, VT).size === 0 && this.stopQueryRefetching(e));
            }
          );
        }
      }),
      (VT = new WeakMap()),
      (HT = new WeakMap()),
      (UT = new WeakMap()),
      (WT = new WeakMap()),
      (GT = new WeakMap()),
      (KT = new WeakMap()),
      L(qT, `cacheKey`, `framer-fetch-client-cache`),
      (JT = qT),
      (YT = f(void 0)),
      (XT = f(!0)),
      (ZT = ({ children: e, client: t }) => {
        let [n] = c(() => t ?? new JT()),
          [r, i] = c(!0);
        return (
          o(
            () => (
              n.hydrateCache(),
              M(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          y(XT.Provider, { value: r, children: y(YT.Provider, { value: n, children: e }) })
        );
      }),
      (Ke.WillChange = tt),
      (QT = Bu(
        g(function ({ links: e, children: t, ...n }, r) {
          let i = Ht(),
            { activeLocale: a } = ui(),
            o = ul(r),
            s = $u(),
            c = [],
            l = e.map((e) => {
              if (e)
                return R(e)
                  ? ld(e, i, void 0, void 0, a)
                  : ld(e.href, i, e.implicitPathVariables, e.refKey, a, (e, t) => s(e, t, a, c));
            });
          if (c.length > 0) throw Promise.allSettled(c);
          return o(t(l), n);
        })
      )),
      ($T = {
        cast(e, t) {
          switch (t.type) {
            case `array`:
              return Hf(e, t);
            case `boolean`:
              return Wf(e);
            case `color`:
              return qf(e);
            case `date`:
              return Yf(e);
            case `enum`:
              return Zf(e);
            case `file`:
              return $f(e);
            case `link`:
              return tp(e);
            case `number`:
              return rp(e);
            case `object`:
              return op(e, t);
            case `responsiveimage`:
              return cp(e);
            case `richtext`:
              return up(e);
            case `string`:
              return mp(e);
            case `vectorsetitem`:
              return fp(e);
            case `unknown`:
              return e;
            default:
              H(t, `Unsupported cast`);
          }
        },
        parse(e) {
          return lt(e)
            ? { type: `boolean`, value: e }
            : ht(e)
              ? { type: `date`, value: e.toISOString() }
              : z(e)
                ? { type: `number`, value: e }
                : R(e)
                  ? { type: `string`, value: e }
                  : ut(e)
                    ? { type: `array`, value: e.map($T.parse) }
                    : null;
        },
        equal(e, t, n) {
          return e?.type === t?.type && gp(e, t, n) === 0;
        },
        lessThan(e, t, n) {
          return e?.type === t?.type && gp(e, t, n) < 0;
        },
        lessThanOrEqual(e, t, n) {
          return e?.type === t?.type && gp(e, t, n) <= 0;
        },
        greaterThan(e, t, n) {
          return e?.type === t?.type && gp(e, t, n) > 0;
        },
        greaterThanOrEqual(e, t, n) {
          return e?.type === t?.type && gp(e, t, n) >= 0;
        },
        in(e, t, n) {
          return t?.type === `array` && t.value.some((t) => $T.equal(t, e, n));
        },
        indexOf(e, t, n) {
          return e?.type === `array` ? e.value.findIndex((e) => $T.equal(e, t, n)) : -1;
        },
        contains(e, t, n) {
          let r = hp(e),
            i = hp(t);
          return pt(r) || pt(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.includes(i));
        },
        startsWith(e, t, n) {
          let r = hp(e),
            i = hp(t);
          return pt(r) || pt(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.startsWith(i));
        },
        endsWith(e, t, n) {
          let r = hp(e),
            i = hp(t);
          return pt(r) || pt(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.endsWith(i));
        },
        length(e) {
          switch (e?.type) {
            case `array`:
              return e.value.length;
          }
          return 0;
        },
        stringify(e) {
          if (e === null) return `null`;
          switch (e.type) {
            case `array`:
              return `[${e.value.map($T.stringify).join(`, `)}]`;
            case `boolean`:
            case `number`:
              return String(e.value);
            case `string`:
              return `'${e.value}'`;
            case `enum`:
              return `'${e.value}' /* Enum */`;
            case `color`:
              return `'${e.value}' /* Color */`;
            case `date`:
              return `'${e.value}' /* Date */`;
            case `richtext`:
              return `RichText`;
            case `vectorsetitem`:
              return `VectorSetItem`;
            case `responsiveimage`:
              return `ResponsiveImage`;
            case `file`:
              return `File`;
            case `link`:
              return R(e.value) ? `'${e.value}' /* Link */` : `Link`;
            case `object`:
              return `Object`;
            default:
              H(e);
          }
        },
      }),
      (eE = { type: `unknown`, isNullable: !0 }),
      (tE = class {
        constructor(e, t) {
          (L(this, `collection`, e),
            L(this, `locale`, t),
            L(this, `schema`),
            L(this, `indexes`, []));
          let n = Jo(e);
          V(n, `Collection does not have properties`);
          let r = { id: { type: `string`, isNullable: !1 } },
            i = Object.entries(n);
          for (let [e, t] of i) {
            if (!t) continue;
            let n = t.type;
            (V(n !== `array`, `Array properties are not supported`),
              V(n !== `object`, `Object properties are not supported`),
              (r[e] = { type: n, isNullable: !0 }));
          }
          this.schema = r;
        }
        getDatabaseItem(e, t) {
          let n = {},
            r = Number(t);
          for (let t in this.schema) {
            let i = e[t];
            if (mt(i)) continue;
            let a = this.schema[t];
            if (!ft(a)) {
              if ((V(a.type !== `unknown`, `Invalid definition type`), a.type === `richtext`)) {
                n[t] = { type: a.type, value: { itemIndex: r, key: t } };
                continue;
              }
              n[t] = { type: a.type, value: i };
            }
          }
          return { pointer: t, data: n };
        }
        async resolveRichText(e) {
          let { itemIndex: t, key: n } = e,
            r = (await _p(this.collection, this.locale))[t]?.[n];
          return tv.is(r) ? r.readMaybeAsync() : r;
        }
        async scanItems() {
          return (await _p(this.collection, this.locale)).map((e, t) => {
            let n = String(t);
            return this.getDatabaseItem(e, n);
          });
        }
        async resolveItems(e) {
          let t = await _p(this.collection, this.locale);
          return e.map((e) => {
            let n = Number(e),
              r = t[n];
            return (V(r, `Can't find collection item`), this.getDatabaseItem(r, e));
          });
        }
        compareItems(e, t) {
          return Number(e.pointer) - Number(t.pointer);
        }
      }),
      (nE = new Map()),
      (rE = new WeakMap()),
      (iE = `$r_`),
      (aE = new Map()),
      (oE = 1e3),
      (Q = class e {
        constructor(e) {
          L(this, `network`, e);
        }
        static estimate(t, n) {
          let r = Sp(),
            i = Cp(),
            a = t * r + n / i;
          return new e(a);
        }
        static max(t, n) {
          let r = Math.max(t.network, n.network);
          return new e(r);
        }
        static compare(e, t) {
          return e.network < t.network ? -1 : +(e.network > t.network);
        }
        add(e) {
          return ((this.network += e.network), this);
        }
        toString() {
          return `${this.network}ms`;
        }
      }),
      (sE = class {
        constructor(e, t) {
          (L(this, `id`, e),
            L(this, `relational`, t),
            L(this, `nodes`, []),
            L(this, `winners`, new Map()));
        }
        addNode(e) {
          (this.nodes.push(e), e.setGroup(this));
        }
        getWinner(e) {
          let t = e.getHash(),
            n = this.winners.get(t);
          if (n) return n;
          let r = new cE();
          return (this.winners.set(t, r), r);
        }
        getOptimized(e) {
          let t = this.getWinner(e);
          V(t.node, `Group not optimized`);
          let n = t.node.getOptimized(e);
          return (n.setGroup(this), n);
        }
      }),
      (cE = class {
        constructor() {
          (L(this, `node`), L(this, `cost`, new Q(1 / 0)), L(this, `nodes`, []));
        }
        update(e, t) {
          (this.nodes.push(e), Q.compare(t, this.cost) < 0 && ((this.node = e), (this.cost = t)));
        }
      }),
      (lE = class {
        constructor(e) {
          L(this, `isSynchronous`, e);
        }
      }),
      (uE = class extends lE {
        constructor() {
          (super(...arguments), L(this, `group`));
        }
        getGroup() {
          return (V(this.group, `Node must be in a group`), this.group);
        }
        setGroup(e) {
          (V(!this.group, `Node is already in a group`), (this.group = e));
        }
        evaluateSync() {
          return kf(this.evaluate(void 0));
        }
        evaluateAsync() {
          return Af(this.evaluate(void 0));
        }
      }),
      (dE = class {
        constructor(e, t, n = {}) {
          (L(this, `options`, n),
            L(this, `collections`),
            L(this, `richTextCache`, new WeakMap()),
            L(this, `vectorSetItemCache`, new WeakMap()),
            (this.collections = jp(e, t)));
        }
        *resolveArrayValue(e) {
          return yield* Nf(e.value.map((e) => this.resolveValue(e)));
        }
        *resolveObjectValue(e) {
          let t = {};
          for (let n in e.value) {
            let r = e.value[n];
            t[n] = this.resolveValue(r);
          }
          return yield* Mf(t);
        }
        loadRichTextValue(e) {
          let t = e.value;
          V(Op(t), `Rich text pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          V(n, `Can't find collection for rich text pointer`);
          let r = this.richTextCache.get(n) ?? new Map();
          this.richTextCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = this.options.richTextMode === `raw` ? t.pointer : n.resolveRichText(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadRichTextValue(e) {
          this.loadRichTextValue(e);
        }
        *resolveRichTextValue(e) {
          let t = this.loadRichTextValue(e);
          return _t(t) ? yield t : t;
        }
        loadVectorSetItemValue(e) {
          let t = e.value;
          V(Ap(t), `Vector set item pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          (V(n, `Can't find collection for vector set item pointer`),
            V(n.resolveVectorSetItem, `Can't resolve vector set item pointer`));
          let r = this.vectorSetItemCache.get(n) ?? new Map();
          this.vectorSetItemCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveVectorSetItem(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadVectorSetItemValue(e) {
          this.loadVectorSetItemValue(e);
        }
        *resolveVectorSetItemValue(e) {
          let t = this.loadVectorSetItemValue(e);
          return _t(t) ? yield t : t;
        }
        *resolveValue(e) {
          switch (e?.type) {
            case `array`:
              return yield* this.resolveArrayValue(e);
            case `object`:
              return yield* this.resolveObjectValue(e);
            case `richtext`:
              return yield* this.resolveRichTextValue(e);
            case `vectorsetitem`:
              return yield* this.resolveVectorSetItemValue(e);
          }
          return e?.value ?? null;
        }
      }),
      (fE = `index`),
      (pE = class extends Set {
        merge(e) {
          for (let t of e) this.add(t);
        }
        equals(e) {
          if (this === e) return !0;
          if (this.size !== e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        subsetOf(e) {
          if (this === e) return !0;
          if (this.size > e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        getHash() {
          let e = [];
          for (let t of this) e.push(t.id);
          return (e.sort((e, t) => e - t), G(this.name, ...e));
        }
      }),
      (mE = class {
        constructor(e, t, n) {
          (L(this, `id`, e),
            L(this, `name`, t),
            L(this, `data`, n),
            L(this, `indexes`, new gE()),
            L(this, `fields`, new $()));
        }
      }),
      (hE = class {
        constructor(e, t, n, r, i, a) {
          (L(this, `id`, e),
            L(this, `data`, t),
            L(this, `collection`, n),
            L(this, `lookupNodes`, r),
            L(this, `constraint`, i),
            L(this, `ordering`, a),
            L(this, `resolvedFields`, new $()));
          for (let e in t.schema)
            for (let t of n.fields) t.name === e && this.resolvedFields.add(t);
        }
      }),
      (gE = class extends pE {
        constructor() {
          (super(...arguments), L(this, `name`, `Indexes`));
        }
      }),
      (_E = class {
        constructor(e, t, n, r) {
          (L(this, `id`, e),
            L(this, `name`, t),
            L(this, `definition`, n),
            L(this, `collection`, r));
        }
        getValue(e) {
          V(this.name, `Can only get value of field with a name`);
          let t = e.data[this.name];
          return t ? this.wrapPointers(t) : null;
        }
        wrapPointers(e) {
          switch (e?.type) {
            case `array`:
              return { type: `array`, value: e.value.map((e) => this.wrapPointers(e)) };
            case `object`: {
              let t = {};
              for (let n in e.value) t[n] = this.wrapPointers(e.value[n]);
              return { type: `object`, value: t };
            }
            case `richtext`:
              return (
                V(this.collection, `Rich text field must have a collection`),
                { type: `richtext`, value: Dp(this.collection.data, e.value) }
              );
            case `vectorsetitem`:
              return (
                V(this.collection, `Vector set item field must have a collection`),
                { type: `vectorsetitem`, value: kp(this.collection.data, e.value) }
              );
          }
          return e;
        }
      }),
      ($ = class extends pE {
        constructor() {
          (super(...arguments), L(this, `name`, `Fields`));
        }
      }),
      (vE = class {
        constructor(e, t = `asc`) {
          (L(this, `field`, e), L(this, `direction`, t));
        }
        getHash() {
          return G(`OrderingField`, this.field.id, this.direction);
        }
      }),
      (yE = class {
        constructor(e) {
          (L(this, `fields`, []), e && this.merge(e));
        }
        get length() {
          return this.fields.length;
        }
        getHash() {
          return G(`Ordering`, ...this.fields);
        }
        push(e) {
          this.fields.push(e);
        }
        merge(e) {
          this.fields.push(...e.fields);
        }
        equals(e) {
          return this === e || (this.length === e.length && this.getHash() === e.getHash());
        }
        providedByFields(e) {
          for (let { field: t } of this.fields) if (!e.has(t) && t.name !== fE) return !1;
          return !0;
        }
      }),
      (bE = class {
        constructor(e, t) {
          (L(this, `ordering`, e), L(this, `resolvedFields`, t));
        }
        getHash() {
          return G(`RequiredProps`, this.ordering, this.resolvedFields);
        }
        get isMinimal() {
          return this.ordering.length === 0 && this.resolvedFields.size === 0;
        }
        canProvide(e) {
          return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
        }
        canProvideOrdering(e) {
          return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
        }
        canProvideResolvedFields(e) {
          return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
        }
      }),
      (xE = class e {
        constructor(e) {
          (L(this, `parent`, e), L(this, `node`), L(this, `ordering`), L(this, `fields`, []));
        }
        takeNode() {
          let e = this.node;
          return (V(e, `Node is missing`), (this.node = void 0), e);
        }
        setNode(e) {
          (V(!this.node, `Node already set`), (this.node = e));
        }
        setOrdering(e) {
          this.ordering = e;
        }
        push() {
          return new e(this);
        }
        replace() {
          return new e(this.parent);
        }
        addField(e) {
          this.fields.push(e);
        }
        addFieldsFromScope(e) {
          for (let t of e.fields) this.addField(t);
        }
        resolveField(e, t) {
          let n = [];
          for (let r of this.fields) r.name === e && ((t && r.collectionName !== t) || n.push(r));
          if (n.length === 1) return n[0];
          if (n.length > 1) throw Error(`Ambiguous fields`);
          return this.parent?.resolveField(e, t);
        }
        has(e) {
          return this.fields.includes(e) ? !0 : (this.parent?.has(e) ?? !1);
        }
        getRequiredOrdering() {
          return this.ordering ?? new yE();
        }
        getRequiredResolvedFields() {
          let e = new $();
          for (let { field: t } of this.fields) t.collection && e.add(t);
          return e;
        }
        getRequiredProps() {
          return new bE(this.getRequiredOrdering(), this.getRequiredResolvedFields());
        }
        getNamedFields() {
          let e = {};
          for (let { name: t, field: n } of this.fields) e[t] = n;
          return e;
        }
        getSingleField() {
          V(this.fields.length === 1, `Scope must contain exactly one field`);
          let e = this.fields[0];
          return (V(e, `Field must exist`), e.field);
        }
      }),
      (SE = class {
        constructor() {
          (L(this, `pointers`, new Map()), L(this, `values`, new Map()));
        }
        getKey() {
          let e = [];
          for (let [t, n] of this.pointers) e.push(`${t.id}-${n}`);
          return e.sort().join(`-`);
        }
        addValue(e, t) {
          this.values.set(e, t);
        }
        getValue(e) {
          return this.values.get(e) ?? null;
        }
        mergeValues(e) {
          for (let [t, n] of e.values) this.addValue(t, n);
        }
        addPointer(e, t) {
          this.pointers.set(e, t);
        }
        getPointer(e) {
          return this.pointers.get(e);
        }
        mergePointers(e) {
          for (let [t, n] of e.pointers) this.addPointer(t, n);
        }
        merge(e) {
          (this.mergeValues(e), this.mergePointers(e));
        }
      }),
      (CE = class e {
        constructor(e, t = []) {
          (L(this, `fields`, e), L(this, `tuples`, t));
        }
        push(e) {
          this.tuples.push(e);
        }
        filter(t) {
          let n = this.tuples.filter(t);
          return new e(this.fields, n);
        }
        map(t, n) {
          let r = this.tuples.map(n);
          return new e(t, r);
        }
        sort(t) {
          let n = Array.from(this.tuples).sort(t);
          return new e(this.fields, n);
        }
        slice(t, n) {
          let r = this.tuples.slice(t, n);
          return new e(this.fields, r);
        }
        union(t) {
          let n = new $();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            (r.add(t), i.push(e));
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) || i.push(e);
          }
          return i;
        }
        intersection(t) {
          let n = new $();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            r.add(t);
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) && i.push(e);
          }
          return i;
        }
      }),
      (wE = class {
        constructor(e, t) {
          (L(this, `input`, e), L(this, `field`, t));
        }
        getHash() {
          return G(`ProjectionField`, this.input, this.field.id);
        }
      }),
      (TE = class e extends uE {
        constructor(e, t, n) {
          let r = e.isSynchronous;
          for (let e of t) r &&= e.input.isSynchronous;
          (super(r),
            L(this, `input`, e),
            L(this, `projections`, t),
            L(this, `passthrough`, n),
            L(this, `inputGroup`),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return G(`RelationalProject`, this.inputGroup.id, ...this.projections, this.passthrough);
        }
        getOutputFields() {
          let e = new $();
          e.merge(this.passthrough);
          for (let t of this.projections) e.add(t.field);
          return e;
        }
        canProvideOrdering(e) {
          let t = new $();
          for (let e of this.projections) t.add(e.field);
          for (let { field: n } of e.fields) if (t.has(n)) return !1;
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new $(e.resolvedFields);
          for (let e of this.projections) (t.merge(e.input.referencedFields), t.delete(e.field));
          return new bE(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = new Q(0);
          for (let t of this.projections) {
            let n = t.input.optimize(e);
            i = Q.max(i, n);
          }
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.projections.map((e) => new wE(e.input.getOptimized(), e.field));
          return new e(r, i, this.passthrough);
        }
        *evaluate(e) {
          let t = this.getOutputFields(),
            n = yield* this.input.evaluate(e),
            r = yield* Nf(
              n.tuples.map((t) =>
                Nf(
                  this.projections.map((n) => Mf({ field: n.field, value: n.input.evaluate(e, t) }))
                )
              )
            );
          return n.map(t, (e, t) => {
            let n = new SE();
            n.mergePointers(e);
            for (let t of this.passthrough) {
              let r = e.getValue(t);
              n.addValue(t, r);
            }
            let i = r[t];
            V(i, `Projections must exist`);
            for (let { field: e, value: t } of i) n.addValue(e, t);
            return n;
          });
        }
      }),
      (EE = { type: 0 }),
      (DE = class extends lE {
        constructor(e, t, n) {
          (super(n),
            L(this, `referencedFields`, e),
            L(this, `referencedOuterFields`, t),
            L(this, `isSynchronous`, n));
        }
        evaluateSync() {
          return kf(this.evaluate(void 0, void 0));
        }
        evaluateAsync() {
          return Af(this.evaluate(void 0, void 0));
        }
      }),
      (OE = { type: 0 }),
      (kE = class {
        constructor(e, t) {
          (L(this, `when`, e), L(this, `then`, t));
        }
        getHash() {
          return G(`CaseCondition`, this.when, this.then);
        }
      }),
      (AE = class e extends DE {
        constructor(e, t, n) {
          let r = new $(),
            i = new $(),
            a = !0;
          e &&
            (r.merge(e.referencedFields),
            i.merge(e.referencedOuterFields),
            (a &&= e.isSynchronous));
          for (let { when: e, then: n } of t)
            (r.merge(e.referencedFields),
              i.merge(e.referencedOuterFields),
              (a &&= e.isSynchronous),
              r.merge(n.referencedFields),
              i.merge(n.referencedOuterFields),
              (a &&= n.isSynchronous));
          (n &&
            (r.merge(n.referencedFields),
            i.merge(n.referencedOuterFields),
            (a &&= n.isSynchronous)),
            super(r, i, a),
            L(this, `input`, e),
            L(this, `conditions`, t),
            L(this, `otherwise`, n),
            L(this, `definition`, { type: `unknown`, isNullable: !0 }));
        }
        getHash() {
          return G(`ScalarCase`, this.input, ...this.conditions, this.otherwise);
        }
        optimize(e) {
          this.input?.optimize(e);
          for (let t of this.conditions) (t.when.optimize(e), t.then.optimize(e));
          return (this.otherwise?.optimize(e), new Q(0));
        }
        getOptimized() {
          let t = this.input?.getOptimized(),
            n = this.conditions.map((e) => new kE(e.when.getOptimized(), e.then.getOptimized())),
            r = this.otherwise?.getOptimized();
          return new e(t, n, r);
        }
        *evaluate(e, t) {
          let {
            input: n,
            conditions: r,
            otherwise: i,
          } = yield* Mf({
            input: this.input?.evaluate(e, t) ?? null,
            conditions: Nf(
              this.conditions.map((n) =>
                Mf({ when: n.when.evaluate(e, t), then: n.then.evaluate(e, t) })
              )
            ),
            otherwise: this.otherwise?.evaluate(e, t) ?? null,
          });
          if (this.input) {
            for (let { when: e, then: t } of r) if ($T.equal(n, e, OE)) return t;
          } else for (let { when: e, then: t } of r) if (Gf(e)) return t;
          return i;
        }
      }),
      (jE = class {
        constructor(e, t, n) {
          (L(this, `normalizer`, e),
            L(this, `query`, t),
            L(this, `locale`, n),
            L(this, `collectionId`, 0),
            L(this, `indexId`, 0),
            L(this, `fieldId`, 0),
            L(this, `subqueries`, []));
        }
        build() {
          let e = new xE();
          return this.buildQuery(e, this.query);
        }
        buildQuery(e, t) {
          let n = { type: `Select`, ...t };
          return this.buildSelect(e, n);
        }
        buildSelect(e, t) {
          let n = this.buildFrom(e, t.from),
            r = n.getRequiredOrdering();
          if (t.where) {
            let e = n.takeNode(),
              r = this.buildExpression(n, t.where),
              i = this.normalizer.newRelationalFilter(e, r);
            n.setNode(i);
          }
          let i = [],
            a = new $(),
            o;
          if (t.orderBy) {
            o = new yE();
            for (let e of t.orderBy)
              if (e.type === `Identifier`) {
                let t = n.resolveField(e.name, e.collection);
                if (ft(t)) continue;
                a.add(t.field);
                let r = new vE(t.field, e.direction);
                o.push(r);
              } else {
                let t = this.buildExpression(n, e),
                  r = new _E(Pp(this.fieldId++), void 0, t.definition, void 0),
                  a = new wE(t, r);
                i.push(a);
                let s = new vE(r, e.direction);
                o.push(s);
              }
            o.merge(r);
          } else o = r;
          let s = this.buildSelectList(n, t.select, a, i);
          if ((s.setOrdering(o), t.offset)) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.offset),
              i = this.normalizer.newRelationalOffset(n, r, o);
            s.setNode(i);
          }
          if (t.limit) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.limit),
              i = this.normalizer.newRelationalLimit(n, r, o);
            s.setNode(i);
          }
          return s;
        }
        buildSelectList(e, t, n, r) {
          let i = e.push(),
            a = new $(n),
            o = [...r];
          for (let n of t)
            if (n.type === `Identifier`) {
              let t = e.resolveField(n.name, n.collection);
              if (ft(t)) continue;
              (a.add(t.field), i.addField({ ...t, name: n.alias ?? t.name }));
            } else {
              let t = this.buildExpression(e, n);
              V(n.alias, `Subqueries should have an alias`);
              let r = Pp(this.fieldId++),
                a = n.alias,
                s = new _E(r, a, t.definition, void 0),
                c = new wE(t, s);
              (o.push(c), i.addField({ field: s, name: a }));
            }
          let s = e.takeNode(),
            c = this.normalizer.newRelationalProject(s, o, a);
          return (i.setNode(c), i);
        }
        buildFrom(e, t) {
          switch (t.type) {
            case `Collection`:
              return this.buildCollection(e, t);
            case `LeftJoin`:
              return this.buildJoin(e, t);
            default:
              H(t, `Unsupported from type`);
          }
        }
        buildCollection(e, t) {
          let n = e.push(),
            r = xp(t.data, this.locale),
            i = t.alias,
            a = new mE(Mp(this.collectionId++), i, r);
          for (let [e, t] of Object.entries(r.schema)) {
            let r = new _E(Pp(this.fieldId++), e, t, a);
            (n.addField({ field: r, name: e, collectionName: i }), a.fields.add(r));
          }
          {
            let e = new _E(Pp(this.fieldId++), fE, { type: `number`, isNullable: !1 }, a);
            n.addField({ field: e, name: fE, collectionName: i });
            let t = new yE(),
              r = new vE(e);
            (t.push(r), n.setOrdering(t));
          }
          for (let e of r.indexes) {
            let t = [];
            for (let r of e.fields) {
              let e = this.buildExpression(n, r);
              t.push(e);
            }
            let r;
            e.where && (r = this.buildExpression(n, e.where));
            let i = new yE(),
              o = new hE(Np(this.indexId++), e, a, t, r, i);
            a.indexes.add(o);
          }
          let o = this.normalizer.newRelationalScan(a);
          return (n.setNode(o), n);
        }
        buildJoin(e, t) {
          let n = this.buildFrom(e, t.left),
            r = this.buildFrom(e, t.right),
            i = new yE(),
            a = n.getRequiredOrdering();
          i.merge(a);
          let o = r.getRequiredOrdering();
          i.merge(o);
          let s = e.push();
          (s.addFieldsFromScope(n), s.addFieldsFromScope(r), s.setOrdering(i));
          let c = this.buildExpression(s, t.constraint),
            l = n.takeNode(),
            u = r.takeNode(),
            d;
          switch (t.type) {
            case `LeftJoin`:
              d = this.normalizer.newRelationalLeftJoin(l, u, c);
              break;
            default:
              H(t.type, `Unsupported join type`);
          }
          return (s.setNode(d), s);
        }
        buildExpression(e, t) {
          switch (t.type) {
            case `Identifier`:
              return this.buildIdentifier(e, t);
            case `LiteralValue`:
              return this.buildLiteralValue(t);
            case `FunctionCall`:
              return this.buildFunctionCall(e, t);
            case `Case`:
              return this.buildCase(e, t);
            case `UnaryOperation`:
              return this.buildUnaryOperation(e, t);
            case `BinaryOperation`:
              return this.buildBinaryOperation(e, t);
            case `TypeCast`:
              return this.buildTypeCast(e, t);
            case `Select`:
              throw Error(`Subqueries are only supported inside subquery function calls`);
            default:
              H(t, `Unsupported expression`);
          }
        }
        buildIdentifier(e, t) {
          let n = e.resolveField(t.name, t.collection);
          if (n) {
            let e = !1;
            for (let t of this.subqueries)
              e
                ? t.referencedOuterFields.add(n.field)
                : ((e = t.inScope.has(n)), e && t.referencedFields.add(n.field));
            return this.normalizer.newScalarVariable(n.field, e);
          }
          return this.normalizer.newScalarConstant(eE, null);
        }
        buildLiteralValue(e) {
          let t = $T.parse(e.value);
          return this.normalizer.newScalarConstant(eE, t);
        }
        buildFunctionCall(e, t) {
          let n = (n) => {
              let r = t.arguments[n];
              return (V(r, `Missing argument`), this.buildExpression(e, r));
            },
            r = t.functionName;
          switch (r) {
            case `CONTAINS`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarContains(e, t);
            }
            case `STARTS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarStartsWith(e, t);
            }
            case `ENDS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarEndsWith(e, t);
            }
            case `LENGTH`: {
              let e = n(0);
              return this.normalizer.newScalarLength(e);
            }
            case `INDEX_OF`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIndexOf(e, t);
            }
            case `ARRAY`: {
              let n = t.arguments[0];
              return (
                V(n, `Missing argument`),
                V(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryArray(e, n)
              );
            }
            case `FLAT_ARRAY`: {
              let n = t.arguments[0];
              return (
                V(n, `Missing argument`),
                V(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryFlatArray(e, n)
              );
            }
            case `INTERSECT`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIntersection(e, t);
            }
            default:
              H(r, `Unsupported function name`);
          }
        }
        buildSubqueryArray(e, t) {
          try {
            let n = new ME(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getNamedFields(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildSubqueryFlatArray(e, t) {
          try {
            let n = new ME(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getSingleField(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarFlatArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildCase(e, t) {
          let n;
          t.value && (n = this.buildExpression(e, t.value));
          let r = t.conditions.map(
              (t) => new kE(this.buildExpression(e, t.when), this.buildExpression(e, t.then))
            ),
            i;
          return (
            t.else && (i = this.buildExpression(e, t.else)),
            this.normalizer.newScalarCase(n, r, i)
          );
        }
        buildUnaryOperation(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.operator) {
            case `not`:
              return this.normalizer.newScalarNot(n);
            default:
              H(t.operator, `Unsupported unary operator`);
          }
        }
        buildBinaryOperation(e, t) {
          let n = this.buildExpression(e, t.left),
            r = this.buildExpression(e, t.right);
          switch (t.operator) {
            case `and`:
              return this.normalizer.newScalarAnd(n, r);
            case `or`:
              return this.normalizer.newScalarOr(n, r);
            case `==`:
              return this.normalizer.newScalarEquals(n, r);
            case `!=`:
              return this.normalizer.newScalarNotEquals(n, r);
            case `<`:
              return this.normalizer.newScalarLessThan(n, r);
            case `<=`:
              return this.normalizer.newScalarLessThanOrEqual(n, r);
            case `>`:
              return this.normalizer.newScalarGreaterThan(n, r);
            case `>=`:
              return this.normalizer.newScalarGreaterThanOrEqual(n, r);
            case `in`:
              return this.normalizer.newScalarIn(n, r);
            default:
              H(t.operator, `Unsupported binary operator`);
          }
        }
        buildTypeCast(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.dataType) {
            case `BOOLEAN`:
              return this.normalizer.newScalarCast(n, { type: `boolean`, isNullable: !0 });
            case `DATE`:
              return this.normalizer.newScalarCast(n, { type: `date`, isNullable: !0 });
            case `NUMBER`:
              return this.normalizer.newScalarCast(n, { type: `number`, isNullable: !0 });
            case `STRING`:
              return this.normalizer.newScalarCast(n, { type: `string`, isNullable: !0 });
            default:
              throw Error(`Unsupported data type`);
          }
        }
      }),
      (ME = class {
        constructor(e) {
          (L(this, `inScope`, e),
            L(this, `referencedFields`, new $()),
            L(this, `referencedOuterFields`, new $()));
        }
      }),
      (NE = class e extends uE {
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            L(this, `input`, e),
            L(this, `predicate`, t),
            L(this, `inputGroup`),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return G(`RelationalFilter`, this.inputGroup.id, this.predicate);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new $(e.resolvedFields);
          return (t.merge(this.predicate.referencedFields), new bE(e.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.predicate.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.predicate.getOptimized();
          return new e(r, i);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e),
            n = yield* Nf(t.tuples.map((t) => this.predicate.evaluate(e, t)));
          return t.filter((e, t) => Gf(n[t] ?? null));
        }
      }),
      (PE = class e extends uE {
        constructor(e, t) {
          (super(!1), L(this, `index`, e), L(this, `query`, t));
        }
        getHash() {
          return G(`RelationalIndexLookup`, this.index.id, ...this.query);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.equals(this.index.ordering);
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize() {
          let e = this.query.every((e) => e.type === `All`);
          return Q.estimate(1, e ? 100 * oE : 50 * oE);
        }
        getOptimized() {
          return new e(this.index, this.query);
        }
        *evaluate() {
          let e = this.index,
            t = e.collection;
          return new CE(
            this.getOutputFields(),
            (yield e.data.lookupItems(this.query)).map((n) => {
              let r = new SE();
              for (let i of e.resolvedFields) {
                let e = i.getValue(n);
                (r.addPointer(t, n.pointer), r.addValue(i, e));
              }
              return r;
            })
          );
        }
      }),
      (FE = class e extends uE {
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `leftGroup`),
            L(this, `rightGroup`),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return G(`RelationalIntersection`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new $(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new bE(new yE(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Mf({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.intersection(n);
        }
      }),
      (IE = class e extends uE {
        constructor(e) {
          (super(!1), L(this, `collection`, e));
        }
        getHash() {
          return G(`RelationalScan`, this.collection.id);
        }
        getOutputFields() {
          return this.collection.fields;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.collection.fields);
        }
        optimize() {
          return Q.estimate(1, 200 * oE);
        }
        getOptimized() {
          return new e(this.collection);
        }
        *evaluate() {
          let e = this.collection,
            t = this.getOutputFields();
          return new CE(
            t,
            (yield e.data.scanItems()).map((n) => {
              let r = new SE();
              for (let i of t) {
                let t = i.getValue(n);
                (r.addPointer(e, n.pointer), r.addValue(i, t));
              }
              return r;
            })
          );
        }
      }),
      (LE = class e extends uE {
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `leftGroup`),
            L(this, `rightGroup`),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return G(`RelationalUnion`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new $(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new bE(new yE(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Mf({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.union(n);
        }
      }),
      (RE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarAnd`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Gf(n) && Gf(r) };
        }
      }),
      (zE = class extends DE {
        constructor(e, t) {
          let n = new $(),
            r = new $();
          (super(n, r, !0), L(this, `definition`, e), L(this, `value`, t));
        }
        getHash() {
          return G(`ScalarConstant`, this.definition, this.value);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate() {
          return this.value;
        }
      }),
      (BE = { type: 0 }),
      (VE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `source`, e),
            L(this, `target`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarContains`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Mf({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.contains(n, r, BE) };
        }
      }),
      (HE = { type: 0 }),
      (UE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `source`, e),
            L(this, `target`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarEndsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Mf({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.endsWith(n, r, HE) };
        }
      }),
      (WE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.equal(n, r, EE) };
        }
      }),
      (GE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarGreaterThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.greaterThan(n, r, EE) };
        }
      }),
      (KE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarGreaterThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.greaterThanOrEqual(n, r, EE) };
        }
      }),
      (qE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarLessThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.lessThan(n, r, EE) };
        }
      }),
      (JE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarLessThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.lessThanOrEqual(n, r, EE) };
        }
      }),
      (YE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarNotEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !$T.equal(n, r, EE) };
        }
      }),
      (XE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarOr`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Gf(n) || Gf(r) };
        }
      }),
      (ZE = { type: 0 }),
      (QE = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `source`, e),
            L(this, `target`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarStartsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Mf({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.startsWith(n, r, ZE) };
        }
      }),
      ($E = class {
        constructor(e) {
          (L(this, `normalizer`, e), L(this, `memo`), (this.memo = e.memo));
        }
        explore(e) {
          let t = e.getGroup();
          if (e instanceof NE) {
            if (e.predicate instanceof RE) {
              let n = new FE(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
            if (e.predicate instanceof XE) {
              let n = new LE(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
          }
          if (e instanceof IE)
            for (let n of e.collection.indexes) {
              if (n.constraint) continue;
              let e = new PE(n, Fp(n.lookupNodes.length));
              this.memo.addRelational(e, t);
            }
          if (e instanceof NE) {
            for (let n of e.inputGroup.nodes)
              if (n instanceof IE)
                for (let r of n.collection.indexes) {
                  if (
                    e.predicate instanceof WE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof zE &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `Equals`, value: e.predicate.right.value };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof YE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof zE &&
                    r.data.supportedLookupTypes.includes(`NotEquals`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `NotEquals`, value: e.predicate.right.value };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof qE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof zE &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof JE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof zE &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof GE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof zE &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof KE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof zE &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof VE &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof zE &&
                    r.data.supportedLookupTypes.includes(`Contains`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `Contains`, value: e.predicate.target.value };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof QE &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof zE &&
                    r.data.supportedLookupTypes.includes(`StartsWith`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `StartsWith`, value: e.predicate.target.value };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof UE &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof zE &&
                    r.data.supportedLookupTypes.includes(`EndsWith`)
                  ) {
                    let n = Fp(r.lookupNodes.length);
                    n[0] = { type: `EndsWith`, value: e.predicate.target.value };
                    let i = new PE(r, n);
                    this.memo.addRelational(i, t);
                  }
                }
          }
        }
      }),
      (eD = class {
        constructor(e) {
          L(this, `outputFields`, e);
        }
        isCompatible(e) {
          return this.outputFields.equals(e.outputFields);
        }
      }),
      (tD = class {
        constructor() {
          (L(this, `nodes`, new Map()), L(this, `groups`, []));
        }
        addGroup(e) {
          let t = new sE(wp(this.groups.length), e);
          return (this.groups.push(t), t);
        }
        addRelational(e, t) {
          let n = e.getHash(),
            r = this.nodes.get(n);
          if (r) return r;
          this.nodes.set(n, e);
          let i = new eD(e.getOutputFields());
          return (
            (t ??= this.addGroup(i)),
            t.addNode(e),
            V(i.isCompatible(t.relational), `Group has inconsistent relational props`),
            e
          );
        }
        addScalar(e) {
          let t = e.getHash();
          return this.nodes.get(t) || (this.nodes.set(t, e), e);
        }
      }),
      (nD = class e extends uE {
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous && n.isSynchronous),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `constraint`, n),
            L(this, `leftGroup`),
            L(this, `rightGroup`),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return G(`RelationalLeftJoin`, this.leftGroup.id, this.rightGroup.id, this.constraint);
        }
        getOutputFields() {
          let e = new $();
          return (
            e.merge(this.leftGroup.relational.outputFields),
            e.merge(this.rightGroup.relational.outputFields),
            e
          );
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e, t) {
          let n = new $(),
            r = e.relational.outputFields;
          for (let e of t.resolvedFields) r.has(e) && n.add(e);
          for (let e of this.constraint.referencedFields) r.has(e) && n.add(e);
          return new bE(new yE(), n);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = e.optimizeGroup(this.rightGroup, i),
            o = this.constraint.optimize(e);
          return Q.max(Q.max(r, a), o);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = this.rightGroup.getOptimized(i),
            o = this.constraint.getOptimized();
          return new e(r, a, o);
        }
        *evaluateScalarEquals(e, t, n, r, i) {
          let a = new Map();
          for (let e of t.tuples) {
            let t = yield* r.evaluate(i, e),
              n = JSON.stringify(t?.value ?? null),
              o = a.get(n) ?? [];
            (o.push(e), a.set(n, o));
          }
          let o = new CE(this.getOutputFields());
          for (let t of e.tuples) {
            let e = yield* n.evaluate(i, t),
              r = JSON.stringify(e?.value ?? null),
              s = a.get(r) ?? [];
            if (s.length === 0) o.push(t);
            else
              for (let e of s) {
                let n = new SE();
                (n.merge(t), n.merge(e), o.push(n));
              }
          }
          return o;
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Mf({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          if (this.constraint instanceof WE) {
            if (
              this.constraint.left.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.right.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.left,
                this.constraint.right,
                e
              );
            if (
              this.constraint.right.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.left.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.right,
                this.constraint.left,
                e
              );
          }
          let r = new CE(this.getOutputFields());
          for (let i of t.tuples) {
            let t = !1;
            for (let a of n.tuples) {
              let n = new SE();
              (n.merge(i),
                n.merge(a),
                Gf(yield* this.constraint.evaluate(e, n)) && (r.push(n), (t = !0)));
            }
            t || r.push(i);
          }
          return r;
        }
      }),
      (rD = class e extends uE {
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            L(this, `input`, e),
            L(this, `limit`, t),
            L(this, `ordering`, n),
            L(this, `inputGroup`),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return G(`RelationalLimit`, this.inputGroup.id, this.limit);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new $(e.resolvedFields);
          return (t.merge(this.limit.referencedFields), new bE(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.limit.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.limit.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, limit: n } = yield* Mf({
              input: this.input.evaluate(e),
              limit: this.limit.evaluate(e, void 0),
            }),
            r = ip(n) ?? 1 / 0;
          return r === 1 / 0 ? t : t.slice(0, r);
        }
      }),
      (iD = class e extends uE {
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            L(this, `input`, e),
            L(this, `offset`, t),
            L(this, `ordering`, n),
            L(this, `inputGroup`),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return G(`RelationalOffset`, this.inputGroup.id, this.offset);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new $(e.resolvedFields);
          return (t.merge(this.offset.referencedFields), new bE(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.offset.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.offset.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, offset: n } = yield* Mf({
              input: this.input.evaluate(e),
              offset: this.offset.evaluate(e, void 0),
            }),
            r = ip(n) ?? 0;
          return r === 0 ? t : t.slice(r);
        }
      }),
      (aD = class e extends DE {
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            L(this, `input`, e),
            L(this, `namedFields`, t),
            L(this, `ordering`, n),
            L(this, `referencedFields`, r),
            L(this, `referencedOuterFields`, i),
            L(this, `inputGroup`),
            L(this, `definition`),
            (this.inputGroup = e.getGroup()));
          let a = {},
            o = Object.entries(t);
          for (let [e, t] of o) a[e] = t.definition;
          this.definition = {
            type: `array`,
            isNullable: !1,
            definition: { type: `object`, isNullable: !1, definitions: a },
          };
        }
        getHash() {
          let e = {},
            t = Object.entries(this.namedFields);
          for (let [n, r] of t) e[n] = r.id;
          return G(
            `ScalarArray`,
            this.inputGroup.id,
            e,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new $(),
            t = Object.values(this.namedFields);
          for (let n of t) ft(n.collection) || e.add(n);
          return new bE(this.ordering, e);
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.namedFields,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new SE();
          (e && n.merge(e), t && n.merge(t));
          let r = yield* this.input.evaluate(n),
            i = Object.entries(this.namedFields);
          return {
            type: `array`,
            value: r.tuples.map((e) => {
              let t = {};
              for (let [n, r] of i) t[n] = e.getValue(r);
              return { type: `object`, value: t };
            }),
          };
        }
      }),
      (oD = class e extends DE {
        constructor(e, t) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            L(this, `input`, e),
            L(this, `definition`, t),
            V(t.isNullable, `Unsupported non-nullable cast`));
        }
        getHash() {
          return G(`ScalarCast`, this.input, this.definition);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t, this.definition);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return $T.cast(n, this.definition);
        }
      }),
      (sD = class e extends DE {
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            L(this, `input`, e),
            L(this, `field`, t),
            L(this, `ordering`, n),
            L(this, `referencedFields`, r),
            L(this, `referencedOuterFields`, i),
            L(this, `inputGroup`),
            L(this, `definition`),
            (this.inputGroup = e.getGroup()),
            (this.definition = { type: `array`, isNullable: !1, definition: t.definition }));
        }
        getHash() {
          return G(
            `ScalarFlatArray`,
            this.inputGroup.id,
            this.field.id,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new $();
          return (ft(this.field.collection) || e.add(this.field), new bE(this.ordering, e));
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.field,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new SE();
          return (
            e && n.merge(e),
            t && n.merge(t),
            {
              type: `array`,
              value: (yield* this.input.evaluate(n)).tuples.map((e) => e.getValue(this.field)),
            }
          );
        }
      }),
      (cD = { type: 0 }),
      (lD = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $T.in(n, r, cD) };
        }
      }),
      (uD = { type: 1 }),
      (dD = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `source`, e),
            L(this, `target`, t),
            L(this, `definition`, { type: `number`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarIndexOf`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Mf({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `number`, value: $T.indexOf(n, r, uD) };
        }
      }),
      (fD = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, {
              type: `array`,
              definition: { type: `string`, isNullable: !1 },
              isNullable: !1,
            }));
        }
        getHash() {
          return G(`ScalarIntersection`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
              left: this.left.evaluate(e, t),
              right: this.right.evaluate(e, t),
            }),
            i = Lp(n),
            a = Lp(r),
            o = [],
            s = i.size < a.size ? i : a,
            c = s === i ? a : i;
          for (let e of s) c.has(e) && o.push({ type: `string`, value: e });
          return { type: `array`, value: o };
        }
      }),
      (pD = class e extends DE {
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            L(this, `input`, e),
            L(this, `definition`, { type: `number`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarLength`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return { type: `number`, value: $T.length(n) };
        }
      }),
      (mD = class e extends DE {
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            L(this, `input`, e),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarNot`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          return { type: `boolean`, value: !Gf(yield* this.input.evaluate(e, t)) };
        }
      }),
      (hD = { type: 0 }),
      (gD = class e extends DE {
        constructor(e, t) {
          let n = new $();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new $();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i),
            L(this, `left`, e),
            L(this, `right`, t),
            L(this, `definition`, { type: `boolean`, isNullable: !1 }));
        }
        getHash() {
          return G(`ScalarNotIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Mf({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !$T.in(n, r, hD) };
        }
      }),
      (_D = class extends DE {
        constructor(e, t) {
          V(e.name !== fE, `Invalid field name`);
          let n = new $(),
            r = new $();
          (t ? r.add(e) : n.add(e),
            super(n, r, !0),
            L(this, `field`, e),
            L(this, `isOuterField`, t),
            L(this, `definition`),
            (this.definition = e.definition));
        }
        getHash() {
          return G(`ScalarVariable`, this.field.id, this.isOuterField);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate(e, t) {
          return this.isOuterField
            ? (V(e, `Context must exist`), e.getValue(this.field))
            : (V(t, `Tuple must exist`), t.getValue(this.field));
        }
      }),
      (vD = class {
        constructor(e) {
          L(this, `memo`, e);
        }
        finishRelational(e) {
          return this.memo.addRelational(e);
        }
        newRelationalScan(e) {
          let t = new IE(e);
          return this.finishRelational(t);
        }
        newRelationalIndexLookup(e, t) {
          let n = new PE(e, t);
          return this.finishRelational(n);
        }
        newRelationalLeftJoin(e, t, n) {
          let r = new nD(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalRightJoin(e, t, n) {
          return this.newRelationalLeftJoin(t, e, n);
        }
        newRelationalFilter(e, t) {
          if (t instanceof zE && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (e instanceof nD && t.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
            let n = this.newRelationalFilter(e.left, t);
            return this.newRelationalLeftJoin(n, e.right, e.constraint);
          }
          let n = new NE(e, t);
          return this.finishRelational(n);
        }
        newRelationalProject(e, t, n) {
          let r = new TE(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalLimit(e, t, n) {
          if (
            e instanceof TE &&
            t.referencedFields.subsetOf(e.inputGroup.relational.outputFields) &&
            n.providedByFields(e.inputGroup.relational.outputFields)
          ) {
            let r = this.newRelationalLimit(e.input, t, n);
            return this.newRelationalProject(r, e.projections, e.passthrough);
          }
          let r = new rD(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalOffset(e, t, n) {
          let r = new iD(e, t, n);
          return this.finishRelational(r);
        }
        finishScalar(e) {
          if (
            !(e instanceof zE) &&
            e.isSynchronous &&
            e.referencedFields.size === 0 &&
            e.referencedOuterFields.size === 0
          ) {
            let t = e.evaluateSync();
            return this.newScalarConstant(e.definition, t);
          }
          return this.memo.addScalar(e);
        }
        removeUnknown(e, t) {
          if (e.definition.type !== `unknown` || t.type === `unknown`) return e;
          let n = { ...t, isNullable: !0 };
          return this.newScalarCast(e, n);
        }
        newScalarVariable(e, t) {
          let n = new _D(e, t);
          return this.finishScalar(n);
        }
        newScalarConstant(e, t) {
          let n = new zE(e, t);
          return this.finishScalar(n);
        }
        newScalarNot(e) {
          if (e instanceof mD)
            return e.input.definition.type === `boolean`
              ? e.input
              : this.newScalarCast(e.input, { type: `boolean`, isNullable: !0 });
          if (e instanceof WE) return this.newScalarNotEquals(e.left, e.right);
          if (e instanceof YE) return this.newScalarEquals(e.left, e.right);
          if (e instanceof qE) return this.newScalarGreaterThanOrEqual(e.left, e.right);
          if (e instanceof JE) return this.newScalarGreaterThan(e.left, e.right);
          if (e instanceof GE) return this.newScalarLessThanOrEqual(e.left, e.right);
          if (e instanceof KE) return this.newScalarLessThan(e.left, e.right);
          if (e instanceof RE) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarOr(t, n);
          }
          if (e instanceof XE) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarAnd(t, n);
          }
          let t = new mD(e);
          return this.finishScalar(t);
        }
        newScalarAnd(e, t) {
          if (t instanceof zE && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (
            (e instanceof zE && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof zE && t.value?.type === `boolean` && t.value.value === !1)
          )
            return t;
          if (e instanceof zE && e.value?.type === `boolean` && e.value.value === !1) return e;
          let n = new RE(e, t);
          return this.finishScalar(n);
        }
        newScalarOr(e, t) {
          if (t instanceof zE && t.value?.type === `boolean` && t.value.value === !0) return t;
          if (
            (e instanceof zE && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof zE && t.value?.type === `boolean` && t.value.value === !1)
          )
            return e;
          if (e instanceof zE && e.value?.type === `boolean` && e.value.value === !1) return t;
          let n = new XE(e, t);
          return this.finishScalar(n);
        }
        newScalarEquals(e, t) {
          let n = e instanceof _D;
          if (t instanceof _D && !n) return this.newScalarEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new WE(e, t);
          return this.finishScalar(r);
        }
        newScalarNotEquals(e, t) {
          let n = e instanceof _D;
          if (t instanceof _D && !n) return this.newScalarNotEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new YE(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThan(e, t) {
          let n = e instanceof _D;
          if (t instanceof _D && !n) return this.newScalarGreaterThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new qE(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThanOrEqual(e, t) {
          let n = e instanceof _D;
          if (t instanceof _D && !n) return this.newScalarGreaterThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new JE(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThan(e, t) {
          let n = e instanceof _D;
          if (t instanceof _D && !n) return this.newScalarLessThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new GE(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThanOrEqual(e, t) {
          let n = e instanceof _D;
          if (t instanceof _D && !n) return this.newScalarLessThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new KE(e, t);
          return this.finishScalar(r);
        }
        newScalarIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new lD(e, t);
          return this.finishScalar(r);
        }
        newScalarNotIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new gD(e, t);
          return this.finishScalar(r);
        }
        newScalarCase(e, t, n) {
          if (e) {
            let n = [];
            for (let { when: r, then: i } of t) {
              let t = new kE(this.removeUnknown(r, e.definition), i);
              n.push(t);
            }
            t = n;
          }
          let r = new AE(e, t, n);
          return this.finishScalar(r);
        }
        newScalarContains(e, t) {
          let n = new VE(e, t);
          return this.finishScalar(n);
        }
        newScalarStartsWith(e, t) {
          let n = new QE(e, t);
          return this.finishScalar(n);
        }
        newScalarEndsWith(e, t) {
          let n = new UE(e, t);
          return this.finishScalar(n);
        }
        newScalarLength(e) {
          let t = new pD(e);
          return this.finishScalar(t);
        }
        newScalarIndexOf(e, t) {
          let n = new dD(e, t);
          return this.finishScalar(n);
        }
        newScalarArray(e, t, n, r, i) {
          let a = new aD(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarFlatArray(e, t, n, r, i) {
          let a = new sD(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarIntersection(e, t) {
          let n = new fD(e, t);
          return this.finishScalar(n);
        }
        newScalarCast(e, t) {
          if (e.definition.type === t.type) return e;
          let n = new oD(e, t);
          return this.finishScalar(n);
        }
      }),
      (yD = class extends uE {}),
      (bD = class e extends yD {
        constructor(e, t, n) {
          (super(!1),
            L(this, `input`, e),
            L(this, `fields`, t),
            L(this, `resolver`, n),
            L(this, `inputGroup`),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return G(`EnforcerResolve`, this.inputGroup.id, this.fields);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.fields);
        }
        getInputRequiredProps(e) {
          let t = new $();
          return new bE(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return Q.estimate(0, 100 * oE).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.fields, this.resolver);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e);
          V(this.fields.subsetOf(t.fields), `Fields can't be resolved`);
          let n = new Set();
          for (let e of this.fields)
            (V(e.collection, `Collection required to resolve field`), n.add(e.collection));
          for (let e of t.tuples) for (let t of this.fields) Rp(e.getValue(t), this.resolver);
          let r = yield Promise.all(
            Array.from(n).map(async (e) => {
              let n = [];
              for (let r of t.tuples) {
                let t = r.getPointer(e);
                t && n.push(t);
              }
              let r = await e.data.resolveItems(n);
              return (V(r.length === n.length, `Invalid number of items`), [e, r]);
            })
          );
          return t.map(t.fields, (e) => {
            let t = new SE();
            t.merge(e);
            for (let [n, i] of r) {
              let r = e.getPointer(n);
              if (!r) continue;
              let a = i.shift();
              (V(a, `Item not found`), V(a.pointer === r, `Pointer mismatch`));
              for (let e of n.fields) {
                let n = e.getValue(a);
                t.addValue(e, n);
              }
            }
            return t;
          });
        }
      }),
      (xD = { type: 0 }),
      (SD = class e extends yD {
        constructor(e, t) {
          (super(e.isSynchronous),
            L(this, `input`, e),
            L(this, `ordering`, t),
            L(this, `inputGroup`),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return G(`EnforcerSort`, this.inputGroup.id, this.ordering);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new $(e.resolvedFields);
          for (let { field: e } of this.ordering.fields)
            e.name !== fE && (ft(e.collection) || t.add(e));
          return new bE(new yE(), t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return new Q(0).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.ordering);
        }
        *evaluate(e) {
          return (yield* this.input.evaluate(e)).sort((e, t) => {
            for (let { field: n, direction: r } of this.ordering.fields) {
              let i = r === `asc`;
              if (n.name === fE) {
                let r = n.collection;
                V(r, `Collection required for sorting`);
                let a = e.getPointer(r);
                V(a, `Pointer required for sorting`);
                let o = { pointer: a, data: {} },
                  s = t.getPointer(r);
                V(s, `Pointer required for sorting`);
                let c = { pointer: s, data: {} },
                  l = r.data.compareItems(o, c);
                return i ? l : -l;
              }
              let a = e.getValue(n),
                o = t.getValue(n);
              if (!$T.equal(a, o, xD)) {
                if (pt(a) || $T.lessThan(a, o, xD)) return i ? -1 : 1;
                if (pt(o) || $T.greaterThan(a, o, xD)) return i ? 1 : -1;
                throw Error(`Invalid comparison`);
              }
            }
            return 0;
          });
        }
      }),
      (CD = class {
        constructor(e, t, n) {
          (L(this, `query`, e),
            L(this, `locale`, t),
            L(this, `resolver`, n),
            L(this, `memo`, new tD()),
            L(this, `normalizer`, new vD(this.memo)),
            L(this, `explorer`, new $E(this.normalizer)));
        }
        optimize() {
          let e = new jE(this.normalizer, this.query, this.locale).build(),
            t = e.takeNode().getGroup(),
            n = e.getRequiredProps();
          return (this.optimizeGroup(t, n), [t.getOptimized(n), e.getNamedFields()]);
        }
        optimizeGroup(e, t) {
          let n = e.getWinner(t);
          if (n.node) return n.cost;
          let r = e.nodes[0];
          (V(r, `Normalized node not found`), this.createEnforcer(n, r, t));
          for (let r of e.nodes) {
            if (t.canProvide(r)) {
              let e = r.optimize(this, t);
              n.update(r, e);
            }
            t.isMinimal && this.explorer.explore(r);
          }
          return n.cost;
        }
        createEnforcer(e, t, n) {
          if (n.resolvedFields.size > 0) {
            let r = new bD(t, n.resolvedFields, this.resolver),
              i = r.optimize(this, n);
            e.update(r, i);
          }
          if (n.ordering.length > 0) {
            let r = new SD(t, n.ordering),
              i = r.optimize(this, n);
            e.update(r, i);
          }
        }
      }),
      (wD = Of(`query-engine`)),
      (TD = class {
        async evalQuery(e, t, n, r = {}) {
          wD.enabled &&
            wD.debug(`Query:
${Zp(e)}`);
          let i = new dE(e, t, r),
            [a, o] = new CD(e, t, i).optimize(),
            s = await a.evaluateAsync(),
            c = Object.entries(o),
            l = [],
            u = jf(
              Nf(
                s.tuples.map((e) => {
                  let t = {},
                    r = {};
                  for (let [a, o] of c) {
                    let s = e.getValue(o);
                    ((t[a] = i.resolveValue(s)), n && (r[a] = s));
                  }
                  return (n && l.push(r), Mf(t));
                })
              )
            );
          return n ? [vt(u) ? await u : u, l] : u;
        }
        async serializeableQuery(e, t) {
          return this.evalQuery(e, t, !0);
        }
        async query(e, t, n) {
          return this.evalQuery(e, t, !1, n);
        }
        resolveSerializableQueryResult(e, t, n) {
          let r = new dE(t, n);
          return jf(
            Nf(
              e.map((e) => {
                let t = {},
                  n;
                for (n in e) {
                  let i = e[n];
                  t[n] = r.resolveValue(i);
                }
                return Mf(t);
              })
            )
          );
        }
      }),
      (ED = bv.QueryCache),
      (DD = class {
        constructor(e, t = 1 / 0) {
          (L(this, `queryEngine`, e),
            L(this, `maxSize`, t),
            L(this, `cache`, new Map()),
            L(this, `serializedCache`, Cv === void 0 ? void 0 : new Map()));
        }
        clear() {
          (this.cache.clear(), this.serializedCache?.clear());
        }
        prune() {
          if (!(this.cache.size <= this.maxSize))
            for (let [e, t] of this.cache) {
              if (this.cache.size <= this.maxSize) break;
              t.state !== `pending` && (this.cache.delete(e), this.serializedCache?.delete(e));
            }
        }
        get(e, t) {
          let n = em(e, t),
            r = this.cache.get(n);
          if (r) {
            if (
              (this.cache.delete(n),
              this.cache.set(n, r),
              Cv !== void 0 && this.serializedCache !== void 0 && !vp(n) && r.state === `fulfilled`)
            ) {
              let e = this.serializedCache.get(n);
              e !== void 0 && Cv.set(ED, n, e);
            }
            return r;
          }
          let i = new tv(() => {
            let r = vp(n),
              i = r ? void 0 : Dn(ED, n);
            if (i)
              try {
                return this.queryEngine.resolveSerializableQueryResult(i, e, t);
              } catch (e) {
                Tn(e, n);
              }
            return Cv !== void 0 && !r
              ? this.queryEngine
                  .serializeableQuery(e, t)
                  .then(([e, t]) => (this.serializedCache?.set(n, t), Cv.set(ED, n, t), e))
              : this.queryEngine.query(e, t);
          });
          return (this.cache.set(n, i), this.prune(), i);
        }
      }),
      (OD = new DD(new TD())),
      (kD = `style[data-framer-breakpoint-css]`),
      (AD = new Map()),
      (jD = `page`),
      (MD = Symbol(`cycle`)),
      (FD = (() => {
        let e = f(null);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (ID = (() => {
        let e = f(void 0);
        return ((e.displayName = `TickerItemContext`), e);
      })()),
      (LD = (e, t, n, r, i) => ({
        sign: 1,
        direction: i,
        lengthProp: t,
        viewportLengthProp: n,
        paddingStartProp: r,
        measureItem: (n) => ({ start: n[e], end: n[e] + n[t] }),
        getCumulativeInset: (t) => {
          let n = 0,
            r = t;
          for (; r; ) ((n += r[e]), (r = r.offsetParent));
          return n;
        },
      })),
      (RD = LD(`offsetLeft`, `offsetWidth`, `innerWidth`, `paddingLeft`, `right`)),
      (zD = LD(`offsetTop`, `offsetHeight`, `innerHeight`, `paddingTop`, `bottom`)),
      (BD = {
        ...RD,
        sign: -1,
        direction: `left`,
        paddingStartProp: `paddingRight`,
        measureItem: (e, t) => {
          let n = e.offsetWidth,
            r = Km(e, t);
          return { start: r, end: r + n };
        },
        getCumulativeInset: (e) => {
          let t = 0,
            n = e;
          for (; n; ) ((t += Km(n, n.offsetParent)), (n = n.offsetParent));
          return t;
        },
      }),
      (VD = { start: `flex-start`, end: `flex-end` }),
      (HD = g(nh)),
      (UD = { start: 0, end: 0 }),
      (WD = { display: `flex`, position: `relative` }),
      (GD = {
        display: `flex`,
        position: `relative`,
        willChange: `transform`,
        listStyleType: `none`,
        padding: 0,
        margin: 0,
        justifyContent: `flex-start`,
      }),
      (KD = { duration: 0.2, ease: `linear` }),
      (qD = g(function (e, t) {
        let {
            children: n,
            as: r,
            tickerEffectVelocity: i,
            tickerEffectAlign: a,
            axis: o,
            directionModifier: s,
            hoverModifier: c,
            gap: l,
            overflow: u,
            playState: d,
            ...f
          } = e,
          p = r ?? P.div,
          m = Xo(),
          h = (d === `paused` ? 0 : (i ?? 100)) * s;
        return y(HD, {
          ref: t,
          as: p,
          ...f,
          gap: l,
          axis: o,
          align: a ?? `center`,
          isStatic: m,
          velocity: h,
          hoverFactor: c,
          itemSize: `manual`,
          overflow: u,
        });
      })),
      (JD = g(function (e, n) {
        let {
            children: r,
            as: i,
            tickerEffectVelocity: a,
            tickerEffectAlign: s,
            axis: c,
            directionModifier: l,
            hoverModifier: u,
            gap: d,
            overflow: f,
            playState: p,
            ...m
          } = e,
          h = i ?? P.div,
          g = fi() === `rtl` && c === `x` ? -1 : 1,
          _ = (p === `paused` ? 0 : (a ?? 100)) * l * g,
          v = le(0),
          b = t(0),
          x = t(!1),
          S = t(!1),
          C = t(!1),
          w = (e) => {
            C.current &&
              e.target &&
              e.target !== e.currentTarget &&
              (e.preventDefault(), e.stopPropagation());
          };
        return (
          ue((e, t) => {
            let n = Math.abs(v.getVelocity()),
              r = S.current ? _ * u : _;
            if (performance.now() > b.current && (!x.current || n < Math.abs(r))) {
              let e = (t / 1e3) * r,
                n = v.get() - e;
              ((x.current &&= (v.stop(), !1)), v.set(n));
            }
          }),
          o(() => {
            p === `paused` && v.stop();
          }, [p, v]),
          y(HD, {
            ref: n,
            as: h,
            ...m,
            gap: d,
            axis: c,
            align: s ?? `center`,
            itemSize: `manual`,
            overflow: f,
            _dragX: c === `x` ? v : void 0,
            _dragY: c === `y` ? v : void 0,
            offset: v,
            drag: c,
            dragMomentum: !0,
            onClickCapture: w,
            onDragStart: () => {
              C.current = !0;
            },
            onDragEnd: () => {
              ((b.current = performance.now()),
                (x.current = !0),
                setTimeout(() => {
                  C.current = !1;
                }, 5));
            },
            onMouseEnter: () => {
              S.current = !0;
            },
            onMouseLeave: () => {
              S.current = !1;
            },
          })
        );
      })),
      (YD = (() => {
        let e = f(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (XD = ({ onPlayStateChange: e, children: t }) => {
        let n = u(
          () => ({ start: () => M(() => e(`running`)), stop: () => M(() => e(`paused`)) }),
          [e]
        );
        return y(YD.Provider, { value: n, children: t });
      }),
      (ZD = g(function (e, t) {
        let {
            children: n,
            tickerEffectDraggable: r,
            tickerEffectStackDirection: i,
            tickerEffectXOverflow: a,
            tickerEffectYOverflow: o,
            tickerEffectOverflow: s,
            tickerEffectGap: l,
            tickerEffectDirectionModifier: u,
            tickerEffectHoverModifier: d,
            tickerEffectPosition: f,
            tickerEffectIsDataRepeater: p,
            style: m,
            ...h
          } = e,
          g = Xo(),
          [_, v] = c(`running`),
          b = i?.startsWith(`column`) ? `y` : `x`,
          x = u === `reverse` ? -1 : 1,
          S = U(d) ? d / 100 : 1,
          C = (b === `x` ? (a ?? s ?? `visible`) : (o ?? s ?? `visible`)) === `visible`,
          w = ah(l, b),
          T = Bm(n),
          E = { ...m, "--ticker-cms-total-children": p ? T.length : void 0, position: f };
        return g || !r
          ? y(XD, {
              onPlayStateChange: v,
              children: y(qD, {
                ...h,
                style: E,
                ref: t,
                axis: b,
                gap: w,
                overflow: C,
                directionModifier: x,
                hoverModifier: S,
                items: T,
                playState: _,
              }),
            })
          : y(XD, {
              onPlayStateChange: v,
              children: y(JD, {
                ...h,
                style: E,
                ref: t,
                axis: b,
                gap: w,
                overflow: C,
                directionModifier: x,
                hoverModifier: S,
                items: T,
                playState: _,
              }),
            });
      })),
      (QD = (e) => (t) => (t.tickerEffectEnabled ? y(ZD, { ...t, as: e }) : y(e, { ...t }))),
      ($D = new Set([
        `visibleVariantId`,
        `obscuredVariantId`,
        `threshold`,
        `animateOnce`,
        `variantAppearEffectEnabled`,
        `targets`,
        `exitTarget`,
        `scrollDirection`,
      ])),
      (eO = { inputRange: [], outputRange: [] }),
      (tO = (e) =>
        r.forwardRef((t, n) => {
          if (J.current() === J.canvas) return y(e, { ...t, ref: n });
          let [i, a] = sl(t, $D),
            {
              visibleVariantId: o,
              obscuredVariantId: s,
              animateOnce: c,
              threshold: l,
              variantAppearEffectEnabled: u,
              targets: d,
              exitTarget: f,
              scrollDirection: p,
            } = i,
            [m, h] = r.useState(s),
            g = r.useRef(!1),
            _ = oc(n);
          uc(
            _,
            (e) => {
              i.targets ||
                i.scrollDirection ||
                (c && g.current === !0) ||
                (g.current !== e &&
                  ((g.current = e),
                  r.startTransition(() => {
                    h(e ? o : s);
                  })));
            },
            { enabled: u, animateOnce: c, threshold: { y: l } }
          );
          let v = Gt(),
            b = r.useRef(v);
          return (
            r.useEffect(() => {
              if (p || !d) return;
              b.current !== v && ((b.current = v), r.startTransition(() => h(s)));
              let e = {},
                t;
              return Be((n, { y: i }) => {
                if (!d[0] || (d[0].ref && !d[0].ref.current)) return;
                let { inputRange: a, outputRange: o } = sh(d, (l ?? 0) * i.containerLength, f);
                if (a.length === 0 || a.length !== o.length) return;
                let s = Math.floor(me(i.current, a, o));
                if (c && e[s]) return;
                e[s] = !0;
                let u = d[s]?.target ?? void 0;
                u !== t &&
                  ((t = u),
                  r.startTransition(() => {
                    h(u);
                  }));
              });
            }, [v, c, l, d, t.variant, p, f]),
            Nl(p, (e) => r.startTransition(() => h(e)), { enabled: u, repeat: !c }),
            Kt(() => {
              if (!u) return;
              let e = !i.targets && !i.scrollDirection ? i.obscuredVariantId : void 0;
              r.startTransition(() => h(e));
            }),
            !(`variantAppearEffectEnabled` in i) || u === !0
              ? y(e, { ...a, variant: m ?? t.variant, ref: _ })
              : y(e, { ...a })
          );
        })),
      (nO = r.createContext(void 0)),
      (rO = () => r.useContext(nO)),
      (iO = {
        Arial: {
          Regular: { selector: `Arial`, weight: void 0 },
          Black: { selector: `Arial-Black`, weight: void 0 },
          Narrow: { selector: `Arial Narrow`, weight: void 0 },
          "Rounded Bold": { selector: `Arial Rounded MT Bold`, weight: void 0 },
        },
        Avenir: {
          Book: { selector: `Avenir`, weight: void 0 },
          Light: { selector: `Avenir-Light`, weight: void 0 },
          Medium: { selector: `Avenir-Medium`, weight: void 0 },
          Heavy: { selector: `Avenir-Heavy`, weight: void 0 },
          Black: { selector: `Avenir-Black`, weight: void 0 },
        },
        "Avenir Next": {
          Regular: { selector: `Avenir Next`, weight: void 0 },
          "Ultra Light": { selector: `AvenirNext-UltraLight`, weight: void 0 },
          Medium: { selector: `AvenirNext-Medium`, weight: void 0 },
          "Demi Bold": { selector: `AvenirNext-DemiBold`, weight: void 0 },
          Heavy: { selector: `AvenirNext-Heavy`, weight: void 0 },
        },
        "Avenir Next Condensed": {
          Regular: { selector: `Avenir Next Condensed`, weight: void 0 },
          "Ultra Light": { selector: `AvenirNextCondensed-UltraLight`, weight: void 0 },
          Medium: { selector: `AvenirNextCondensed-Medium`, weight: void 0 },
          "Demi Bold": { selector: `AvenirNextCondensed-DemiBold`, weight: void 0 },
          Heavy: { selector: `AvenirNextCondensed-Heavy`, weight: void 0 },
        },
        Baskerville: {
          Regular: { selector: `Baskerville`, weight: void 0 },
          "Semi Bold": { selector: `Baskerville-SemiBold`, weight: void 0 },
        },
        "Bodoni 72": {
          Book: { selector: `Bodoni 72`, weight: void 0 },
          Oldstyle: { selector: `Bodoni 72 Oldstyle`, weight: void 0 },
          Smallcaps: { selector: `Bodoni 72 Smallcaps`, weight: void 0 },
        },
        Courier: { Regular: { selector: `Courier`, weight: void 0 } },
        "Courier New": { Regular: { selector: `Courier New`, weight: void 0 } },
        Futura: {
          Medium: { selector: `Futura`, weight: void 0 },
          Condensed: { selector: `Futura-CondensedMedium`, weight: void 0 },
          "Condensed ExtraBold": { selector: `Futura-CondensedExtraBold`, weight: void 0 },
        },
        Georgia: { Regular: { selector: `Georgia`, weight: void 0 } },
        "Gill Sans": {
          Regular: { selector: `Gill Sans`, weight: void 0 },
          Light: { selector: `GillSans-Light`, weight: void 0 },
          SemiBold: { selector: `GillSans-SemiBold`, weight: void 0 },
          UltraBold: { selector: `GillSans-UltraBold`, weight: void 0 },
        },
        Helvetica: {
          Regular: { selector: `Helvetica`, weight: void 0 },
          Light: { selector: `Helvetica-Light`, weight: void 0 },
          Bold: { selector: `Helvetica-Bold`, weight: void 0 },
          Oblique: { selector: `Helvetica-Oblique`, weight: void 0 },
          "Light Oblique": { selector: `Helvetica-LightOblique`, weight: void 0 },
          "Bold Oblique": { selector: `Helvetica-BoldOblique`, weight: void 0 },
        },
        "Helvetica Neue": {
          Regular: { selector: `Helvetica Neue`, weight: void 0 },
          UltraLight: { selector: `HelveticaNeue-UltraLight`, weight: void 0 },
          Thin: { selector: `HelveticaNeue-Thin`, weight: void 0 },
          Light: { selector: `HelveticaNeue-Light`, weight: void 0 },
          Medium: { selector: `HelveticaNeue-Medium`, weight: void 0 },
          Bold: { selector: `HelveticaNeue-Bold`, weight: void 0 },
          Italic: { selector: `HelveticaNeue-Italic`, weight: void 0 },
          "UltraLight Italic": { selector: `HelveticaNeue-UltraLightItalic`, weight: void 0 },
          "Thin Italic": { selector: `HelveticaNeue-ThinItalic`, weight: void 0 },
          "Light Italic": { selector: `HelveticaNeue-LightItalic`, weight: void 0 },
          "Medium Italic": { selector: `HelveticaNeue-MediumItalic`, weight: void 0 },
          "Bold Italic": { selector: `HelveticaNeue-BoldItalic`, weight: void 0 },
          "Condensed Bold": { selector: `HelveticaNeue-CondensedBold`, weight: void 0 },
          "Condensed Black": { selector: `HelveticaNeue-CondensedBlack`, weight: void 0 },
        },
        "Hoefler Text": { Regular: { selector: `Hoefler Text`, weight: void 0 } },
        Impact: { Regular: { selector: `Impact`, weight: void 0 } },
        "Lucida Grande": { Regular: { selector: `Lucida Grande`, weight: void 0 } },
        Menlo: { Regular: { selector: `Menlo`, weight: void 0 } },
        Monaco: { Regular: { selector: `Monaco`, weight: void 0 } },
        Optima: {
          Regular: { selector: `Optima`, weight: void 0 },
          ExtraBlack: { selector: `Optima-ExtraBlack`, weight: void 0 },
        },
        Palatino: { Regular: { selector: `Palatino`, weight: void 0 } },
        "SF Pro Display": {
          Regular: { selector: `__SF-UI-Display-Regular__`, weight: 400 },
          Ultralight: { selector: `__SF-UI-Display-Ultralight__`, weight: 100 },
          Thin: { selector: `__SF-UI-Display-Thin__`, weight: 200 },
          Light: { selector: `__SF-UI-Display-Light__`, weight: 300 },
          Medium: { selector: `__SF-UI-Display-Medium__`, weight: 500 },
          Semibold: { selector: `__SF-UI-Display-Semibold__`, weight: 600 },
          Bold: { selector: `__SF-UI-Display-Bold__`, weight: 700 },
          Heavy: { selector: `__SF-UI-Display-Heavy__`, weight: 800 },
          Black: { selector: `__SF-UI-Display-Black__`, weight: 900 },
          Italic: { selector: `__SF-UI-Display-Italic__`, weight: 400 },
          "Ultralight Italic": { selector: `__SF-UI-Display-Ultralight-Italic__`, weight: 100 },
          "Thin Italic": { selector: `__SF-UI-Display-Thin-Italic__`, weight: 200 },
          "Light Italic": { selector: `__SF-UI-Display-Light-Italic__`, weight: 300 },
          "Medium Italic": { selector: `__SF-UI-Display-Medium-Italic__`, weight: 500 },
          "Semibold Italic": { selector: `__SF-UI-Display-Semibold-Italic__`, weight: 600 },
          "Bold Italic": { selector: `__SF-UI-Display-Bold-Italic__`, weight: 700 },
          "Heavy Italic": { selector: `__SF-UI-Display-Heavy-Italic__`, weight: 800 },
          "Black Italic": { selector: `__SF-UI-Display-Black-Italic__`, weight: 900 },
        },
        "SF Pro Display Condensed": {
          Regular: { selector: `__SF-UI-Display-Condensed-Regular__`, weight: 400 },
          Ultralight: { selector: `__SF-UI-Display-Condensed-Ultralight__`, weight: 100 },
          Thin: { selector: `__SF-UI-Display-Condensed-Thin__`, weight: 200 },
          Light: { selector: `__SF-UI-Display-Condensed-Light__`, weight: 300 },
          Medium: { selector: `__SF-UI-Display-Condensed-Medium__`, weight: 500 },
          Semibold: { selector: `__SF-UI-Display-Condensed-Semibold__`, weight: 600 },
          Bold: { selector: `__SF-UI-Display-Condensed-Bold__`, weight: 700 },
          Heavy: { selector: `__SF-UI-Display-Condensed-Heavy__`, weight: 800 },
          Black: { selector: `__SF-UI-Display-Condensed-Black__`, weight: 900 },
        },
        "SF Pro Text": {
          Regular: { selector: `__SF-UI-Text-Regular__`, weight: 400 },
          Light: { selector: `__SF-UI-Text-Light__`, weight: 200 },
          Medium: { selector: `__SF-UI-Text-Medium__`, weight: 500 },
          Semibold: { selector: `__SF-UI-Text-Semibold__`, weight: 600 },
          Bold: { selector: `__SF-UI-Text-Bold__`, weight: 700 },
          Heavy: { selector: `__SF-UI-Text-Heavy__`, weight: 800 },
          Italic: { selector: `__SF-UI-Text-Italic__`, weight: 400 },
          "Light Italic": { selector: `__SF-UI-Text-Light-Italic__`, weight: 200 },
          "Medium Italic": { selector: `__SF-UI-Text-Medium-Italic__`, weight: 500 },
          "Semibold Italic": { selector: `__SF-UI-Text-Semibold-Italic__`, weight: 600 },
          "Bold Italic": { selector: `__SF-UI-Text-Bold-Italic__`, weight: 700 },
          "Heavy Italic": { selector: `__SF-UI-Text-Heavy-Italic__`, weight: 800 },
        },
        "SF Pro Text Condensed": {
          Regular: { selector: `__SF-UI-Text-Condensed-Regular__`, weight: 400 },
          Light: { selector: `__SF-UI-Text-Condensed-Light__`, weight: 200 },
          Medium: { selector: `__SF-UI-Text-Condensed-Medium__`, weight: 500 },
          Semibold: { selector: `__SF-UI-Text-Condensed-Semibold__`, weight: 600 },
          Bold: { selector: `__SF-UI-Text-Condensed-Bold__`, weight: 700 },
          Heavy: { selector: `__SF-UI-Text-Condensed-Heavy__`, weight: 800 },
        },
        Tahoma: { Regular: { selector: `Tahoma`, weight: void 0 } },
        Times: { Regular: { selector: `Times`, weight: void 0 } },
        "Times New Roman": { Regular: { selector: `Times New Roman`, weight: void 0 } },
        Trebuchet: { Regular: { selector: `Trebuchet MS`, weight: void 0 } },
        Verdana: { Regular: { selector: `Verdana`, weight: void 0 } },
      }),
      (aO = {
        "__SF-Compact-Display-Regular__": `SFCompactDisplay-Regular|.SFCompactDisplay-Regular`,
        "__SF-Compact-Display-Ultralight__": `SFCompactDisplay-Ultralight|.SFCompactDisplay-Ultralight`,
        "__SF-Compact-Display-Thin__": `SFCompactDisplay-Thin|.SFCompactDisplay-Thin`,
        "__SF-Compact-Display-Light__": `SFCompactDisplay-Light|.SFCompactDisplay-Light`,
        "__SF-Compact-Display-Medium__": `SFCompactDisplay-Medium|.SFCompactDisplay-Medium`,
        "__SF-Compact-Display-Semibold__": `SFCompactDisplay-Semibold|.SFCompactDisplay-Semibold`,
        "__SF-Compact-Display-Heavy__": `SFCompactDisplay-Heavy|.SFCompactDisplay-Heavy`,
        "__SF-Compact-Display-Black__": `SFCompactDisplay-Black|.SFCompactDisplay-Black`,
        "__SF-Compact-Display-Bold__": `SFCompactDisplay-Bold|.SFCompactDisplay-Bold`,
        "__SF-UI-Text-Regular__": `.SFNSText|SFProText-Regular|SFUIText-Regular|.SFUIText`,
        "__SF-UI-Text-Light__": `.SFNSText-Light|SFProText-Light|SFUIText-Light|.SFUIText-Light`,
        "__SF-UI-Text-Medium__": `.SFNSText-Medium|SFProText-Medium|SFUIText-Medium|.SFUIText-Medium`,
        "__SF-UI-Text-Semibold__": `.SFNSText-Semibold|SFProText-Semibold|SFUIText-Semibold|.SFUIText-Semibold`,
        "__SF-UI-Text-Bold__": `.SFNSText-Bold|SFProText-Bold|SFUIText-Bold|.SFUIText-Bold`,
        "__SF-UI-Text-Heavy__": `.SFNSText-Heavy|SFProText-Heavy|.SFUIText-Heavy`,
        "__SF-UI-Text-Italic__": `.SFNSText-Italic|SFProText-Italic|SFUIText-Italic|.SFUIText-Italic`,
        "__SF-UI-Text-Light-Italic__": `.SFNSText-LightItalic|SFProText-LightItalic|SFUIText-LightItalic|.SFUIText-LightItalic`,
        "__SF-UI-Text-Medium-Italic__": `.SFNSText-MediumItalic|SFProText-MediumItalic|SFUIText-MediumItalic|.SFUIText-MediumItalic`,
        "__SF-UI-Text-Semibold-Italic__": `.SFNSText-SemiboldItalic|SFProText-SemiboldItalic|SFUIText-SemiboldItalic|.SFUIText-SemiboldItalic`,
        "__SF-UI-Text-Bold-Italic__": `.SFNSText-BoldItalic|SFProText-BoldItalic|SFUIText-BoldItalic|.SFUIText-BoldItalic`,
        "__SF-UI-Text-Heavy-Italic__": `.SFNSText-HeavyItalic|SFProText-HeavyItalic|.SFUIText-HeavyItalic`,
        "__SF-Compact-Text-Regular__": `SFCompactText-Regular|.SFCompactText-Regular`,
        "__SF-Compact-Text-Light__": `SFCompactText-Light|.SFCompactText-Light`,
        "__SF-Compact-Text-Medium__": `SFCompactText-Medium|.SFCompactText-Medium`,
        "__SF-Compact-Text-Semibold__": `SFCompactText-Semibold|.SFCompactText-Semibold`,
        "__SF-Compact-Text-Bold__": `SFCompactText-Bold|.SFCompactText-Bold`,
        "__SF-Compact-Text-Heavy__": `SFCompactText-Heavy|.SFCompactText-Heavy`,
        "__SF-Compact-Text-Italic__": `SFCompactText-Italic|.SFCompactText-Italic`,
        "__SF-Compact-Text-Light-Italic__": `SFCompactText-LightItalic|.SFCompactText-LightItalic`,
        "__SF-Compact-Text-Medium-Italic__": `SFCompactText-MediumItalic|.SFCompactText-MediumItalic`,
        "__SF-Compact-Text-Semibold-Italic__": `SFCompactText-SemiboldItalic|.SFCompactText-SemiboldItalic`,
        "__SF-Compact-Text-Bold-Italic__": `SFCompactText-BoldItalic|.SFCompactText-BoldItalic`,
        "__SF-Compact-Text-Heavy-Italic__": `SFCompactText-HeavyItalic|.SFCompactText-HeavyItalic`,
        "__SF-UI-Display-Condensed-Regular__": `.SFNSDisplayCondensed-Regular|SFUIDisplayCondensed-Regular|.SFUIDisplayCondensed-Regular`,
        "__SF-UI-Display-Condensed-Ultralight__": `.SFNSDisplayCondensed-Ultralight|SFUIDisplayCondensed-Ultralight|.SFUIDisplayCondensed-Ultralight`,
        "__SF-UI-Display-Condensed-Thin__": `.SFNSDisplayCondensed-Thin|SFUIDisplayCondensed-Thin|.SFUIDisplayCondensed-Thin`,
        "__SF-UI-Display-Condensed-Light__": `.SFNSDisplayCondensed-Light|SFUIDisplayCondensed-Light|.SFUIDisplayCondensed-Light`,
        "__SF-UI-Display-Condensed-Medium__": `.SFNSDisplayCondensed-Medium|SFUIDisplayCondensed-Medium|.SFUIDisplayCondensed-Medium`,
        "__SF-UI-Display-Condensed-Semibold__": `.SFNSDisplayCondensed-Semibold|SFUIDisplayCondensed-Semibold|.SFUIDisplayCondensed-Semibold`,
        "__SF-UI-Display-Condensed-Bold__": `.SFNSDisplayCondensed-Bold|SFUIDisplayCondensed-Bold|.SFUIDisplayCondensed-Bold`,
        "__SF-UI-Display-Condensed-Heavy__": `.SFNSDisplayCondensed-Heavy|SFUIDisplayCondensed-Heavy|.SFUIDisplayCondensed-Heavy`,
        "__SF-UI-Display-Condensed-Black__": `.SFNSDisplayCondensed-Black|.SFUIDisplayCondensed-Black`,
        "__SF-UI-Display-Regular__": `.SFNSDisplay|SFProDisplay-Regular|SFUIDisplay-Regular|.SFUIDisplay`,
        "__SF-UI-Display-Ultralight__": `.SFNSDisplay-Ultralight|SFProDisplay-Ultralight|SFUIDisplay-Ultralight|.SFUIDisplay-Ultralight`,
        "__SF-UI-Display-Thin__": `.SFNSDisplay-Thin|SFProDisplay-Thin|SFUIDisplay-Thin|.SFUIDisplay-Thin`,
        "__SF-UI-Display-Light__": `.SFNSDisplay-Light|SFProDisplay-Light|SFUIDisplay-Light|.SFUIDisplay-Light`,
        "__SF-UI-Display-Medium__": `.SFNSDisplay-Medium|SFProDisplay-Medium|SFUIDisplay-Medium|.SFUIDisplay-Medium`,
        "__SF-UI-Display-Semibold__": `.SFNSDisplay-Semibold|SFProDisplay-Semibold|SFUIDisplay-Semibold|.SFUIDisplay-Semibold`,
        "__SF-UI-Display-Bold__": `.SFNSDisplay-Bold|SFProDisplay-Bold|SFUIDisplay-Bold|.SFUIDisplay-Bold`,
        "__SF-UI-Display-Heavy__": `.SFNSDisplay-Heavy|SFProDisplay-Heavy|SFUIDisplay-Heavy|.SFUIDisplay-Heavy`,
        "__SF-UI-Display-Black__": `.SFNSDisplay-Black|SFProDisplay-Black|.SFUIDisplay-Black`,
        "__SF-UI-Display-Italic__": `.SFNSDisplay-Italic|SFProDisplay-Italic|SFUIDisplay-Italic`,
        "__SF-UI-Display-Ultralight-Italic__": `.SFNSDisplay-UltralightItalic|SFProDisplay-UltralightItalic|SFUIDisplay-UltralightItalic|.SFUIDisplay-UltralightItalic`,
        "__SF-UI-Display-Thin-Italic__": `.SFNSDisplay-ThinItalic|SFProDisplay-ThinItalic|SFUIDisplay-ThinItalic|.SFUIDisplay-ThinItalic`,
        "__SF-UI-Display-Light-Italic__": `.SFNSDisplay-LightItalic|SFProDisplay-LightItalic|SFUIDisplay-LightItalic|.SFUIDisplay-LightItalic`,
        "__SF-UI-Display-Medium-Italic__": `.SFNSDisplay-MediumItalic|SFProDisplay-MediumItalic|SFUIDisplay-MediumItalic|.SFUIDisplay-MediumItalic`,
        "__SF-UI-Display-Semibold-Italic__": `.SFNSDisplay-SemiboldItalic|SFProDisplay-SemiboldItalic|SFUIDisplay-SemiboldItalic|.SFUIDisplay-SemiboldItalic`,
        "__SF-UI-Display-Bold-Italic__": `.SFNSDisplay-BoldItalic|SFProDisplay-BoldItalic|SFUIDisplay-BoldItalic|.SFUIDisplay-BoldItalic`,
        "__SF-UI-Display-Heavy-Italic__": `.SFNSDisplay-HeavyItalic|SFProDisplay-HeavyItalic|SFUIDisplay-HeavyItalic|.SFUIDisplay-HeavyItalic`,
        "__SF-UI-Display-Black-Italic__": `.SFNSDisplay-BlackItalic|SFProDisplay-BlackItalic|.SFUIDisplay-BlackItalic`,
        "__SF-UI-Text-Condensed-Regular__": `.SFNSTextCondensed-Regular|SFUITextCondensed-Regular|.SFUITextCondensed-Regular`,
        "__SF-UI-Text-Condensed-Light__": `.SFNSTextCondensed-Light|SFUITextCondensed-Light|.SFUITextCondensed-Light`,
        "__SF-UI-Text-Condensed-Medium__": `.SFNSTextCondensed-Medium|SFUITextCondensed-Medium|.SFUITextCondensed-Medium`,
        "__SF-UI-Text-Condensed-Semibold__": `.SFNSTextCondensed-Semibold|SFUITextCondensed-Semibold|.SFUITextCondensed-Semibold`,
        "__SF-UI-Text-Condensed-Bold__": `.SFNSTextCondensed-Bold|SFUITextCondensed-Bold|.SFUITextCondensed-Bold`,
        "__SF-UI-Text-Condensed-Heavy__": `.SFNSTextCondensed-Heavy|.SFUITextCondensed-Heavy`,
        "__SF-Compact-Rounded-Regular__": `SFCompactRounded-Regular|.SFCompactRounded-Regular`,
        "__SF-Compact-Rounded-Ultralight__": `SFCompactRounded-Ultralight|.SFCompactRounded-Ultralight`,
        "__SF-Compact-Rounded-Thin__": `SFCompactRounded-Thin|.SFCompactRounded-Thin`,
        "__SF-Compact-Rounded-Light__": `SFCompactRounded-Light|.SFCompactRounded-Light`,
        "__SF-Compact-Rounded-Medium__": `SFCompactRounded-Medium|.SFCompactRounded-Medium`,
        "__SF-Compact-Rounded-Semibold__": `SFCompactRounded-Semibold|.SFCompactRounded-Semibold`,
        "__SF-Compact-Rounded-Bold__": `SFCompactRounded-Bold|.SFCompactRounded-Bold`,
        "__SF-Compact-Rounded-Heavy__": `SFCompactRounded-Heavy|.SFCompactRounded-Heavy`,
        "__SF-Compact-Rounded-Black__": `SFCompactRounded-Black|.SFCompactRounded-Black`,
      }),
      (oO = iO),
      (sO = `System Default`),
      (cO = class {
        constructor() {
          (L(this, `name`, `local`),
            L(this, `fontFamilies`, []),
            L(this, `byFamilyName`, new Map()),
            L(this, `fontAliasBySelector`, new Map()),
            L(this, `fontAliases`, new Map()));
        }
        getFontFamilyByName(e) {
          return this.byFamilyName.get(e) ?? null;
        }
        createFontFamily(e) {
          let t = { name: e, fonts: [], source: this.name };
          return (this.addFontFamily(t), t);
        }
        addFontFamily(e) {
          (this.fontFamilies.push(e), this.byFamilyName.set(e.name, e));
        }
        importFonts() {
          let e = [];
          for (let t of Object.keys(oO)) {
            let n = oO[t];
            if (!n) continue;
            let r = this.createFontFamily(t);
            for (let e of Object.keys(n)) {
              let t = n[e];
              if (!t) continue;
              let { selector: i, weight: a } = t,
                o = { variant: e, selector: i, weight: a, family: r, cssFamilyName: r.name };
              r.fonts.push(o);
            }
            e.push(...r.fonts);
          }
          for (let [e, t] of Object.entries(aO)) this.addFontAlias(e, t);
          let { fontFamily: t, aliases: n } = this.getSystemFontFamily();
          this.addFontFamily(t);
          for (let [e, t] of n) this.addFontAlias(e, t);
          return (e.push(...t.fonts), e);
        }
        addFontAlias(e, t) {
          (this.fontAliases.set(e, t), this.fontAliasBySelector.set(t, e));
        }
        getSystemFontFamily() {
          let e = { name: sO, fonts: [], source: this.name },
            t = new Map(),
            n = [400, 100, 200, 300, 500, 600, 700, 800, 900];
          for (let r of [`normal`, `italic`])
            for (let i of n) {
              let n = lh(i, r),
                a = `__SystemDefault-${i}-${r}__`,
                o = {
                  variant: n,
                  selector: a,
                  style: r,
                  weight: i,
                  family: e,
                  cssFamilyName: e.name,
                };
              (e.fonts.push(o),
                t.set(
                  a,
                  `system-ui|-apple-system|BlinkMacSystemFont|Segoe UI|Roboto|Oxygen|Ubuntu|Cantarell|Fira Sans|Droid Sans|Helvetica Neue|sans-serif`
                ));
            }
          return { fontFamily: e, aliases: t };
        }
        getFontAliasBySelector(e) {
          return this.fontAliasBySelector.get(e) || null;
        }
        getFontSelectorByAlias(e) {
          return this.fontAliases.get(e) || null;
        }
        isFontFamilyAlias(e) {
          return !!(e && /^__.*__$/u.exec(e));
        }
      }),
      (lO = {
        100: `Thin`,
        200: `Extra Light`,
        300: `Light`,
        400: `Normal`,
        500: `Medium`,
        600: `Semi Bold`,
        700: `Bold`,
        800: `Extra Bold`,
        900: `Black`,
      }),
      (uO = class extends Map {
        constructor() {
          (super(...arguments), L(this, `_hash`, 0));
        }
        get hash() {
          return this._hash;
        }
        set(e, t) {
          return (this._hash++, super.set(e, t));
        }
        delete(e) {
          return (this._hash++, super.delete(e));
        }
        clear() {
          return (this._hash++, super.clear());
        }
      }),
      (fO = `Variable`),
      (pO = `BI;`),
      (mO = class {
        constructor() {
          (L(this, `name`, `builtIn`),
            L(this, `fontFamilies`, []),
            L(this, `byFamilyName`, new Map()),
            L(this, `assetByKey`, new Map()));
        }
        importFonts(e) {
          ((this.fontFamilies.length = 0), this.byFamilyName.clear(), this.assetByKey.clear());
          let t = [];
          for (let n of e) {
            if (!this.isValidBuiltInFont(n)) continue;
            let { properties: e } = n,
              r = e.font.fontFamily,
              i = this.createFontFamily(r, e.font.foundryName, e.font.fontVersion),
              a = e.font.openTypeData,
              o = e.font.variationAxes,
              s = Array.isArray(o),
              c = s ? `variable` : e.font.fontSubFamily || `regular`,
              l = mh(n),
              u = vh(o),
              d = {
                assetKey: n.key,
                family: i,
                selector: this.createSelector(r, c, e.font.fontVersion),
                variant: c,
                file: l,
                hasOpenTypeFeatures: _h(a),
                variationAxes: u,
                category: e.font.fontCategory,
                weight: s ? Sh(u, e.font.faceDescriptors?.weight) : xh(c),
                style: wh(c),
                cssFamilyName: hh(r, s),
              };
            (i.fonts.push(d), this.assetByKey.set(n.key, n), t.push(d));
          }
          for (let e of this.fontFamilies)
            e.fonts.sort((e, t) => {
              let n = xh(e.variant),
                r = xh(t.variant);
              return !n || !r ? 1 : n - r;
            });
          return t;
        }
        static parseVariant(e) {
          let t = Ch(e);
          return {
            weight: t === `variable` || t === `variable-italic` ? 400 : hO[t],
            style: wh(e),
          };
        }
        getFontBySelector(e) {
          let t = this.parseSelector(e);
          if (!t) return;
          let n = this.getFontFamilyByName(t.name);
          if (n) return n.fonts.find((t) => t.selector === e);
        }
        getFontFamilyByName(e) {
          return this.byFamilyName.get(e) ?? null;
        }
        createFontFamily(e, t, n) {
          let r = this.byFamilyName.get(e);
          if (r && r.version === n) return r;
          let i = { source: this.name, name: e, fonts: [], foundryName: t, version: n };
          return (this.addFontFamily(i), i);
        }
        getOpenTypeFeatures(e) {
          V(e.assetKey, `Font must have an asset key`);
          let t = this.assetByKey.get(e.assetKey)?.properties?.font?.openTypeData;
          return _h(t)
            ? t?.map((e) => {
                if (yh(e)) return { tag: e.tag, coverage: e.coverage };
              })
            : [];
        }
        isValidBuiltInFont(e) {
          return !e.mimeType.startsWith(`font/`) ||
            e.properties?.kind !== `font` ||
            !e.properties.font ||
            !e.properties.font.fontVersion ||
            !e.properties.font.fontFamily
            ? !1
            : `fontFamily` in e.properties.font;
        }
        createSelector(e, t, n) {
          return `${pO}${e}/${t}/${n}`;
        }
        parseSelector(e) {
          if (!e.startsWith(pO)) return null;
          let [t, n] = e.split(pO);
          if (n === void 0) return null;
          let [r, i, a] = n.split(`/`);
          return !r || !i || !a
            ? null
            : {
                name: r,
                variant: i,
                source: this.name,
                isVariable: i.toLowerCase().includes(`variable`),
              };
        }
        addFontFamily(e) {
          (this.fontFamilies.push(e), this.byFamilyName.set(e.name, e));
        }
      }),
      (hO = {
        ultralight: 100,
        "ultralight-italic": 100,
        thin: 200,
        "thin-italic": 200,
        demi: 200,
        light: 300,
        "light-italic": 300,
        normal: 350,
        base: 400,
        regular: 400,
        classic: 400,
        "regular-slanted": 400,
        italic: 400,
        oblique: 400,
        dense: 400,
        brukt: 300,
        book: 400,
        "book-italic": 400,
        text: 400,
        "text-italic": 400,
        medium: 500,
        solid: 500,
        "medium-oblique": 500,
        "medium-italic": 500,
        mittel: 500,
        semibold: 600,
        "semibold-italic": 600,
        bold: 700,
        "bold-italic": 700,
        "bold-oblique": 700,
        fett: 700,
        ultrabold: 800,
        "ultrabold-italic": 800,
        extrabold: 800,
        "extrabold-italic": 800,
        black: 900,
        extralight: 100,
        "extralight-italic": 100,
        "black-italic": 900,
        "extra-italic": 900,
        "extra-italic-bold": 900,
        satt: 900,
        heavy: 900,
        "heavy-italic": 900,
        serif: 100,
        school: 200,
        expanded: 300,
        gothique: 500,
        "dense-light": 200,
        "dense-regular": 300,
        "dense-medium": 400,
        "dense-bold": 500,
        "solid-light": 600,
        "solid-regular": 700,
        "solid-medium": 800,
        "solid-bold": 900,
        53: 400,
        55: 600,
        "narrow-regular": 350,
        "narrow-black": 850,
        variable: 1e3,
        "variable-italic": 1e3,
      }),
      (gO = Of(`custom-font-source`)),
      (_O = `CUSTOM;`),
      (vO = `CUSTOMV2;`),
      (yO = class e {
        constructor() {
          (L(this, `name`, `custom`),
            L(this, `fontFamilies`, []),
            L(this, `byFamilyName`, new Map()),
            L(this, `assetsByKey`, new Map()),
            L(this, `debugByFamily`, new Map()),
            L(this, `debugFamilies`));
        }
        importFonts(t) {
          ((this.fontFamilies.length = 0), this.byFamilyName.clear(), this.assetsByKey.clear());
          let n = {},
            r = new Map();
          for (let i of t) {
            if (!this.isValidCustomFontAsset(i)) continue;
            let { family: t, variant: a, weight: o, style: s } = Ph(i.properties.font),
              c = i.properties.font.variationAxes,
              l = Array.isArray(c),
              u = i.properties.font.openTypeData,
              d = mh(i),
              f = Lh(i),
              p = Nh(i.properties),
              m = e.createLegacySelector(p),
              h = this.createFontFamily(t),
              g = e.createSelector(h.name, a),
              _ = {
                assetKey: i.key,
                family: h,
                selector: g,
                variant: a,
                weight: o,
                style: s,
                file: d,
                hasOpenTypeFeatures: _h(u),
                variationAxes: vh(c),
                owner: f,
                alternativeSelectors: {
                  [m]: {
                    variant: l ? `variable` : this.inferVariantName(p),
                    cssFamilyName: e.cssFontFamilyFromSelector(m),
                  },
                },
                cssFamilyName: e.cssFontFamilyFromSelector(g),
              },
              v = Mh(h.fonts, _);
            if (v?.projectDuplicate) _.owner === `team` && ((h.fonts[v.index] = _), (n[g] = _));
            else if (v) {
              gO.debug(`Duplicate font found for:`, _, `with existing font:`, v.existingFont);
              let e = v.existingFont,
                t = _.file?.endsWith(`.woff2`) ?? !1,
                r = e.file?.endsWith(`.woff2`) ?? !1,
                i = t && !r,
                a = t === r,
                o = _.owner === `team` || e.owner !== `team`;
              (i || (a && o)) && ((h.fonts[v.index] = _), (n[g] = _));
            } else (h.fonts.push(_), (n[g] = _));
            (this.assetsByKey.set(i.key, i),
              Rh(r, t, a).fonts.push({ font: _, asset: i, selected: !1 }));
          }
          for (let e of this.fontFamilies) e.fonts.length > 0 && Ih(e);
          return ((this.debugByFamily = r), (this.debugFamilies = void 0), Object.values(n));
        }
        getDebugFamilies() {
          if (this.debugFamilies) return this.debugFamilies;
          let e = new Set();
          for (let t of this.fontFamilies)
            for (let n of t.fonts) n.assetKey && n.owner && e.add(`${n.assetKey}:${n.owner}`);
          return ((this.debugFamilies = zh(this.debugByFamily, e)), this.debugFamilies);
        }
        static createSelector(e, t) {
          return `${vO}${e}${t ? ` ${t}` : ``}`;
        }
        static createLegacySelector(e) {
          return `${_O}${e}`;
        }
        static cssFontFamilyFromSelector(e) {
          return (
            V(kh(e), `Selector must be a custom font selector`),
            jh(e) ? e.slice(_O.length) : e.slice(vO.length)
          );
        }
        isValidCustomFontAsset(e) {
          return !e.mimeType.startsWith(`font/`) ||
            e.properties?.kind !== `font` ||
            !e.properties.font
            ? !1
            : `fontFamily` in e.properties.font;
        }
        getOpenTypeFeatures(e) {
          V(e.assetKey, `Font must have an asset key`);
          let t = this.assetsByKey.get(e.assetKey)?.properties?.font?.openTypeData;
          return _h(t)
            ? t?.map((e) => {
                if (yh(e)) return { tag: e.tag, coverage: e.coverage };
              })
            : [];
        }
        inferVariantName(e) {
          let t = [
              `thin`,
              `ultra light`,
              `extra light`,
              `light`,
              `normal`,
              `medium`,
              `semi bold`,
              `bold`,
              `extra bold`,
              `black`,
            ],
            n = [...t.map((e) => `${e} italic`), ...t],
            r = e.toLowerCase(),
            i = [...r.split(` `), ...r.split(`-`), ...r.split(`_`)],
            a = n.find((e) => i.includes(e) || i.includes(e.replace(/\s+/gu, ``)));
          return a ? a.replace(/^\w|\s\w/gu, (e) => e.toUpperCase()) : `Regular`;
        }
        createFontFamily(e) {
          let t = this.byFamilyName.get(e);
          if (t) return t;
          let n = { source: this.name, name: e, fonts: [] };
          return (this.addFontFamily(n), n);
        }
        addFontFamily(e) {
          (this.fontFamilies.push(e), this.byFamilyName.set(e.name, e));
        }
        getFontFamilyByName(e) {
          return this.byFamilyName.get(e) || null;
        }
      }),
      (bO = [`display`, `sans`, `serif`, `slab`, `handwritten`, `script`]),
      (xO = `FS;`),
      (SO = {
        thin: 100,
        hairline: 100,
        extralight: 200,
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
        ultra: 800,
        black: 900,
        heavy: 900,
      }),
      (CO = Object.keys(SO)),
      (wO = RegExp(`^(?:${[...CO, `italic`, `variable`].join(`|`)})`, `u`)),
      (TO = class e {
        constructor() {
          (L(this, `name`, `fontshare`),
            L(this, `fontFamilies`, []),
            L(this, `byFamilyName`, new Map()));
        }
        getFontFamilyByName(e) {
          return this.byFamilyName.get(e) ?? null;
        }
        static parseVariant(e) {
          let t = e.toLowerCase().split(` `),
            n = CO.find((e) => t.includes(e)),
            r = e.toLowerCase().includes(`italic`) ? `italic` : `normal`;
          return { weight: (n && SO[n]) || 400, style: r === `italic` ? r : `normal` };
        }
        parseSelector(e) {
          if (!e.startsWith(xO)) return null;
          let t = e.split(`-`);
          if (t.length !== 2) return null;
          let [n, r] = t;
          return !n || !r
            ? null
            : {
                name: n.replace(xO, ``),
                variant: r,
                source: this.name,
                isVariable: r.toLowerCase().includes(`variable`),
              };
        }
        static createSelector(e, t) {
          return `${xO}${e}-${t.toLowerCase()}`;
        }
        static createMetadataSelector(e) {
          return `${xO}${e}`;
        }
        addFontFamily(e) {
          (this.fontFamilies.push(e), this.byFamilyName.set(e.name, e));
        }
        async importFonts(t, n) {
          ((this.fontFamilies.length = 0), this.byFamilyName.clear());
          let r = await Bh(`fontshare`),
            i = [];
          for (let a of t) {
            let t = a.font_styles
                .filter((e) => {
                  let t = e.name.toLowerCase();
                  return !(!wO.exec(t) || t.split(` `).includes(`wide`));
                })
                .map((t) => ({
                  ...e.parseVariant(t.name),
                  selector: e.createSelector(a.name, t.name),
                  isVariable: t.is_variable,
                  fontshareVariantName: t.name,
                  file: t.file,
                })),
              o = e.createMetadataSelector(a.name),
              s = n?.[o],
              c = a.name,
              l = this.getFontFamilyByName(c);
            l || ((l = { name: c, fonts: [], source: this.name }), this.addFontFamily(l));
            let u = r[e.createMetadataSelector(a.name)];
            for (let e of t) {
              let {
                  variantBold: n,
                  variantBoldItalic: r,
                  variantItalic: o,
                  variantVariable: c,
                  variantVariableItalic: d,
                } = Th(e, t),
                f = {
                  family: l,
                  variant: e.fontshareVariantName.toLowerCase(),
                  selector: e.selector,
                  selectorBold: n?.selector,
                  selectorBoldItalic: r?.selector,
                  selectorItalic: o?.selector,
                  selectorVariable: c?.selector,
                  selectorVariableItalic: d?.selector,
                  weight: e.weight,
                  style: e.style,
                  file: e.file,
                  category: Wh(a.category),
                  hasOpenTypeFeatures: u,
                  variationAxes: e.isVariable ? s : void 0,
                  cssFamilyName: hh(l.name, e.isVariable),
                };
              (l.fonts.push(f), i.push(f));
            }
          }
          return i;
        }
        async getOpenTypeFeatures(t) {
          return (await Vh(`fontshare`))[e.createMetadataSelector(t.family.name)];
        }
      }),
      (EO = `Inter`),
      (DO = `FR;`),
      (OO = {
        Thin: 100,
        ExtraLight: 200,
        Light: 300,
        "": 400,
        Medium: 500,
        SemiBold: 600,
        Bold: 700,
        ExtraBold: 800,
        Black: 900,
      }),
      (kO = class e {
        constructor() {
          (L(this, `name`, `framer`),
            L(this, `fontFamilies`, []),
            L(this, `byFamilyName`, new Map()));
        }
        getFontFamilyByName(e) {
          return this.byFamilyName.get(e) ?? null;
        }
        addFontFamily(e) {
          let t = { name: e, fonts: [], source: this.name };
          return (this.fontFamilies.push(t), this.byFamilyName.set(t.name, t), t);
        }
        static getDraftFontPropertiesBySelector(e) {
          if (!e.startsWith(DO) && !e.startsWith(EO)) return null;
          let [t, n = ``] = e.split(`-`);
          if (!t) return null;
          let r = n.includes(`Italic`) ? `italic` : `normal`,
            i = n.replace(`Italic`, ``);
          return {
            cssFamilyName: t,
            style: r,
            weight: (i && OO[i]) || 400,
            source: `framer`,
            variant: void 0,
            category: `sans-serif`,
          };
        }
        static createMetadataSelector(e) {
          return `${DO}${e}`;
        }
        importFonts(t, n) {
          ((this.fontFamilies.length = 0), this.byFamilyName.clear());
          let r = [];
          return (
            t.forEach((t) => {
              let { uiFamilyName: i, ...a } = t,
                o = e.createMetadataSelector(t.uiFamilyName),
                s = n?.[o],
                c = this.getFontFamilyByName(i);
              c ||= this.addFontFamily(i);
              let l = t.selector === t.selectorVariable || t.selector === t.selectorVariableItalic,
                u = { ...a, family: c, variationAxes: l ? s : void 0 };
              (c.fonts.push(u), r.push(u));
            }),
            r
          );
        }
        async getOpenTypeFeatures(t) {
          return (await Vh(`framer`))[e.createMetadataSelector(t.family.name)];
        }
      }),
      (AO = `GF;`),
      (jO = class e {
        constructor() {
          (L(this, `name`, `google`),
            L(this, `fontFamilies`, []),
            L(this, `byFamilyName`, new Map()));
        }
        getFontFamilyByName(e) {
          return this.byFamilyName.get(e) ?? null;
        }
        static parseVariant(e) {
          if (e === `regular`) return { style: `normal`, weight: 400 };
          let t = /(\d*)(normal|italic)?/u.exec(e);
          return t
            ? { weight: parseInt(t[1] || `400`), style: t[2] === `italic` ? `italic` : `normal` }
            : {};
        }
        parseSelector(e) {
          if (!e.startsWith(AO)) return null;
          let t = e.includes(`-variable-`),
            n = t ? e.split(`-variable-`) : e.split(`-`);
          if (n.length !== 2) return null;
          let [r, i] = n;
          return !r || !i
            ? null
            : { name: r.replace(AO, ``), variant: i, source: this.name, isVariable: t };
        }
        static createSelector(e, t, n) {
          return `${AO}${e}-${n ? `variable-` : ``}${t}`;
        }
        static createMetadataSelector(e) {
          return `${AO}${e}`;
        }
        addFontFamily(e) {
          let t = { name: e, fonts: [], source: this.name };
          return (this.fontFamilies.push(t), this.byFamilyName.set(t.name, t), t);
        }
        async importFonts(t, n, r) {
          ((this.fontFamilies.length = 0), this.byFamilyName.clear());
          let i = await Bh(`google`),
            a = [],
            o = Kh(t, (e) => e.family),
            s = Kh(n, (e) => e.family);
          for (let t in o) {
            let n = o[t];
            if (!n) continue;
            let c = this.getFontFamilyByName(n.family);
            c ||= this.addFontFamily(n.family);
            let l = n.variants.map((r) => ({
                ...e.parseVariant(r),
                googleFontsVariantName: r,
                selector: e.createSelector(t, r, !1),
                isVariable: !1,
                file: n.files[r],
              })),
              u = s[t],
              d = u?.axes
                ? u.variants.map((n) => ({
                    ...e.parseVariant(n),
                    googleFontsVariantName: n,
                    selector: e.createSelector(t, n, !0),
                    isVariable: !0,
                    file: u.files[n],
                  }))
                : [],
              f = e.createMetadataSelector(n.family),
              p = r?.[f],
              m = [...l, ...d],
              h = m.filter(ch),
              g = i[e.createMetadataSelector(t)];
            for (let e of m) {
              let { weight: t, style: r, selector: i, googleFontsVariantName: o } = e,
                {
                  variantBold: s,
                  variantItalic: l,
                  variantBoldItalic: u,
                  variantVariable: d,
                  variantVariableItalic: f,
                } = (ch(e) ? Th(e, h) : void 0) ?? {},
                m = {
                  family: c,
                  variant: o,
                  selector: i,
                  selectorBold: s?.selector,
                  selectorBoldItalic: u?.selector,
                  selectorItalic: l?.selector,
                  selectorVariable: d?.selector,
                  selectorVariableItalic: f?.selector,
                  weight: t,
                  style: r,
                  category: Gh(n.category),
                  file: e.file?.replace(`http://`, `https://`),
                  variationAxes: e.isVariable ? p : void 0,
                  hasOpenTypeFeatures: g,
                  cssFamilyName: hh(c.name, e.isVariable),
                };
              (c.fonts.push(m), a.push(m));
            }
          }
          return a;
        }
        async getOpenTypeFeatures(t) {
          return (await Vh(`google`))[e.createMetadataSelector(t.family.name)];
        }
      }),
      (MO = nt(N_(), 1)),
      (NO = 5e3),
      (PO = 3),
      (FO = class extends Error {
        constructor(e) {
          (super(e), (this.name = `FontLoadingError`));
        }
      }),
      (IO = new Map()),
      (LO = new Map()),
      (RO = new Map()),
      (zO = (e, t) => Yh(e, t)),
      (BO = {
        "FR;Inter": [
          { tag: `opsz`, minValue: 14, maxValue: 32, defaultValue: 14, name: `Optical size` },
          { tag: `wght`, minValue: 100, maxValue: 900, defaultValue: 400, name: `Weight` },
        ],
      }),
      (VO = class {
        constructor() {
          (L(this, `enabled`, !1),
            L(this, `bySelector`, new uO()),
            L(this, `loadedSelectors`, new Set()),
            L(this, `getGoogleFontsListPromise`),
            L(this, `getFontshareFontsListPromise`),
            L(this, `getBuiltInFontsListPromise`),
            L(
              this,
              `customFontsImportPromise`,
              new Promise((e) => {
                this.resolveCustomFontsImportPromise = e;
              })
            ),
            L(this, `local`),
            L(this, `google`),
            L(this, `fontshare`),
            L(this, `builtIn`),
            L(this, `framer`),
            L(this, `custom`),
            L(this, `bySelectorValuesCache`),
            L(this, `testing`, { addFont: this.addFont.bind(this) }),
            (this.local = new cO()),
            (this.google = new jO()),
            (this.fontshare = new TO()),
            (this.framer = new kO()),
            (this.custom = new yO()),
            (this.builtIn = new mO()),
            this.importLocalFonts());
        }
        get hash() {
          return this.bySelector.hash;
        }
        addFont(e) {
          if ((this.bySelector.set(e.selector, e), e.alternativeSelectors))
            for (let t of Object.keys(e.alternativeSelectors)) this.bySelector.set(t, e);
        }
        getAvailableFonts() {
          if (
            !this.bySelectorValuesCache ||
            this.bySelectorValuesCache.hash !== this.bySelector.hash
          ) {
            let e = new Map();
            for (let t of this.bySelector.values()) e.set(t, !0);
            this.bySelectorValuesCache = {
              result: Array.from(e.keys()),
              hash: this.bySelector.hash,
            };
          }
          return this.bySelectorValuesCache.result;
        }
        importLocalFonts() {
          for (let e of this.local.importFonts()) (this.addFont(e), this.loadFont(e.selector));
        }
        async importGoogleFonts() {
          return (
            (this.getGoogleFontsListPromise ||= Promise.resolve().then(async () => {
              let { staticFonts: e, variableFonts: t } = await Zx.fetchGoogleFontsList(),
                n = await Qh(`google`);
              for (let r of await this.google.importFonts(e, t, n)) this.addFont(r);
              return { staticFonts: e, variableFonts: t };
            })),
            this.getGoogleFontsListPromise
          );
        }
        async importFontshareFonts() {
          if (!this.getFontshareFontsListPromise) {
            this.getFontshareFontsListPromise = Zx.fetchFontshareFontsList();
            let e = await this.getFontshareFontsListPromise,
              t = await Qh(`fontshare`);
            for (let n of await this.fontshare.importFonts(e, t)) this.addFont(n);
          }
          return this.getFontshareFontsListPromise;
        }
        async importAllWebFonts() {
          await Promise.all([
            this.importGoogleFonts(),
            this.importFontshareFonts(),
            this.importBuiltInFonts(),
          ]);
        }
        async importBuiltInFonts() {
          if (!this.getBuiltInFontsListPromise) {
            this.getBuiltInFontsListPromise = Zx.fetchBuiltInFontsList();
            let e = await this.getBuiltInFontsListPromise;
            for (let t of await this.builtIn.importFonts(e)) this.addFont(t);
          }
          return this.getBuiltInFontsListPromise;
        }
        importFramerFonts(e) {
          let t = Qh(`framer`);
          this.framer.importFonts(e, t).forEach((e) => {
            this.addFont(e);
          });
        }
        importCustomFonts(e) {
          let t = new Map();
          for (let e of this.loadedSelectors) {
            if (!kh(e)) continue;
            let n = this.getFontBySelector(e);
            n && t.set(e, n);
          }
          this.bySelector.forEach((e, t) => {
            kh(t) && this.bySelector.delete(t);
          });
          let n = this.custom.importFonts(e);
          for (let e of n) this.addFont(e);
          for (let [e, n] of t) {
            let t = this.getFontBySelector(e);
            (t && t.file === n.file) ||
              (this.loadedSelectors.delete(e),
              n.file &&
                Zh({ family: n.cssFamilyName, url: n.file, weight: n.weight, style: n.style }));
          }
          this.resolveCustomFontsImportPromise();
        }
        getCustomFontsImportPromise() {
          return this.customFontsImportPromise;
        }
        getCustomFontDebugFamilies() {
          return this.custom.getDebugFamilies();
        }
        getFontFamily(e) {
          return this[e.source].getFontFamilyByName(e.name);
        }
        getFontBySelector(e) {
          if (!e) return;
          let t;
          if (((t = this.bySelector.get(e)), t))
            return t.alternativeSelectors && e in t.alternativeSelectors
              ? { ...t, ...t.alternativeSelectors[e] }
              : t;
        }
        getDraftPropertiesBySelector(e) {
          let t = this.getFontBySelector(e);
          if (t)
            return {
              style: t.style,
              weight: t.weight,
              variant: t.variant,
              cssFamilyName: t.cssFamilyName,
              source: t.family.source,
              category: t.category,
            };
          let n = this.google.parseSelector(e);
          if (n) {
            let e = jO.parseVariant(n.variant);
            if (ch(e))
              return {
                style: e.style,
                weight: e.weight,
                variant: n.variant,
                cssFamilyName: gh(n, `google`),
                source: `google`,
                category: void 0,
              };
          }
          let r = this.fontshare.parseSelector(e);
          if (r) {
            let e = TO.parseVariant(r.variant);
            if (ch(e))
              return {
                style: e.style,
                weight: e.weight,
                variant: r.variant,
                cssFamilyName: gh(r, `fontshare`),
                source: `fontshare`,
                category: void 0,
              };
          }
          let i = this.builtIn.parseSelector(e);
          if (i) {
            let e = mO.parseVariant(i.variant);
            if (ch(e))
              return {
                style: e.style,
                weight: e.weight,
                variant: i.variant,
                cssFamilyName: gh(i, `builtIn`),
                source: `builtIn`,
                category: void 0,
              };
          }
          return kO.getDraftFontPropertiesBySelector(e) || null;
        }
        isSelectorLoaded(e) {
          return this.loadedSelectors.has(e);
        }
        async loadFont(e) {
          let t = this.getFontBySelector(e);
          if (!t) return 2;
          if (this.loadedSelectors.has(e)) return 0;
          let n = t.cssFamilyName,
            r = t.family.source,
            i = Oh(t);
          switch (r) {
            case `local`:
              return (this.loadedSelectors.add(e), 1);
            case `framer`:
              if ((er() || (await Xh(t.family.name, t.style, t.weight)), i)) {
                if (!t.file) return Promise.reject(`Unable to load font: ${e}`);
                await zO({ family: n, url: t.file, weight: t.weight, style: t.style }, document);
              }
              return (this.loadedSelectors.add(e), 1);
            case `google`:
            case `fontshare`:
            case `builtIn`:
            case `custom`: {
              if (!t.file) return Promise.reject(`Unable to load font: ${e}`);
              let r = t.file;
              await zO({ family: n, url: r, weight: t.weight, style: t.style }, document);
              let i = this.getFontBySelector(e);
              return !i || i.file !== r
                ? (Zh({ family: n, url: r, weight: t.weight, style: t.style }), 2)
                : (this.loadedSelectors.add(e), 1);
            }
            default:
              H(r);
          }
        }
        async loadFontsFromSelectors(e) {
          if (!this.enabled) return [];
          let t = [];
          (e.some((e) => e.startsWith(xO)) &&
            t.push(
              this.importFontshareFonts().catch((e) => {
                ea(`Failed to load Fontshare fonts:`, e);
              })
            ),
            e.some((e) => e.startsWith(AO)) &&
              t.push(
                this.importGoogleFonts().catch((e) => {
                  ea(`Failed to load Google fonts:`, e);
                })
              ),
            e.some((e) => e.startsWith(pO)) &&
              t.push(
                this.importBuiltInFonts().catch((e) => {
                  ea(`Failed to load built-in fonts:`, e);
                })
              ),
            e.some(kh) &&
              t.push(
                this.customFontsImportPromise.catch((e) => {
                  ea(`Failed to load custom fonts:`, e);
                })
              ),
            t.length > 0 && (await Promise.all(t)));
          let n = [];
          for (let t of e) n.push(this.loadFont(t));
          return Promise.allSettled(n);
        }
        async loadFonts(e) {
          return {
            newlyLoadedFontCount: (await this.loadFontsFromSelectors(e)).filter(
              (e) => e.status === `fulfilled` && e.value === 1
            ).length,
          };
        }
        async loadMissingFonts(e, t) {
          let n = e.filter((e) => !HO.loadedSelectors.has(e));
          n.length !== 0 &&
            (await HO.loadWebFontsFromSelectors(n),
            n.every((e) => HO.loadedSelectors.has(e)) && t && t());
        }
        async loadWebFontsFromSelectors(e) {
          return this.loadFontsFromSelectors(e);
        }
        get defaultFont() {
          let e = this.getFontBySelector(`Inter`);
          return (V(e, `Can’t find Inter font`), e);
        }
      }),
      (HO = new VO()),
      (UO = (e) => e.target.value),
      (WO = {
        "data-1p-ignore": !0,
        "data-lpignore": !0,
        "data-form-type": `other`,
        autocomplete: `off`,
      }),
      (GO = g(function (e, t) {
        let {
            autoFocus: n,
            className: r,
            inputName: i,
            max: a,
            min: o,
            placeholder: s,
            required: c,
            step: l,
            style: u,
            type: f,
            maxLength: p,
            value: m,
            defaultValue: h,
            autofillEnabled: g,
            onChange: _,
            onBlur: v,
            onInvalid: b,
            onFocus: x,
            onValid: S,
            onClear: C,
            ...w
          } = e,
          T = rg(m ?? h, f),
          [E, O, k] = ng(T ?? ``, !0, _),
          A = Oi(T),
          j = d(() => {
            (O(``), C && M(() => C()));
          }, [C, O]),
          ee = jo(S, b, k, v, x),
          te = d(
            (e) => {
              e.target === e.currentTarget && A.current?.focus();
            },
            [A]
          );
        if (f === `hidden`) return y(P.input, { type: `hidden`, name: i, defaultValue: h });
        let N = g === !1 ? WO : void 0,
          ne = !!E,
          re = !!C && ne,
          ie = ol(KO, ox, r, f === `text` && qO, f === `textarea` && JO);
        return D(P.div, {
          ref: t,
          onClick: te,
          style: u,
          className: ie,
          ...w,
          children: [
            f === `textarea`
              ? y(P.textarea, {
                  ref: A,
                  ...N,
                  ...ee,
                  required: c,
                  autoFocus: n,
                  name: i,
                  placeholder: s,
                  className: ax,
                  value: E,
                  maxLength: p,
                })
              : y(P.input, {
                  ref: A,
                  ...N,
                  ...ee,
                  type: f,
                  required: c,
                  autoFocus: n,
                  name: i,
                  placeholder: s,
                  className: ol(ax, !ne && sx),
                  value: E,
                  min: o,
                  max: a,
                  step: l,
                  maxLength: p,
                }),
            re &&
              y(`button`, {
                type: `button`,
                className: YO,
                onClick: j,
                "aria-label": `Clear`,
                children: y(ig, {}),
              }),
          ],
        });
      })),
      (KO = `framer-form-text-input`),
      (qO = `framer-form-text-input-type`),
      (JO = `framer-form-textarea-input-type`),
      (YO = `framer-form-text-input-clear`),
      (XO = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (ZO = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (QO = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`),
      ($O = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`),
      (ek = ex(
        GO,
        [
          ...ux,
          ...px,
          ...dx,
          Z(`.${ox}`, {
            boxShadow: Z.variable(`--framer-input-box-shadow`),
            borderTopLeftRadius: Z.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: Z.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: Z.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: Z.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: Z.variable(`--framer-input-corner-shape`),
            background: Z.variable(`--framer-input-background`),
            transition: Z.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          Z(`.${KO} .${ax}::placeholder`, {
            color: Z.variable(`--framer-input-placeholder-color`),
          }),
          Z(`.${KO}`, {
            display: `flex`,
            alignItems: `center`,
            padding: Z.variable(`--framer-input-padding`),
          }),
          Z(`.${KO} .${ax}`, { flex: 1, minWidth: 0, width: `auto`, padding: 0 }),
          Z(`.${KO}.${JO}`, { padding: 0 }),
          Z(`.${KO}.${JO} textarea.${ax}`, {
            width: `100%`,
            padding: Z.variable(`--framer-input-padding`),
          }),
          Z(`.${KO} .${ax}[type="date"], .${KO} .${ax}[type="time"]`, {
            "-webkit-appearance": `none`,
            appearance: `none`,
          }),
          Z(`.${KO} .${ax}::-webkit-date-and-time-value`, { textAlign: `start` }),
          Z(`.${KO} textarea`, {
            display: `flex`,
            resize: Z.variable(`--framer-textarea-resize`),
            overflowY: `auto`,
            minHeight: `inherit`,
            maxHeight: `inherit`,
            whiteSpace: `break-spaces`,
          }),
          Z(`.${KO} textarea::-webkit-resizer`, { background: `no-repeat ${yt(XO)}` }),
          Z(`.${KO}:dir(rtl) textarea::-webkit-resizer`, { background: `no-repeat ${yt(ZO)}` }),
          Z(`.${KO} textarea::-webkit-scrollbar`, { cursor: `pointer`, background: `transparent` }),
          Z(`.${KO} textarea::-webkit-scrollbar-thumb:window-inactive`, { opacity: 0 }),
          Z(`.${KO} textarea::-webkit-scrollbar-corner`, {
            background: `none`,
            backgroundColor: `transparent`,
            outline: `none`,
          }),
          Z(`.${KO} .${ax}::-webkit-datetime-edit`, {
            height: Z.variable(`--framer-input-font-line-height`),
          }),
          Z(`.${KO} .${ax}.${sx}::-webkit-datetime-edit`, {
            color: Z.variable(`--framer-input-placeholder-color`),
            "-webkit-text-fill-color": Z.variable(`--framer-input-placeholder-color`),
            overflow: `visible`,
          }),
          Z(`.${KO}.${qO}::before`, {
            content: Z.variable(`--framer-input-icon-content`, `none`),
            display: `block`,
            flexShrink: 0,
            width: `${vx}px`,
            height: `${vx}px`,
            marginRight: `${_x}px`,
            ...yx,
            backgroundPosition: `center`,
            maskPosition: `center`,
            maskImage: Z.variable(`--framer-input-icon-mask-image`),
            backgroundImage: Z.variable(`--framer-input-icon-image`),
          }),
          Z(`.${KO} .${ax}[type="date"]::before, .${KO} .${ax}[type="time"]::before`, {
            ...bx,
            paddingLeft: `${gx}px`,
            maskPosition: `${gx}px center`,
            backgroundPosition: `${gx}px center`,
          }),
          Z(`.${KO} .${ax}[type="date"]::before`, {
            maskImage: Z.variable(`--framer-input-icon-mask-image`, yt(QO)),
            backgroundImage: Z.variable(`--framer-input-icon-image`),
          }),
          Z(`.${KO} .${ax}[type="time"]::before`, {
            maskImage: Z.variable(`--framer-input-icon-mask-image`, yt($O)),
            backgroundImage: Z.variable(`--framer-input-icon-image`),
          }),
          Z(`.${KO} .${ax}::-webkit-calendar-picker-indicator`, {
            opacity: 0,
            position: `absolute`,
            right: 0,
            top: 0,
            bottom: 0,
            padding: Z.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            width: `${vx}px`,
            height: `100%`,
          }),
          Z(`.${KO}:focus-within, .${KO}.${cx}`, {
            boxShadow: Z.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
            background: Z.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
          }),
          Z(`.${KO}:focus-within::after, .${KO}.${cx}::after`, {
            borderColor: Z.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: Z.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: Z.variable(`--framer-input-focused-border-width`, fx),
          }),
          Z(`.${YO}`, {
            display: `flex`,
            order: 2,
            alignItems: `center`,
            justifyContent: `center`,
            flexShrink: 0,
            width: `${vx}px`,
            height: `${vx}px`,
            marginLeft: `${_x}px`,
            padding: 0,
            border: `none`,
            background: `transparent`,
            cursor: `pointer`,
            color: Z.variable(`--framer-input-placeholder-color`),
            transition: `color 0.15s ease`,
            outline: `none`,
          }),
          Z(`.${YO}:hover, .${YO}:focus-visible`, {
            color: Z.variable(`--framer-input-font-color`),
          }),
        ],
        `framer-lib-form-plain-text-input`
      )),
      (tk = `framer-form-boolean-input`),
      (nk = (e) => e.target.checked),
      (rk = r.forwardRef(function (e, t) {
        let {
            inputName: n,
            type: i = `checkbox`,
            defaultChecked: a,
            checked: o,
            onValid: s,
            onChange: c,
            onBlur: l,
            onFocus: u,
            onInvalid: d,
            ...f
          } = e,
          p = Cu(),
          m = ag(!p && o !== void 0),
          h = o ?? !1,
          [g, , _] = ng(h, m, c, nk),
          v = Oi(m ? h : a),
          b = jo(s, d, _, l, u),
          x = p ? { checked: a } : m ? { checked: g } : { defaultChecked: a },
          S = r.useCallback(
            (e) => {
              (rc(t, e), rc(v, e));
            },
            [t, v]
          );
        return y(P.input, {
          ...f,
          ...x,
          ...b,
          readOnly: p,
          ref: S,
          type: i,
          name: n,
          className: ol(tk, e.className),
        });
      })),
      (ik = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M 4 8 L 6.5 10.5 L 11.5 5.5" fill="transparent" stroke-width="2" stroke="rgb(255, 255, 255)" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),
      (ak = `var(--framer-input-border-radius-top-left) var(--framer-input-border-radius-top-right) var(--framer-input-border-radius-bottom-right) var(--framer-input-border-radius-bottom-left)`),
      (ok = ex(
        rk,
        [
          Z(`.${tk}`, {
            "-webkit-appearance": `none`,
            alignItems: `center`,
            appearance: `none`,
            backgroundColor: `#fff`,
            background: `--framer-input-background`,
            borderRadius: ak,
            cornerShape: Z.variable(`--framer-input-corner-shape`),
            boxShadow: `--framer-input-box-shadow`,
            display: `flex`,
            justifyContent: `center`,
            margin: 0,
            overflow: `hidden`,
            position: `relative`,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `box-shadow, background`,
          }),
          Z(`.${tk}::after`, {
            background: `transparent`,
            borderColor: Z.variable(`--framer-input-border-color`, `transparent`),
            borderRadius: ak,
            cornerShape: Z.variable(`--framer-input-corner-shape`),
            borderStyle: `--framer-input-border-style`,
            borderWidth: fx,
            boxSizing: `border-box`,
            content: ``,
            display: `block`,
            inset: 0,
            position: `absolute`,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `border-color, border-width, border-style`,
          }),
          Z(`.${tk}::before`, {
            ...bx,
            backgroundPosition: `center`,
            backgroundSize: `contain`,
            maskPosition: `center`,
            maskSize: `contain`,
            height: `100%`,
            opacity: 0,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `opacity`,
            width: `100%`,
          }),
          Z(`.${tk}[type="checkbox"]::before`, {
            backgroundImage: Z.variable(`--framer-input-icon-image`),
            maskImage: Z.variable(`--framer-input-icon-mask-image`, `url('${ik}')`),
          }),
          Z(`.${tk}[type="radio"]::before`, {
            backgroundImage: Z.variable(`--framer-input-icon-image`),
            maskImage: Z.variable(`--framer-input-icon-mask-image`),
          }),
          Z(`.${tk}:checked, .${tk}.${lx}`, {
            backgroundColor: Z.variable(
              `--framer-input-boolean-checked-background`,
              `--framer-input-background`
            ),
            boxShadow: Z.variable(
              `--framer-input-boolean-checked-box-shadow`,
              `--framer-input-box-shadow`
            ),
          }),
          Z(`.${tk}:checked::before, .${tk}.${lx}::before`, { opacity: 1 }),
          Z(`.${tk}:checked::after, .${tk}.${lx}::after`, {
            borderColor: Z.variable(
              `--framer-input-boolean-checked-border-color`,
              `--framer-input-border-color`,
              `transparent`
            ),
            borderStyle: Z.variable(
              `--framer-input-boolean-checked-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: Z.variable(`--framer-input-boolean-checked-border-width`, fx),
          }),
          Z(`.${tk}:focus, .${tk}.${cx}`, {
            backgroundColor: Z.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
            boxShadow: Z.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
          }),
          Z(`.${tk}:focus-visible`, { outline: `none` }),
          Z(`.${tk}:focus::after, .${tk}.${cx}::after`, {
            borderColor: Z.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`,
              `transparent`
            ),
            borderStyle: Z.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: Z.variable(`--framer-input-focused-border-width`, fx),
          }),
          Z(`.${tk}:focus:checked`, {
            backgroundColor: Z.variable(
              `--framer-input-focused-background`,
              `--framer-input-boolean-checked-background`,
              `--framer-input-background`
            ),
            boxShadow: Z.variable(
              `--framer-input-focused-box-shadow`,
              `--framer-input-boolean-checked-box-shadow`,
              `--framer-input-box-shadow`
            ),
          }),
          Z(`.${tk}:focus:checked::after`, {
            borderStyle: Z.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-boolean-checked-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: Z.variable(
              `--framer-input-focused-border-width`,
              `--framer-input-boolean-checked-border-width`,
              fx
            ),
          }),
        ],
        `framer-lib-form-boolean-input`
      )),
      (sk = r.forwardRef(function (e, t) {
        let {
            autoFocus: n,
            className: r,
            inputName: i,
            required: a,
            hidden: o,
            defaultValue: s,
            value: c,
            selectOptions: l,
            style: u,
            onValid: d,
            onChange: f,
            onBlur: p,
            onInvalid: m,
            onFocus: h,
            ...g
          } = e,
          _ = Cu(),
          v = !_ && c !== void 0,
          b = c ?? ``,
          [x, , S] = ng(b, v, f),
          C = Oi(v ? b : s),
          w = jo(d, m, S, p, h);
        return o
          ? y(P.input, { type: `hidden`, name: i, defaultValue: s })
          : y(P.div, {
              ref: t,
              style: u,
              className: ol(ox, ck, r),
              ...g,
              children: y(
                P.select,
                {
                  ref: C,
                  name: i,
                  autoFocus: n,
                  required: a,
                  className: ax,
                  defaultValue: s,
                  value: v ? x : void 0,
                  ...w,
                  children: l?.map((e, t) => {
                    switch (e.type) {
                      case `divider`:
                        return y(`hr`, {}, t);
                      case `option`:
                        return y(
                          `option`,
                          {
                            value: e.value ?? e.title,
                            disabled: e.disabled,
                            children: e.title ?? e.value,
                          },
                          t
                        );
                      default:
                        return H(e);
                    }
                  }),
                },
                _ ? og(s) : void 0
              ),
            });
      })),
      (ck = `framer-form-select-wrapper`),
      (lk = 16),
      (uk = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="${lk}" height="${lk}"><path d="M 3.5 6 L 8 10.5 L 12.5 6" fill="transparent" stroke-width="1.5" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),
      (dk = ex(
        sk,
        [
          ...ux,
          ...px,
          ...dx,
          Z(`.${ck}`, {
            padding: Z.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            paddingLeft: 0,
            background: Z.variable(`--framer-input-background`),
            borderTopLeftRadius: Z.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: Z.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: Z.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: Z.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: Z.variable(`--framer-input-corner-shape`),
            boxShadow: Z.variable(`--framer-input-box-shadow`),
            transition: Z.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          Z(`.${ck} select`, {
            appearance: `none`,
            "-webkit-appearance": `none`,
            padding: Z.variable(`--framer-input-padding`),
            background: `transparent`,
          }),
          Z(`.${ck}::before`, {
            ...bx,
            paddingLeft: `${gx}px`,
            backgroundPosition: `${gx}px center`,
            maskPosition: `${gx}px center`,
            backgroundImage: Z.variable(`--framer-input-icon-image`),
            maskImage: Z.variable(`--framer-input-icon-mask-image`, `url('${uk}')`),
          }),
          Z(`.${ck} select:required:invalid`, {
            color: Z.variable(`--framer-input-invalid-text-color`),
          }),
          Z(`.${ck}:focus-within, .${ck}.${cx}`, {
            background: Z.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
            boxShadow: Z.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
          }),
          Z(`.${ck}:focus-within::after, .${ck}.${cx}::after`, {
            borderColor: Z.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: Z.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: Z.variable(`--framer-input-focused-border-width`, fx),
          }),
          Z(`.${ck} select option`, { color: `#000` }),
          Z(`.${ck} select option:disabled`, { color: `rgba(0, 0, 0, 0.4)` }),
        ],
        `framer-lib-form-select`
      )),
      (fk = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (pk = { opacity: 0 }),
      (mk = { opacity: 1 }),
      (hk = _g(
        r.forwardRef(function (e, t) {
          let {
              background: n,
              children: i,
              alt: a,
              draggable: o,
              fitImageDimension: s,
              style: l,
              ...d
            } = e,
            f = { ...l },
            p = u(() => gs(n), [n]),
            [m, h] = c();
          r.useEffect(() => {
            if (!n?.src || !s || p) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                M(() => h({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = n.src));
          }, [n?.src, s, p]);
          let g = p ?? m;
          return (
            s && g && ((f[s] = `auto`), (f.aspectRatio = g.width / g.height)),
            n && delete f.background,
            D(_s(e.as), {
              ...d,
              style: f,
              ref: t,
              draggable: o,
              children: [n && y(ds, { image: n, alt: a, draggable: o }), i],
            })
          );
        })
      )),
      (_k = !Xn() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (vk =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (yk = `{{ text-placeholder }}`),
      (bk = `rich-text-wrapper`),
      (xk = Bo(
        g(function (e, n) {
          let {
              id: r,
              name: i,
              html: a,
              htmlFromDesign: s,
              text: c,
              textFromDesign: d,
              fonts: f = [],
              width: p,
              height: m,
              left: h,
              right: g,
              top: _,
              bottom: v,
              center: b,
              className: x,
              stylesPresetsClassName: S,
              visible: C = !0,
              opacity: w,
              rotation: T = 0,
              verticalAlignment: E = `top`,
              isEditable: D = !1,
              environment: O = J.current,
              withExternalLayout: k = !1,
              positionSticky: A,
              positionStickyTop: j,
              positionStickyRight: M,
              positionStickyBottom: ee,
              positionStickyLeft: te,
              __htmlStructure: N,
              __fromCanvasComponent: ne = !1,
              _forwardedOverrideId: re,
              _forwardedOverrides: ie,
              _usesDOMRect: ae,
              children: oe,
              ...se
            } = e,
            ce = vo(),
            le = Cs(e),
            ue = t(null),
            de = n ?? ue,
            { navigate: fe, getRoute: pe } = Ht(),
            me = Wt();
          (Bn(e.preload ?? []), ks(e, de));
          let he = l(sS),
            ge = Cu(),
            F = c,
            _e = re ?? r;
          if (_e && ie) {
            let e = ie[_e];
            typeof e == `string` && (F = e);
          }
          let ve = ``;
          if (F) {
            let e = yg(F);
            ve = N ? N.replace(yk, e) : `<p>${e}</p>`;
          } else if (a) ve = a;
          else if (d) {
            let e = yg(d);
            ve = N ? N.replace(yk, e) : `<p>${e}</p>`;
          } else s && (ve = s);
          let ye = Wu(),
            be = u(() => (ge || !pe || !me ? ve : bg(ve, pe, me, ye)), [ve, pe, me, ye]);
          if (
            (o(() => {
              let e = de.current;
              if (e === null) return;
              function t(e) {
                let t = Ru(e.target, de.current);
                rr(e) ||
                  !fe ||
                  !t ||
                  t.getAttribute(`target`) === `_blank` ||
                  (ku(fe, t, ye) && e.preventDefault());
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [fe, ye]),
            Cg(f, ne, de),
            !C)
          )
            return null;
          let xe = D && O() === J.canvas,
            Se = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: Sg(E),
              opacity: xe ? 0 : w,
              flexShrink: 0,
            },
            Ce = J.hasRestrictions(),
            we = ho(e, ce || 0, !1),
            Te = ae && (p === `auto` || m === `auto`),
            Ee =
              e.transformTemplate || !we || !Ce || ne || Te
                ? (e.transformTemplate ?? Ss(b))
                : void 0;
          if (!k) {
            if (we && Ce && !Te) {
              let e = cb.getNumber(T).toFixed(4);
              ((Se.transform = `translate(${we.x}px, ${we.y}px) rotate(${e}deg)`),
                (Se.width = we.width),
                (Se.minWidth = we.width),
                (Se.height = we.height));
            } else
              ((Se.left = h),
                (Se.right = g),
                (Se.top = _),
                (Se.bottom = v),
                (Se.width = p),
                (Se.height = m),
                (Se.rotate = T));
            A
              ? (!ge || he) &&
                ((Se.position = `sticky`),
                (Se.willChange = `transform`),
                (Se.top = j),
                (Se.right = M),
                (Se.bottom = ee),
                (Se.left = te))
              : ge && (e.positionFixed || e.positionAbsolute) && (Se.position = `absolute`);
          }
          return (
            il(e, Se),
            tl(e, Se),
            Object.assign(Se, e.style),
            y(P.div, {
              id: r,
              ref: de,
              ...se,
              style: Se,
              layoutId: le,
              "data-framer-name": i,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": b,
              className: ol(x, S, bk),
              transformTemplate: Ee,
              dangerouslySetInnerHTML: { __html: be },
            })
          );
        })
      )),
      (Sk = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (Ck = RegExp(
        `\\p{Regional_Indicator}{2}|\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?(?:\\u{200d}\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?)*|.`,
        `gu`
      )),
      (wk = g(function (e, t) {
        return y(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Tk = P.create(wk)),
      (Ek = g(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return y(Tk, {
          ...r,
          ref: i,
          viewBox: t,
          children: y(P.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (Dk = []),
      (Ok = `RichTextContainer`),
      (kk = g(function (e, n) {
        let {
            __fromCanvasComponent: r = !1,
            _forwardedOverrideId: i,
            _forwardedOverrides: a,
            _usesDOMRect: o,
            anchorLinkOffsetY: s,
            as: c,
            bottom: d,
            center: f,
            children: p,
            environment: m = J.current,
            fonts: h = Dk,
            height: g,
            isEditable: _ = !1,
            left: v,
            name: b,
            opacity: x,
            positionSticky: S,
            positionStickyBottom: C,
            positionStickyLeft: w,
            positionStickyRight: T,
            positionStickyTop: E,
            right: D,
            rotation: O = 0,
            style: k,
            _initialStyle: A,
            stylesPresetsClassNames: j,
            text: M,
            top: ee,
            verticalAlignment: te = `top`,
            visible: N = !0,
            width: ne,
            withExternalLayout: re = !1,
            viewBox: ie,
            viewBoxScale: P = 1,
            effect: ae,
            ...oe
          } = e,
          se = vo(),
          ce = m(),
          le = ce === J.canvas,
          ue = le || ce === J.export,
          de = l(sS),
          fe = Cs(e),
          pe = t(null),
          me = n ?? pe;
        (ks(e, me), Cg(h, r, me));
        let he = Mg(ae, me),
          ge = u(() => {
            if (p) return Bg(p, j, M, s, void 0, he.getTokenizer());
          }, [p, j, M, s, he]);
        if (!N) return null;
        let F = { opacity: _ && le ? 0 : x },
          _e = Sg(te);
        _e !== wx.justifyContent && (F.justifyContent = _e);
        let ve = {},
          ye = J.hasRestrictions(),
          be = ho(e, se || 0, !1),
          xe = o && (ne === `auto` || g === `auto`),
          Se =
            e.transformTemplate || !be || !ye || r || xe ? (e.transformTemplate ?? Ss(f)) : void 0;
        (re ||
          (be && ye && !xe
            ? ((ve.x = be.x + (z(k?.x) ? k.x : 0)),
              (ve.y = be.y + (z(k?.y) ? k.y : 0)),
              (ve.left = 0),
              (ve.top = 0),
              (F.rotate = cb.getNumber(O)),
              (F.width = be.width),
              (F.minWidth = be.width),
              (F.height = be.height))
            : ((F.left = v),
              (F.right = D),
              (F.top = ee),
              (F.bottom = d),
              (F.width = ne),
              (F.height = g),
              (F.rotate = O)),
          S
            ? (!ue || de) &&
              ((F.position = `sticky`),
              (F.willChange = `transform`),
              (F.top = E),
              (F.right = T),
              (F.bottom = C),
              (F.left = w))
            : le && (e.positionFixed || e.positionAbsolute) && (F.position = `absolute`)),
          il(e, F),
          tl(e, F),
          Object.assign(F, A, k, ve),
          fe && (oe.layout = `preserve-aspect`));
        let Ce = _s(e.as),
          we = oe[`data-framer-name`] ?? b,
          Te = le ? Lg(Wx(oe)) : oe;
        return R(e.viewBox)
          ? e.as === void 0
            ? y(Ek, {
                ...Te,
                ref: me,
                style: F,
                layoutId: fe,
                viewBox: ie,
                viewBoxScale: P,
                transformTemplate: Se,
                "data-framer-name": we,
                "data-framer-component-type": Ok,
                children: ge,
              })
            : y(Ce, {
                ...Te,
                ref: me,
                style: F,
                layoutId: fe,
                transformTemplate: Se,
                "data-framer-name": we,
                "data-framer-component-type": Ok,
                children: y(Ek, {
                  viewBox: ie,
                  viewBoxScale: P,
                  style: { width: `100%`, height: `100%` },
                  children: ge,
                }),
              })
          : y(Ce, {
              ...Te,
              ref: me,
              style: F,
              layoutId: fe,
              transformTemplate: Se,
              "data-framer-name": we,
              "data-framer-component-type": Ok,
              children: ge,
            });
      })),
      (Ak = Bo(
        g(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (R(a)) {
            !r.stylesPresetsClassName &&
              B(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [R(t) ? `html` : `htmlFromDesign`]: a };
            return y(xk, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && R(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return y(kk, { ...r, ref: i, children: x(a) ? a : void 0 });
        })
      )),
      (jk = `framer/asset-reference,`),
      (Mk = ({
        id: e,
        path: t,
        transform: n,
        repeat: r,
        width: i,
        height: a,
        offsetX: o,
        offsetY: s,
      }) => {
        let c = $g(t);
        return y(`pattern`, {
          id: e,
          width: r ? i : `100%`,
          height: r ? a : `100%`,
          patternContentUnits: r ? void 0 : `objectBoundingBox`,
          patternUnits: r ? `userSpaceOnUse` : void 0,
          x: r ? o : void 0,
          y: r ? s : void 0,
          children: y(
            `image`,
            {
              width: r ? i : 1,
              height: r ? a : 1,
              href: c,
              preserveAspectRatio: `none`,
              transform: r ? void 0 : n,
              x: r ? 0 : void 0,
              y: r ? 0 : void 0,
            },
            c
          ),
        });
      }),
      (Nk = Zn()),
      (Pk = class {
        constructor(e, t, n, r, i = 0) {
          (L(this, `id`, e),
            L(this, `svg`, t),
            L(this, `innerHTML`, n),
            L(this, `viewBox`, r),
            L(this, `count`, i));
        }
      }),
      (Fk = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (Ik = class {
        constructor() {
          (L(this, `entries`, new Map()), L(this, `vectorSetItems`, new Map()));
        }
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(hS(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = t_(e);
            (s &&
              (t && n_(s, n),
              (s.id = n),
              (o = s_(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (!(!e || e === ``)) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, !(t.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          Nk && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = Fk),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          Nk && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new Pk(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !Nk) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  !(t.count > 0) &&
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        Nk && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${Fk}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (Lk = new Ik()),
      (Rk = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 96 / 6,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (zk = g(function (e, t) {
        let n = vo(),
          i = Cs(e),
          a = r.useRef(null),
          o = t ?? a,
          s = rO();
        return (
          ks(e, a),
          y(Vk, { ...e, innerRef: o, parentSize: n, layoutId: i, providedWindow: s })
        );
      })),
      (Bk = 5e4),
      (Vk = (() => {
        var e;
        return (
          (e = class extends mS {
            constructor() {
              (super(...arguments),
                L(this, `container`, r.createRef()),
                L(this, `svgElement`, null),
                L(this, `setSVGElement`, (e) => {
                  ((this.svgElement = e), this.setLayerElement(e));
                }),
                L(this, `previouslyRenderedSVG`, ``),
                L(this, `unmountedSVG`, ``));
            }
            static frame(e) {
              return ho(e, e.parentSize || 0);
            }
            get frame() {
              return ho(this.props, this.props.parentSize || 0);
            }
            componentDidMount() {
              if (this.unmountedSVG) {
                let { svgContentId: e } = this.props,
                  t = e ? `svg${e}` : null;
                (Lk.subscribe(this.unmountedSVG, !e, t),
                  (this.previouslyRenderedSVG = this.unmountedSVG));
              }
              this.props.svgContentId || d_(this.container, this.props);
            }
            componentWillUnmount() {
              (Lk.unsubscribe(this.previouslyRenderedSVG),
                (this.unmountedSVG = this.previouslyRenderedSVG),
                (this.previouslyRenderedSVG = ``));
            }
            componentDidUpdate(e) {
              if ((super.componentDidUpdate(e), this.props.svgContentId)) return;
              let { fill: t } = this.props;
              (iS.isImageObject(t) &&
                iS.isImageObject(e.fill) &&
                t.src !== e.fill.src &&
                Ps(this.svgElement, `fill`, null, !1),
                d_(this.container, this.props));
            }
            collectLayout(e, t) {
              if (this.props.withExternalLayout) {
                ((t.width = `100%`), (t.height = `100%`), (t.aspectRatio = `inherit`));
                return;
              }
              let n = this.frame,
                {
                  rotation: r,
                  intrinsicWidth: i,
                  intrinsicHeight: a,
                  width: o,
                  height: s,
                } = this.props,
                c = cb.getNumber(r);
              if (
                ((e.opacity = U(this.props.opacity) ? this.props.opacity : 1),
                J.hasRestrictions() && n)
              ) {
                (Object.assign(e, {
                  transform: `translate(${n.x}px, ${n.y}px) rotate(${c.toFixed(4)}deg)`,
                  width: `${n.width}px`,
                  height: `${n.height}px`,
                }),
                  fo(this.props) && (e.position = `absolute`));
                let r = n.width / (i || 1),
                  o = n.height / (a || 1);
                t.transformOrigin = `top left`;
                let { zoom: s, target: l } = jb;
                if (l === J.export) {
                  let e = s > 1 ? s : 1;
                  ((t.transform = `scale(${r * e}, ${o * e})`), (t.zoom = 1 / e));
                } else t.transform = `scale(${r}, ${o})`;
                i && a && ((t.width = i), (t.height = a));
                return;
              }
              let { left: l, right: u, top: d, bottom: f } = this.props;
              (Object.assign(e, {
                left: l,
                right: u,
                top: d,
                bottom: f,
                width: o,
                height: s,
                rotate: c,
              }),
                Object.assign(t, { left: 0, top: 0, bottom: 0, right: 0, position: `absolute` }));
            }
            render() {
              let {
                id: e,
                visible: t,
                style: n,
                fill: r,
                svg: i,
                intrinsicHeight: a,
                intrinsicWidth: o,
                title: s,
                description: c,
                layoutId: l,
                className: u,
                variants: d,
                withExternalLayout: f,
                innerRef: p,
                svgContentId: m,
                height: h,
                opacity: g,
                width: _,
                requiresOverflowVisible: v,
                ...b
              } = this.props;
              if (!f && (!t || !e)) return null;
              let x = e ?? l ?? `svg`,
                S = this.frame,
                C = S || { width: o || 100, height: a || 100 },
                w = { ...n, imageRendering: `pixelated`, flexShrink: 0 },
                T = {};
              (this.collectLayout(w, T),
                $c(this.props, w),
                il(this.props, w),
                mS.applyWillChange(this.props, w, !1));
              let E = null;
              if (typeof r == `string` || q.isColorObject(r)) {
                let e = q.isColorObject(r) ? r.initialValue || q.toRgbString(r) : r;
                ((w.fill = e), (w.color = e));
              } else if (SS.isLinearGradient(r)) {
                let t = r,
                  n = `${encodeURI(e || ``)}g${SS.hash(t)}`;
                w.fill = `url(#${n})`;
                let { stops: i, x1: a, x2: o, y1: s, y2: c } = Gg(t, x);
                E = y(`svg`, {
                  ref: this.setSVGElement,
                  width: `100%`,
                  height: `100%`,
                  style: { position: `absolute` },
                  role: `presentation`,
                  children: y(`linearGradient`, {
                    id: n,
                    x1: a,
                    x2: o,
                    y1: s,
                    y2: c,
                    children: i.map((e, t) =>
                      y(`stop`, { offset: e.position, stopColor: e.color, stopOpacity: e.alpha }, t)
                    ),
                  }),
                });
              } else if (wS.isRadialGradient(r)) {
                let t = r,
                  n = `${encodeURI(e || ``)}g${wS.hash(t)}`;
                w.fill = `url(#${n})`;
                let i = Kg(t, x);
                E = y(`svg`, {
                  ref: this.setSVGElement,
                  width: `100%`,
                  height: `100%`,
                  style: { position: `absolute` },
                  role: `presentation`,
                  children: y(`radialGradient`, {
                    id: n,
                    cy: t.centerAnchorY,
                    cx: t.centerAnchorX,
                    r: t.widthFactor,
                    children: i.stops.map((e, t) =>
                      y(`stop`, { offset: e.position, stopColor: e.color, stopOpacity: e.alpha }, t)
                    ),
                  }),
                });
              } else if (iS.isImageObject(r)) {
                let e = Zg(r, C, x);
                e &&
                  ((w.fill = `url(#${e.id})`),
                  (E = y(`svg`, {
                    ref: this.setSVGElement,
                    width: `100%`,
                    height: `100%`,
                    style: { position: `absolute` },
                    role: `presentation`,
                    children: y(`defs`, { children: y(Mk, { ...e }) }),
                  })));
              }
              let O = { "data-framer-component-type": `SVG` },
                k = !S;
              k && Object.assign(O, ys(this.props.center));
              let j =
                  !v &&
                  !E &&
                  !w.fill &&
                  !w.background &&
                  !w.backgroundImage &&
                  i.length < Bk &&
                  !c_(i) &&
                  !l_(i),
                M = null;
              if (j)
                ((w.backgroundSize = `100% 100%`),
                  (w.backgroundImage = yt(i)),
                  Lk.unsubscribe(this.previouslyRenderedSVG),
                  (this.previouslyRenderedSVG = ``));
              else {
                let e = m ? `svg${m}` : null,
                  t = Lk.subscribe(i, !m, e, v);
                (Lk.unsubscribe(this.previouslyRenderedSVG),
                  (this.previouslyRenderedSVG = i),
                  u_(w) && (w.overflow = `hidden`),
                  (M = D(A, {
                    children: [
                      E,
                      y(
                        `div`,
                        {
                          className: `svgContainer`,
                          style: T,
                          ref: this.container,
                          dangerouslySetInnerHTML: { __html: t },
                        },
                        iS.isImageObject(r) ? r.src : ``
                      ),
                    ],
                  })));
              }
              let ee = _s(this.props.as),
                { href: te, target: N, rel: ne, onClick: re, onTap: ie } = this.props,
                P = s || c;
              return y(ee, {
                ...O,
                ...b,
                layoutId: l,
                transformTemplate: k ? Ss(this.props.center) : void 0,
                id: e,
                ref: p,
                style: w,
                className: u,
                variants: d,
                tabIndex: this.props.tabIndex,
                role: P ? `img` : void 0,
                "aria-label": s,
                "aria-description": c,
                "aria-hidden": P ? void 0 : `true`,
                onTap: ie,
                onClick: re,
                href: te,
                target: N,
                rel: ne,
                children: M,
              });
            }
          }),
          L(e, `supportsConstraints`, !0),
          L(e, `defaultSVGProps`, {
            left: void 0,
            right: void 0,
            top: void 0,
            bottom: void 0,
            style: void 0,
            _constraints: { enabled: !0, aspectRatio: null },
            parentSize: 0,
            rotation: 0,
            visible: !0,
            svg: ``,
            shadows: [],
          }),
          L(e, `defaultProps`, { ...mS.defaultProps, ...e.defaultSVGProps }),
          e
        );
      })()),
      (Hk = Bo(zk)),
      (Uk = 1e3),
      (Wk = `explicitInter`),
      (Qe.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = it(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  });
//! Credit to Astro | MIT License
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*! Bundled license information:

react-is/cjs/react-is.production.min.js:
(** @license React v16.13.1
* react-is.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*)
*/
export {
  Qi as $,
  qo as A,
  QD as At,
  $b as B,
  J as C,
  vm as Ct,
  gw as D,
  ew as Dt,
  Hk as E,
  Rm as Et,
  D_ as F,
  Cv as G,
  __ as H,
  kC as I,
  Gk as J,
  Hi as K,
  EC as L,
  nx as M,
  Rn as Mt,
  ol as N,
  f_ as O,
  yl as Ot,
  HO as P,
  Dw as Q,
  OC as R,
  TD as S,
  e_ as St,
  Ak as T,
  ex as Tt,
  m_ as U,
  g_ as V,
  rm as W,
  K_ as X,
  Dt as Y,
  Ni as Z,
  nb as _,
  $i as _t,
  hw as a,
  sm as at,
  Rw as b,
  Xt as bt,
  ok as c,
  Zt as ct,
  dk as d,
  dm as dt,
  OD as et,
  gC as f,
  Cu as ft,
  Jw as g,
  ui as gt,
  tv as h,
  di as ht,
  rw as i,
  ki as it,
  Hx as j,
  tO as jt,
  h_ as k,
  T_ as kt,
  pT as l,
  Wt as lt,
  hk as m,
  Cm as mt,
  zu as n,
  qv as nt,
  qb as o,
  bi as ot,
  Iw as p,
  Xo as pt,
  wt as q,
  ql as r,
  Lk as rt,
  Xa as s,
  Jl as st,
  Lu as t,
  hm as tt,
  ek as u,
  bu as ut,
  vr as v,
  bm as vt,
  QT as w,
  Lm as wt,
  xC as x,
  Ht as xt,
  Df as y,
  tm as yt,
  DC as z,
};
//# sourceMappingURL=framer.BNS-BwaK.mjs.map
