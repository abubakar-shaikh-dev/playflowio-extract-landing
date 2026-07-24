import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  D as n,
  E as r,
  F as i,
  I as a,
  L as o,
  M as s,
  N as c,
  P as l,
  V as u,
  _ as d,
  b as f,
  c as p,
  j as m,
  l as h,
  o as g,
  s as _,
  v,
  w as y,
  x as b,
  z as x,
} from "./react.C9ZRtJmI.mjs";
import {
  C as S,
  H as C,
  K as ee,
  R as te,
  Z as w,
  a as T,
  g as E,
  r as ne,
  t as D,
} from "./motion.CahoPNCh.mjs";
import {
  A as O,
  At as re,
  C as k,
  Ct as ie,
  D as A,
  Dt as j,
  E as M,
  F as N,
  H as P,
  J as F,
  N as I,
  O as L,
  Ot as ae,
  P as oe,
  St as se,
  T as R,
  Tt as z,
  U as B,
  V,
  _t as ce,
  a as H,
  at as le,
  b as ue,
  bt as U,
  dt as de,
  et as fe,
  f as pe,
  ft as me,
  gt as W,
  i as G,
  jt as he,
  k as K,
  m as q,
  n as ge,
  o as J,
  pt as _e,
  st as ve,
  ut as ye,
  w as be,
  wt as xe,
  x as Y,
  xt as Se,
  yt as Ce,
} from "./framer.BNS-BwaK.mjs";
import {
  a as we,
  c as Te,
  d as Ee,
  f as De,
  i as Oe,
  l as ke,
  n as Ae,
  o as je,
  r as Me,
  s as Ne,
  t as Pe,
  u as Fe,
} from "./ujTJFhzuR.BhCzKjvX.mjs";
import {
  a as Ie,
  c as Le,
  i as Re,
  n as ze,
  o as Be,
  r as Ve,
  s as He,
  t as Ue,
} from "./rJOQ0M57v.DyavTRVU.mjs";
import { n as We, t as Ge } from "./DaOhErtKh.BApJfwgd.mjs";
import {
  c as X,
  d as Ke,
  i as qe,
  l as Je,
  o as Ye,
  s as Xe,
  t as Ze,
  u as Qe,
} from "./shared-lib.DyvHcO0e.mjs";
import {
  a as $e,
  c as et,
  i as tt,
  n as nt,
  o as rt,
  r as it,
  s as at,
  t as ot,
} from "./sw2wCU1Cv.DGdTy34C.mjs";
import { a as st, i as ct, n as lt, o as ut, r as dt, t as ft } from "./G3OUfwXwT.0W3NUriK.mjs";
import { i as pt, n as mt, r as ht, t as gt } from "./DEBNUzKsl.C_R94BsJ.mjs";
import { a as _t, n as vt, o as yt, t as bt } from "./pyI5Y61eA.CeOy-5Nd.mjs";
import { i as xt, n as St, r as Ct, t as wt } from "./dWY3RF9U8.C9a21AF9.mjs";
import { i as Tt, n as Et, r as Dt, t as Ot } from "./rPFGBCgWm.DDPTMiyb.mjs";
import kt, { t as At } from "./ow0nJaNFaMG-fXbVj24Dxo8yDF3Ays9ira87KblmAC4.Cx8-ujDi.mjs";
var jt,
  Mt = e(() => {
    jt = (e) => e;
  }),
  Nt = e(() => {
    Mt();
  }),
  Pt = e(() => {
    Nt();
  });
function Ft(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == `function`) {
    var i = 0;
    for (r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
        (n[r[i]] = e[r[i]]);
  }
  return n;
}
var It = e(() => {}),
  Lt,
  Rt = e(() => {
    ((Lt = {}),
      Object.defineProperty(Lt, "__esModule", { value: !0 }),
      (Lt.warning = function () {}),
      (Lt.invariant = function () {}),
      Lt.__esModule,
      Lt.warning,
      Lt.invariant);
  }),
  zt = e(() => {
    Mt();
  });
function Bt(e, t) {
  return (
    typeof e == `string`
      ? t
        ? (t[e] ?? (t[e] = document.querySelectorAll(e)), (e = t[e]))
        : (e = document.querySelectorAll(e))
      : e instanceof Element && (e = [e]),
    Array.from(e || [])
  );
}
function Vt(e, t, { root: n, margin: r, amount: i = `any` } = {}) {
  if (typeof IntersectionObserver > `u`) return () => {};
  let a = Bt(e),
    o = new WeakMap(),
    s = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          let n = o.get(e.target);
          if (e.isIntersecting !== !!n)
            if (e.isIntersecting) {
              let n = t(e);
              typeof n == `function` ? o.set(e.target, n) : s.unobserve(e.target);
            } else n && (n(e), o.delete(e.target));
        });
      },
      { root: n, rootMargin: r, threshold: typeof i == `number` ? i : un[i] }
    );
  return (a.forEach((e) => s.observe(e)), () => s.disconnect());
}
function Ht(e, t) {
  if (t) {
    let { inlineSize: e, blockSize: n } = t[0];
    return { width: e, height: n };
  }
  return e instanceof SVGElement && `getBBox` in e
    ? e.getBBox()
    : { width: e.offsetWidth, height: e.offsetHeight };
}
function Ut({ target: e, contentRect: t, borderBoxSize: n }) {
  var r;
  (r = dn.get(e)) == null ||
    r.forEach((r) => {
      r({
        target: e,
        contentSize: t,
        get size() {
          return Ht(e, n);
        },
      });
    });
}
function Wt(e) {
  e.forEach(Ut);
}
function Gt() {
  typeof ResizeObserver < `u` && (fn = new ResizeObserver(Wt));
}
function Kt(e, t) {
  fn || Gt();
  let n = Bt(e);
  return (
    n.forEach((e) => {
      let n = dn.get(e);
      (n || ((n = new Set()), dn.set(e, n)), n.add(t), fn?.observe(e));
    }),
    () => {
      n.forEach((e) => {
        let n = dn.get(e);
        (n?.delete(t), (n != null && n.size) || fn == null || fn.unobserve(e));
      });
    }
  );
}
function qt() {
  ((mn = () => {
    let e = { width: u.innerWidth, height: u.innerHeight },
      t = { target: u, size: e, contentSize: e };
    pn.forEach((e) => e(t));
  }),
    u.addEventListener(`resize`, mn));
}
function Jt(e) {
  return (
    pn.add(e),
    mn || qt(),
    () => {
      (pn.delete(e), !pn.size && mn && (mn = void 0));
    }
  );
}
function Yt(e, t) {
  return typeof e == `function` ? Jt(e) : Kt(e, t);
}
function Xt(e, t, n) {
  e.dispatchEvent(new CustomEvent(t, { detail: { originalEvent: n } }));
}
function Zt(e, t, n) {
  e.dispatchEvent(new CustomEvent(t, { detail: { originalEntry: n } }));
}
var Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn = e(() => {
    (x(),
      Mt(),
      Pt(),
      It(),
      Rt(),
      zt(),
      (Qt = [``, `X`, `Y`, `Z`]),
      ($t = [`translate`, `scale`, `rotate`, `skew`]),
      (en = { syntax: `<angle>`, initialValue: `0deg`, toDefaultUnit: (e) => e + `deg` }),
      (tn = {
        translate: {
          syntax: `<length-percentage>`,
          initialValue: `0px`,
          toDefaultUnit: (e) => e + `px`,
        },
        rotate: en,
        scale: { syntax: `<number>`, initialValue: 1, toDefaultUnit: jt },
        skew: en,
      }),
      (nn = new Map()),
      (rn = (e) => `--motion-${e}`),
      (an = [`x`, `y`, `z`]),
      $t.forEach((e) => {
        Qt.forEach((t) => {
          (an.push(e + t), nn.set(rn(e + t), tn[e]));
        });
      }),
      new Set(an),
      (on = (e) => document.createElement(`div`).animate(e, { duration: 0.001 })),
      (sn = {
        cssRegisterProperty: () =>
          typeof CSS < `u` && Object.hasOwnProperty.call(CSS, `registerProperty`),
        waapi: () => Object.hasOwnProperty.call(Element.prototype, `animate`),
        partialKeyframes: () => {
          try {
            on({ opacity: [1] });
          } catch {
            return !1;
          }
          return !0;
        },
        finished: () => !!on({ opacity: [0, 1] }).finished,
      }),
      (cn = {}),
      (ln = {}));
    for (let e in sn) ln[e] = () => (cn[e] === void 0 && (cn[e] = sn[e]()), cn[e]);
    ((un = { any: 0, all: 1 }),
      (dn = new WeakMap()),
      (pn = new Set()),
      (hn = {
        isActive: (e) => !!e.inView,
        subscribe: (e, { enable: t, disable: n }, { inViewOptions: r = {} }) => {
          let { once: i } = r;
          return Vt(
            e,
            (r) => {
              if ((t(), Zt(e, `viewenter`, r), !i))
                return (t) => {
                  (n(), Zt(e, `viewleave`, t));
                };
            },
            Ft(r, [`once`])
          );
        },
      }),
      (gn = (e, t, n) => (r) => {
        (!r.pointerType || r.pointerType === `mouse`) && (n(), Xt(e, t, r));
      }),
      (_n = {
        inView: hn,
        hover: {
          isActive: (e) => !!e.hover,
          subscribe: (e, { enable: t, disable: n }) => {
            let r = gn(e, `hoverstart`, t),
              i = gn(e, `hoverend`, n);
            return (
              e.addEventListener(`pointerenter`, r),
              e.addEventListener(`pointerleave`, i),
              () => {
                (e.removeEventListener(`pointerenter`, r),
                  e.removeEventListener(`pointerleave`, i));
              }
            );
          },
        },
        press: {
          isActive: (e) => !!e.press,
          subscribe: (e, { enable: t, disable: n }) => {
            let r = (t) => {
                (n(), Xt(e, `pressend`, t), u.removeEventListener(`pointerup`, r));
              },
              i = (n) => {
                (t(), Xt(e, `pressstart`, n), u.addEventListener(`pointerup`, r));
              };
            return (
              e.addEventListener(`pointerdown`, i),
              () => {
                (e.removeEventListener(`pointerdown`, i), u.removeEventListener(`pointerup`, r));
              }
            );
          },
        },
      }),
      [...Object.keys(_n)]);
  });
function yn(e) {
  let {
      slots: r = [],
      gap: a,
      padding: s,
      paddingPerSide: u,
      paddingTop: d,
      paddingRight: f,
      paddingBottom: g,
      paddingLeft: _,
      speed: b,
      hoverFactor: x,
      direction: T,
      alignment: D,
      sizingOptions: O,
      fadeOptions: re,
      style: ie,
    } = e,
    { fadeContent: A, overflow: j, fadeWidth: M, fadeInset: N, fadeAlpha: P } = re,
    { widthType: F, heightType: I } = O,
    L = u ? `${d}px ${f}px ${g}px ${_}px` : `${s}px`,
    ae = k.current(),
    oe = ae === k.canvas || ae === k.export,
    se = bn(),
    R = r.filter(Boolean),
    z = n.count(R),
    B = z > 0,
    V = C(0),
    ce = xn(T === !0 ? `left` : T, se),
    H = ce === `left` || ce === `right`,
    le = Cn[ce];
  w(V, le);
  let ue = t(null),
    U = c(() => [{ current: null }, { current: null }], []),
    [de, fe] = o({ parent: null, children: null }),
    pe = null,
    me = [],
    W = 0,
    G = 0;
  (oe && ((W = z ? Math.floor(10 / z) : 0), (G = 1)),
    !oe &&
      B &&
      de.parent &&
      ((W = Math.round((de.parent / de.children) * 2) + 1), (W = Math.min(W, Sn)), (G = 1)));
  let he = l(() => {
      if (B && ue.current) {
        let e = H ? ue.current.offsetWidth : ue.current.offsetHeight,
          t = U[0].current ? (H ? U[0].current.offsetLeft : U[0].current.offsetTop) : 0,
          n =
            (U[1].current
              ? H
                ? U[1].current.offsetLeft + U[1].current.offsetWidth
                : U[1].current.offsetTop + U[1].current.offsetHeight
              : 0) -
            t +
            a;
        v(() => {
          fe({ parent: e, children: n });
        });
      }
    }, []),
    K = oe ? { contentVisibility: `auto` } : {};
  if (B) {
    if (!oe) {
      let e = t(!0);
      y(
        () => (
          E.read(he, !1, !0),
          Yt(ue.current, ({ contentSize: t }) => {
            (!e.current && (t.width || t.height) && E.read(he, !1, !0), (e.current = !1));
          })
        ),
        []
      );
    }
    pe = n.map(R, (e, t) => {
      let n;
      (t === 0 && (n = U[se === `rtl` && H ? 1 : 0]),
        t === R.length - 1 && (n = U[se === `rtl` && H ? 0 : 1]));
      let r = { width: F ? e.props?.width : `100%`, height: I ? e.props?.height : `100%` };
      return p(ne, {
        inherit: `id`,
        children: p(wn, {
          ref: n,
          style: r,
          children: m(
            e,
            {
              style: { ...e.props?.style, ...r, flexShrink: 0, ...K },
              layoutId: e.props.layoutId ? e.props.layoutId + `-original-` + t : void 0,
            },
            e.props?.children
          ),
        }),
      });
    });
  }
  let q = oe ? !0 : te(ue);
  if (!oe)
    for (let e = 0; e < W; e++)
      me = me.concat(
        n.map(R, (t, n) => {
          let r = {
            width: F ? t.props?.width : `100%`,
            height: I ? t.props?.height : `100%`,
            willChange: q ? `transform` : void 0,
          };
          return p(
            ne,
            {
              inherit: `id`,
              children: p(
                wn,
                {
                  style: r,
                  children: m(
                    t,
                    {
                      key: e + ` ` + n,
                      style: {
                        ...t.props?.style,
                        width: F ? t.props?.width : `100%`,
                        height: I ? t.props?.height : `100%`,
                        flexShrink: 0,
                        ...K,
                      },
                      layoutId: t.props.layoutId ? t.props.layoutId + `-dupe-` + e : void 0,
                    },
                    t.props?.children
                  ),
                },
                e + `li` + n
              ),
            },
            e + `lg` + n
          );
        })
      );
  let ge = de.children + de.children * Math.round(de.parent / de.children);
  (t(null), t(null), t(0));
  let J = t(!1),
    _e = ee(),
    ve = t(null),
    ye = t(null);
  if (!oe) {
    i(() => {
      if (!(_e || !ge || !b))
        return (
          (ye.current = ve.current.animate(
            { transform: [le(0), le(ge)] },
            {
              duration: (Math.abs(ge) / b) * 1e3,
              iterations: 1 / 0,
              iterationStart: +(se === `rtl`),
              easing: `linear`,
            }
          )),
          () => ye.current.cancel()
        );
    }, [x, ge, b, se]);
    let e = l(() => {
      if (!ye.current) return;
      let e = document.hidden;
      q && !e && ye.current.playState === `paused`
        ? ye.current.play()
        : (!q || e) && ye.current.playState === `running` && ye.current.pause();
    }, [q]);
    (i(() => {
      e();
    }, [q, x, ge, b]),
      i(
        () => (
          document.addEventListener(`visibilitychange`, e),
          () => {
            document.removeEventListener(`visibilitychange`, e);
          }
        ),
        [e]
      ));
  }
  let be = H ? `to right` : `to bottom`,
    xe = M / 2,
    Y = 100 - M / 2,
    Se = `linear-gradient(${be}, rgba(0, 0, 0, ${P}) ${An(N, 0, xe)}%, rgba(0, 0, 0, 1) ${xe}%, rgba(0, 0, 0, 1) ${Y}%, rgba(0, 0, 0, ${P}) ${100 - N}%)`;
  return B
    ? p(`section`, {
        style: {
          ...Tn,
          opacity: G,
          WebkitMaskImage: A ? Se : void 0,
          maskImage: A ? Se : void 0,
          overflow: j ? `visible` : `hidden`,
          padding: L,
        },
        ref: ue,
        children: h(S.ul, {
          ref: ve,
          style: {
            ...Tn,
            gap: a,
            top: T === `bottom` && jn(ge) ? -ge : void 0,
            left: T === `right` && jn(ge) ? ge * (se === `rtl` ? 1 : -1) : void 0,
            placeItems: D,
            position: `relative`,
            flexDirection: H ? `row` : `column`,
            ...ie,
            willChange: oe || !q ? `auto` : `transform`,
            transform: le(0),
          },
          onMouseEnter: () => {
            ((J.current = !0), ye.current && (ye.current.playbackRate = x));
          },
          onMouseLeave: () => {
            ((J.current = !1), ye.current && (ye.current.playbackRate = 1));
          },
          children: [pe, me],
        }),
      })
    : h(`section`, {
        style: En,
        children: [
          p(`div`, { style: Dn, children: `✨` }),
          p(`p`, { style: On, children: `Connect to Content` }),
          p(`p`, {
            style: kn,
            children: `Add layers or components to infinitely loop on your page.`,
          }),
        ],
      });
}
function bn() {
  return !u || !u.document || !u.document.documentElement
    ? `ltr`
    : u.document.documentElement.dir === `rtl`
      ? `rtl`
      : `ltr`;
}
function xn(e, t) {
  return t === `rtl` ? (e === `left` ? `right` : e === `right` ? `left` : e) : e;
}
var Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn = e(() => {
    (x(),
      g(),
      r(),
      F(),
      D(),
      vn(),
      (Sn = 100),
      (Cn = {
        left: (e) => `translateX(-${e}px)`,
        right: (e) => `translateX(${e}px)`,
        top: (e) => `translateY(-${e}px)`,
        bottom: (e) => `translateY(${e}px)`,
      }),
      (wn = d(({ children: e, ...n }, r) => {
        let a = t(),
          o = te(a);
        return (
          b(r, () => a.current),
          i(() => {
            let e = a.current;
            e &&
              (o
                ? e.querySelectorAll(`button,a`).forEach((e) => {
                    let t = e.dataset.origTabIndex;
                    t ? (e.tabIndex = t) : e.removeAttribute(`tabIndex`);
                  })
                : e.querySelectorAll(`button,a`).forEach((e) => {
                    let t = e.getAttribute(`tabIndex`);
                    (t && (e.dataset.origTabIndex = t), (e.tabIndex = -1));
                  }));
          }, [o]),
          p(`li`, { ...n, "aria-hidden": !o, ref: a, children: e })
        );
      })),
      (yn.defaultProps = {
        gap: 10,
        padding: 10,
        sizingOptions: { widthType: !0, heightType: !0 },
        fadeOptions: { fadeContent: !0, overflow: !1, fadeWidth: 25, fadeAlpha: 0, fadeInset: 0 },
        direction: !0,
      }),
      O(yn, {
        slots: { type: J.Array, title: `Children`, control: { type: J.ComponentInstance } },
        speed: {
          type: J.Number,
          title: `Speed`,
          min: 0,
          max: 1e3,
          defaultValue: 100,
          unit: `%`,
          displayStepper: !0,
          step: 5,
        },
        direction: {
          type: J.Enum,
          title: `Direction`,
          options: [`left`, `right`, `top`, `bottom`],
          optionIcons: [`direction-left`, `direction-right`, `direction-up`, `direction-down`],
          optionTitles: [`Left`, `Right`, `Top`, `Bottom`],
          defaultValue: `left`,
          displaySegmentedControl: !0,
        },
        alignment: {
          type: J.Enum,
          title: `Align`,
          options: [`flex-start`, `center`, `flex-end`],
          optionIcons: {
            direction: {
              right: [`align-top`, `align-middle`, `align-bottom`],
              left: [`align-top`, `align-middle`, `align-bottom`],
              top: [`align-left`, `align-center`, `align-right`],
              bottom: [`align-left`, `align-center`, `align-right`],
            },
          },
          defaultValue: `center`,
          displaySegmentedControl: !0,
        },
        gap: { type: J.Number, title: `Gap` },
        padding: {
          title: `Padding`,
          type: J.FusedNumber,
          toggleKey: `paddingPerSide`,
          toggleTitles: [`Padding`, `Padding per side`],
          valueKeys: [`paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`],
          valueLabels: [`T`, `R`, `B`, `L`],
          min: 0,
        },
        sizingOptions: {
          type: J.Object,
          title: `Sizing`,
          controls: {
            widthType: {
              type: J.Boolean,
              title: `Width`,
              enabledTitle: `Auto`,
              disabledTitle: `Stretch`,
              defaultValue: !0,
            },
            heightType: {
              type: J.Boolean,
              title: `Height`,
              enabledTitle: `Auto`,
              disabledTitle: `Stretch`,
              defaultValue: !0,
            },
          },
        },
        fadeOptions: {
          type: J.Object,
          title: `Clipping`,
          controls: {
            fadeContent: { type: J.Boolean, title: `Fade`, defaultValue: !0 },
            overflow: {
              type: J.Boolean,
              title: `Overflow`,
              enabledTitle: `Show`,
              disabledTitle: `Hide`,
              defaultValue: !1,
              hidden(e) {
                return e.fadeContent === !0;
              },
            },
            fadeWidth: {
              type: J.Number,
              title: `Width`,
              defaultValue: 25,
              min: 0,
              max: 100,
              unit: `%`,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
            fadeInset: {
              type: J.Number,
              title: `Inset`,
              defaultValue: 0,
              min: 0,
              max: 100,
              unit: `%`,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
            fadeAlpha: {
              type: J.Number,
              title: `Opacity`,
              defaultValue: 0,
              min: 0,
              max: 1,
              step: 0.05,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
          },
        },
        hoverFactor: {
          type: J.Number,
          title: `Hover`,
          min: 0,
          max: 1,
          unit: `x`,
          defaultValue: 1,
          step: 0.1,
          displayStepper: !0,
          description: `Slows down the speed while you are hovering.`,
        },
      }),
      (Tn = {
        display: `flex`,
        width: `100%`,
        height: `100%`,
        maxWidth: `100%`,
        maxHeight: `100%`,
        placeItems: `center`,
        margin: 0,
        padding: 0,
        listStyleType: `none`,
        textIndent: `none`,
      }),
      (En = {
        display: `flex`,
        width: `100%`,
        height: `100%`,
        placeContent: `center`,
        placeItems: `center`,
        flexDirection: `column`,
        color: `#96F`,
        background: `rgba(136, 85, 255, 0.1)`,
        fontSize: 11,
        overflow: `hidden`,
        padding: `20px 20px 30px 20px`,
      }),
      (Dn = { fontSize: 32, marginBottom: 10 }),
      (On = { margin: 0, marginBottom: 10, fontWeight: 600, textAlign: `center` }),
      (kn = { margin: 0, opacity: 0.7, maxWidth: 150, lineHeight: 1.5, textAlign: `center` }),
      (An = (e, t, n) => Math.min(Math.max(e, t), n)),
      (jn = (e) => typeof e == `number` && !isNaN(e)));
  }),
  Nn,
  Pn,
  Fn,
  In = e(() => {
    (F(),
      oe.loadFonts([
        `FR;InterDisplay-Medium`,
        `FR;InterDisplay-Bold`,
        `FR;InterDisplay-BoldItalic`,
        `FR;InterDisplay-MediumItalic`,
      ]),
      (Nn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/F3kdpd2N0cToWV5huaZjjgM.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/0iDmxkizU9goZoclqIqsV5rvETU.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/r0mv3NegmA0akcQsNFotG32Las.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/I11LrmuBDQZweplJ62KkVsklU5Y.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/UjFZPDy3qGuDktQM4q9CxhKfIa8.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/8exwVHJy2DhJ4N5prYlVMrEKmQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/UTeedEK21hO5jDxEUldzdScUqpg.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/Ig8B8nzy11hzIWEIYnkg91sofjo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/qITWJ2WdG0wrgQPDb8lvnYnTXDg.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/qctQFoJqJ9aIbRSIp0AhCQpFxn8.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/fXvVh2JeZlehNcEhKHpHH0frSl0.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/7pScaNeb6M7n2HF2jKemDqzCIr4.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/qS4UjQYyATcVV9rODk0Zx9KhkY8.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/VfD2n20yM7v0hrUEBHEyafsmMBY.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/4oIO9fB59bn3cKFWz7piCj28z9s.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/MzumQQZJQBC6KM1omtmwOtsogtI.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/F5Lmfd3fCAu7TwiYbI4DLWw4ks.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/A5P4nkYCJlLQxGxaS1lzG8PNSc.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/vuPfygr1n1zYxscvWgGI8hRf3LE.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/jplzYzqFHXreyADwk9yrkQlWQ.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/sSIKP2TfVPvfK7YVENPE5H87A.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/gawbeo7iEJSRZ4kcrh6YRrU8o.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/RkMAGv2iAm3rw7tZzs7FaZf0rM.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/8E92vrr3j1gDqzepmeSbD2u0JxA.woff2`,
              weight: `500`,
            },
          ],
        },
      ]),
      (Pn = [
        `.framer-yxyhP .framer-styles-preset-4lr0c1:not(.rich-text-wrapper), .framer-yxyhP .framer-styles-preset-4lr0c1.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 30px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1439px) and (min-width: 1200px) { .framer-yxyhP .framer-styles-preset-4lr0c1:not(.rich-text-wrapper), .framer-yxyhP .framer-styles-preset-4lr0c1.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 1199px) and (min-width: 744px) { .framer-yxyhP .framer-styles-preset-4lr0c1:not(.rich-text-wrapper), .framer-yxyhP .framer-styles-preset-4lr0c1.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 26px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 743px) and (min-width: 0px) { .framer-yxyhP .framer-styles-preset-4lr0c1:not(.rich-text-wrapper), .framer-yxyhP .framer-styles-preset-4lr0c1.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Fn = `framer-yxyhP`));
  }),
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  Kn,
  qn = e(() => {
    (g(),
      F(),
      D(),
      r(),
      In(),
      Le(),
      (Ln = `framer-UxVOk`),
      (Rn = { C9egWb3db: `framer-v-yo9iqh` }),
      (zn = { delay: 0, duration: 0.4, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (Bn = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Vn = {
        effect: { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 10 },
        tokenization: `line`,
        transition: { delay: 0.075, duration: 0.4, ease: [0.6, 0, 0.4, 1], type: `tween` },
        trigger: `onInView`,
        type: `appear`,
      }),
      (Hn = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (Un = S.create(a)),
      (Wn = ({ badge: e, height: t, id: n, text: r, title: i, width: a, ...o }) => ({
        ...o,
        cxyhdyKMU:
          r ??
          o.cxyhdyKMU ??
          `SOC 2 Type II and GDPR certified. Your financial data is handled to the highest security standards, independently audited every year.`,
        QyzIdyESw: e ??
          o.QyzIdyESw ?? {
            pixelHeight: 48,
            pixelWidth: 48,
            src: `https://framerusercontent.com/images/PPEItxKrUr5p3gvtHs1MrnarFw.svg?width=48&height=48`,
          },
        tWOkxlOVe: i ?? o.tWOkxlOVe ?? `Industry leading compliance`,
      })),
      (Gn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Kn = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W(),
            l = ve(),
            {
              style: u,
              className: d,
              layoutId: m,
              variant: g,
              tWOkxlOVe: _,
              cxyhdyKMU: v,
              QyzIdyESw: y,
              ...b
            } = Wn(e),
            {
              baseVariant: x,
              classNames: C,
              clearLoadingGesture: ee,
              gestureHandlers: te,
              gestureVariant: w,
              isLoading: T,
              setGestureState: E,
              setVariant: D,
              variants: O,
            } = xe({ defaultVariant: `C9egWb3db`, ref: i, variant: g, variantClassNames: Rn }),
            re = Gn(e, O),
            k = I(Ln, Fn, Ie);
          return p(ne, {
            id: m ?? o,
            children: p(Un, {
              animate: O,
              initial: !1,
              children: p(Hn, {
                value: zn,
                children: h(S.div, {
                  ...b,
                  ...te,
                  className: I(k, `framer-yo9iqh`, d, C),
                  "data-framer-name": `Desktop`,
                  layoutDependency: re,
                  layoutId: `C9egWb3db`,
                  ref: i,
                  style: {
                    backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                    borderBottomLeftRadius: 12,
                    borderBottomRightRadius: 12,
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                    ...u,
                  },
                  children: [
                    p(q, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: B(
                          (l?.y || 0) + 24 + (0 + (((l?.height || 360) - 48 - 211.5) / 1) * 0)
                        ),
                        pixelHeight: 48,
                        pixelWidth: 48,
                        sizes: `57px`,
                        ...Bn(y),
                      },
                      className: `framer-18muk6v`,
                      "data-framer-name": `Badge`,
                      layoutDependency: re,
                      layoutId: `HsG5PnI13`,
                    }),
                    h(S.div, {
                      className: `framer-1g8ub2e`,
                      layoutDependency: re,
                      layoutId: `oFmiGnQQX`,
                      children: [
                        p(R, {
                          __fromCanvasComponent: !0,
                          children: p(a, {
                            children: p(S.h3, {
                              className: `framer-styles-preset-4lr0c1`,
                              "data-styles-preset": `yduh8VBQK`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-a0htzi, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)))`,
                              },
                              children: `Industry leading compliance`,
                            }),
                          }),
                          className: `framer-a11qmk`,
                          "data-framer-name": `Heading`,
                          fonts: [`Inter`],
                          layoutDependency: re,
                          layoutId: `ztEfmdU5w`,
                          style: {
                            "--extracted-a0htzi": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: _,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        p(R, {
                          __fromCanvasComponent: !0,
                          children: p(a, {
                            children: p(S.p, {
                              className: `framer-styles-preset-lrgpxh`,
                              "data-styles-preset": `YYZDoACtF`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                              },
                              children: `SOC 2 Type II and GDPR certified. Your financial data is handled to the highest security standards, independently audited every year.`,
                            }),
                          }),
                          className: `framer-12qqgup`,
                          "data-framer-name": `Paragraph`,
                          effect: Vn,
                          fonts: [`Inter`],
                          layoutDependency: re,
                          layoutId: `esFMsJA75`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: v,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-UxVOk.framer-1768z95, .framer-UxVOk .framer-1768z95 { display: block; }`,
          `.framer-UxVOk.framer-yo9iqh { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; height: 360px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: relative; width: 299px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-UxVOk .framer-18muk6v { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 57px); position: relative; width: 57px; }`,
          `.framer-UxVOk .framer-1g8ub2e { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-UxVOk .framer-a11qmk { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 90%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-UxVOk .framer-12qqgup { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          ...Pn,
          ...Be,
        ],
        `framer-UxVOk`
      )),
      (Kn.displayName = `Security Card`),
      (Kn.defaultProps = { height: 360, width: 298.5 }),
      O(Kn, {
        tWOkxlOVe: {
          defaultValue: `Industry leading compliance`,
          displayTextArea: !1,
          title: `Title`,
          type: J.String,
        },
        ontWOkxlOVeChange: { changes: `tWOkxlOVe`, type: J.ChangeHandler },
        cxyhdyKMU: {
          defaultValue: `SOC 2 Type II and GDPR certified. Your financial data is handled to the highest security standards, independently audited every year.`,
          displayTextArea: !1,
          title: `Text`,
          type: J.String,
        },
        oncxyhdyKMUChange: { changes: `cxyhdyKMU`, type: J.ChangeHandler },
        QyzIdyESw: {
          __defaultAssetReference: `data:framer/asset-reference,PPEItxKrUr5p3gvtHs1MrnarFw.svg?originalFilename=imported.svg&width=48&height=48`,
          title: `Badge`,
          type: J.ResponsiveImage,
        },
      }),
      K(
        Kn,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...P(Nn),
          ...P(He),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Jn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Yn,
  Xn,
  Zn,
  Qn,
  $n,
  er,
  tr,
  nr,
  rr,
  ir,
  ar,
  or,
  sr,
  cr = e(() => {
    (g(),
      F(),
      D(),
      r(),
      ut(),
      Ke(),
      et(),
      Re(),
      Le(),
      We(),
      (Yn = V(Ge)),
      (Xn = [`PgV0OFk21`, `a1Hx5fdt4`, `zvsq_DzbS`]),
      (Zn = `framer-0PPgU`),
      (Qn = {
        a1Hx5fdt4: `framer-v-7rx616`,
        PgV0OFk21: `framer-v-1qhakv`,
        zvsq_DzbS: `framer-v-1p5ur3a`,
      }),
      ($n = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (er = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (tr = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (nr = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (rr = { Desktop: `PgV0OFk21`, Mobile: `zvsq_DzbS`, Tablet: `a1Hx5fdt4` }),
      (ir = S.create(a)),
      (ar = ({
        describeTheNumber: e,
        fill: t,
        height: n,
        id: r,
        imageQuote: i,
        link: a,
        mainText: o,
        name1: s,
        number: c,
        person: l,
        position: u,
        quote: d,
        whiteLogo: f,
        width: p,
        ...m
      }) => ({
        ...m,
        AMuaoN0Mm:
          t ??
          m.AMuaoN0Mm ??
          `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))`,
        fou2NNgbI:
          o ?? m.fou2NNgbI ?? `A month-end close that used to take 3 days, now done in 4 hours`,
        JtzM6ZMB8: f ?? m.JtzM6ZMB8,
        lKwlq4oDD: s ?? m.lKwlq4oDD ?? `Name`,
        mUqlQK2sG: i ?? m.mUqlQK2sG,
        REFGRacY6: c ?? m.REFGRacY6 ?? `72 hrs`,
        REHxOoLlu: a ?? m.REHxOoLlu,
        T5IwIZRb1: u ?? m.T5IwIZRb1 ?? `Position`,
        ThDDH73ZY:
          d ??
          m.ThDDH73ZY ??
          ` "We cut our month-end close from 3 days to 4 hours. The AI categorization alone is worth every penny — it's remarkably accurate."`,
        thUXQnDFf: e ?? m.thUXQnDFf ?? `saved per month on reconciliation`,
        V0agMQmRI: l ?? m.V0agMQmRI,
        variant: rr[m.variant] ?? m.variant ?? `PgV0OFk21`,
      })),
      (or = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (sr = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W(),
            l = ve(),
            {
              style: u,
              className: d,
              layoutId: m,
              variant: g,
              mUqlQK2sG: _,
              JtzM6ZMB8: v,
              fou2NNgbI: y,
              REFGRacY6: b,
              thUXQnDFf: x,
              V0agMQmRI: C,
              ThDDH73ZY: ee,
              lKwlq4oDD: te,
              T5IwIZRb1: w,
              AMuaoN0Mm: T,
              REHxOoLlu: E,
              ...D
            } = ar(e),
            {
              baseVariant: O,
              classNames: re,
              clearLoadingGesture: k,
              gestureHandlers: ie,
              gestureVariant: j,
              isLoading: M,
              setGestureState: N,
              setVariant: P,
              variants: F,
            } = xe({
              cycleOrder: Xn,
              defaultVariant: `PgV0OFk21`,
              ref: i,
              variant: g,
              variantClassNames: Qn,
            }),
            L = or(e, F),
            ae = I(Zn, dt, Ue, $e, Ie, X);
          return p(ne, {
            id: m ?? o,
            children: p(ir, {
              animate: F,
              initial: !1,
              children: p(nr, {
                value: $n,
                children: h(S.div, {
                  ...D,
                  ...ie,
                  className: I(ae, `framer-1qhakv`, d, re),
                  "data-border": !0,
                  "data-framer-name": `Desktop`,
                  layoutDependency: L,
                  layoutId: `PgV0OFk21`,
                  ref: i,
                  style: {
                    "--border-bottom-width": `1px`,
                    "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                    "--border-left-width": `1px`,
                    "--border-right-width": `1px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    backgroundColor: T,
                    borderBottomLeftRadius: 12,
                    borderBottomRightRadius: 12,
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                    ...u,
                  },
                  variants: {
                    zvsq_DzbS: {
                      borderBottomLeftRadius: 8,
                      borderBottomRightRadius: 8,
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                    },
                  },
                  ...Jn(
                    {
                      a1Hx5fdt4: { "data-framer-name": `Tablet` },
                      zvsq_DzbS: { "data-framer-name": `Mobile` },
                    },
                    O,
                    j
                  ),
                  children: [
                    h(q, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        intrinsicHeight: 3803,
                        intrinsicWidth: 1884,
                        loading: B(
                          (l?.y || 0) +
                            (12 + ((l?.height || 485) - 24 - ((l?.height || 485) - 24) * 1) / 2)
                        ),
                        pixelHeight: 3803,
                        pixelWidth: 1884,
                        sizes: `max((${l?.width || `100vw`} - 24px) / 3, 1px)`,
                        ...er(_),
                      },
                      className: `framer-ben0j5`,
                      "data-border": !0,
                      "data-framer-name": `Client Logo Wrapper`,
                      layoutDependency: L,
                      layoutId: `iNEhKBpnk`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-c4764dd8-3845-4ee7-824c-3e01149901e6, rgba(26, 26, 26, 0.05))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        borderBottomLeftRadius: 8,
                        borderBottomRightRadius: 8,
                        borderTopLeftRadius: 8,
                        borderTopRightRadius: 8,
                      },
                      ...Jn(
                        {
                          a1Hx5fdt4: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 3803,
                              intrinsicWidth: 1884,
                              loading: B(
                                (l?.y || 0) +
                                  (12 +
                                    ((l?.height || 485) - 24 - ((l?.height || 485) - 24) * 1) / 2)
                              ),
                              pixelHeight: 3803,
                              pixelWidth: 1884,
                              sizes: `max((${l?.width || `100vw`} - 24px) * 0.375, 1px)`,
                              ...er(_),
                            },
                          },
                          zvsq_DzbS: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 3803,
                              intrinsicWidth: 1884,
                              loading: B((l?.y || 0) + 12 + 0),
                              pixelHeight: 3803,
                              pixelWidth: 1884,
                              sizes: `calc(${l?.width || `100vw`} - 24px)`,
                              ...er(_),
                            },
                          },
                        },
                        O,
                        j
                      ),
                      children: [
                        p(S.div, {
                          className: `framer-4lubp`,
                          "data-framer-name": `Overlay`,
                          layoutDependency: L,
                          layoutId: `nkslVsqm1`,
                          style: {
                            background: `linear-gradient(180deg, var(--token-4bab0ed5-fca6-40d6-b63b-70fca4c4fede, rgba(26, 26, 26, 0)) 15%, var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3)) 100%)`,
                            opacity: 0.8,
                          },
                        }),
                        p(q, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 149.5,
                            intrinsicWidth: 842.5,
                            loading: B(
                              (l?.y || 0) +
                                (12 +
                                  ((l?.height || 485) - 24 - ((l?.height || 485) - 24) * 1) / 2) +
                                16 +
                                ((((l?.height || 485) - 24) * 1 -
                                  32 -
                                  ((((l?.height || 485) - 24) * 1 - 32) * 0.1 + 0)) /
                                  2 +
                                  0 +
                                  0)
                            ),
                            pixelHeight: 299,
                            pixelWidth: 1685,
                            sizes: `218.5px`,
                            ...er(v),
                          },
                          className: `framer-148s0x0`,
                          "data-framer-name": `Logo`,
                          fitImageDimension: `width`,
                          layoutDependency: L,
                          layoutId: `npeKvBMJ0`,
                          ...Jn(
                            {
                              a1Hx5fdt4: {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  intrinsicHeight: 149.5,
                                  intrinsicWidth: 842.5,
                                  loading: B(
                                    (l?.y || 0) +
                                      (12 +
                                        ((l?.height || 485) - 24 - ((l?.height || 485) - 24) * 1) /
                                          2) +
                                      16 +
                                      ((((l?.height || 485) - 24) * 1 -
                                        32 -
                                        ((((l?.height || 485) - 24) * 1 - 32) * 0.07 + 0)) /
                                        2 +
                                        0 +
                                        0)
                                  ),
                                  pixelHeight: 299,
                                  pixelWidth: 1685,
                                  sizes: `218.5px`,
                                  ...er(v),
                                },
                              },
                              zvsq_DzbS: {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  intrinsicHeight: 149.5,
                                  intrinsicWidth: 842.5,
                                  loading: B((l?.y || 0) + 12 + 0 + 16 + 63.84),
                                  pixelHeight: 299,
                                  pixelWidth: 1685,
                                  sizes: `218.5px`,
                                  ...er(v),
                                },
                              },
                            },
                            O,
                            j
                          ),
                        }),
                      ],
                    }),
                    h(S.div, {
                      className: `framer-2oqsez`,
                      "data-framer-name": `Result Content`,
                      layoutDependency: L,
                      layoutId: `um1Q6_0Yl`,
                      children: [
                        h(S.div, {
                          className: `framer-1i7scel`,
                          "data-framer-name": `Content Wrapper`,
                          layoutDependency: L,
                          layoutId: `ZqgLwTclP`,
                          children: [
                            p(R, {
                              __fromCanvasComponent: !0,
                              children: p(a, {
                                children: p(S.h3, {
                                  className: `framer-styles-preset-5rsbti`,
                                  "data-styles-preset": `bFWi8RvY9`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-a0htzi, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                  },
                                  children: `A month-end close that used to take 3 days, now done in 4 hours`,
                                }),
                              }),
                              className: `framer-nvzw1e`,
                              "data-framer-name": `Impact Statement`,
                              fonts: [`Inter`],
                              layoutDependency: L,
                              layoutId: `fgcM2_zEr`,
                              style: {
                                "--extracted-a0htzi": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                "--framer-paragraph-spacing": `24px`,
                              },
                              text: y,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            h(S.div, {
                              className: `framer-jmiwzl`,
                              "data-framer-name": `Footer`,
                              layoutDependency: L,
                              layoutId: `n_PPua2Wu`,
                              children: [
                                h(S.div, {
                                  className: `framer-91jm3t`,
                                  "data-framer-name": `Metric Wrapper`,
                                  layoutDependency: L,
                                  layoutId: `NYsNoikOI`,
                                  children: [
                                    p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(S.p, {
                                          className: `framer-styles-preset-mmx512`,
                                          "data-styles-preset": `rJOQ0M57v`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                          },
                                          children: `72 hrs`,
                                        }),
                                      }),
                                      className: `framer-ej7mes`,
                                      "data-framer-name": `Number`,
                                      fonts: [`Inter`],
                                      layoutDependency: L,
                                      layoutId: `yP01sgbhM`,
                                      style: {
                                        "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                        "--framer-paragraph-spacing": `0px`,
                                      },
                                      text: b,
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(S.p, {
                                          className: `framer-styles-preset-13jwwjk`,
                                          "data-styles-preset": `OwO2hZXYF`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85)))`,
                                          },
                                          children: `saved per month on reconciliation`,
                                        }),
                                      }),
                                      className: `framer-137lskk`,
                                      "data-framer-name": `Label`,
                                      fonts: [`Inter`],
                                      layoutDependency: L,
                                      layoutId: `AhkWgz7gr`,
                                      style: {
                                        "--extracted-r6o4lv": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                        "--framer-paragraph-spacing": `0px`,
                                      },
                                      text: x,
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                p(G, {
                                  height: 49,
                                  y:
                                    (l?.y || 0) +
                                    (12 +
                                      ((l?.height || 485) - 24 - ((l?.height || 485) - 24) * 1) /
                                        2) +
                                    (8 +
                                      (((l?.height || 485) - 24) * 1 -
                                        16 -
                                        (((l?.height || 485) - 24) * 1 - 16) * 1) /
                                        2) +
                                    0 +
                                    (38.4 +
                                      (((((l?.height || 485) - 24) * 1 - 16) * 1 - 0 - 330.4) / 1) *
                                        1) +
                                    0 +
                                    243,
                                  ...Jn(
                                    {
                                      a1Hx5fdt4: {
                                        y:
                                          (l?.y || 0) +
                                          (12 +
                                            ((l?.height || 485) -
                                              24 -
                                              ((l?.height || 485) - 24) * 1) /
                                              2) +
                                          8 +
                                          (0 +
                                            ((((l?.height || 485) - 24) * 1 -
                                              16 -
                                              (Math.max(
                                                0,
                                                (((l?.height || 485) - 24) * 1 - 16 - 337) / 1
                                              ) *
                                                1 +
                                                337)) /
                                              1) *
                                              0) +
                                          0 +
                                          (38.4 +
                                            ((Math.max(
                                              0,
                                              (((l?.height || 485) - 24) * 1 - 16 - 337) / 1
                                            ) *
                                              1 -
                                              20 -
                                              330.4) /
                                              1) *
                                              1) +
                                          0 +
                                          243,
                                      },
                                      zvsq_DzbS: {
                                        y: (l?.y || 0) + 12 + 220 + 0 + 0 + 0 + 58.4 + 0 + 243,
                                      },
                                    },
                                    O,
                                    j
                                  ),
                                  children: p(A, {
                                    className: `framer-1kge52z-container`,
                                    layoutDependency: L,
                                    layoutId: `k7FvyXhhN-container`,
                                    nodeId: `k7FvyXhhN`,
                                    rendersWithMotion: !0,
                                    scopeId: `cmJUpTfvt`,
                                    children: p(Ge, {
                                      height: `100%`,
                                      id: `k7FvyXhhN`,
                                      layoutId: `k7FvyXhhN`,
                                      Nf07IDQiu: `Read more`,
                                      p2PAKPGEq: E,
                                      variant: tr(`fDVZcanAq`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        h(S.div, {
                          className: `framer-1xti0z6`,
                          "data-border": !0,
                          "data-framer-name": `Customer Review`,
                          layoutDependency: L,
                          layoutId: `YaS1MtPRZ`,
                          style: {
                            "--border-bottom-width": `0px`,
                            "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `0px`,
                            "--border-style": `dashed`,
                            "--border-top-width": `0px`,
                          },
                          variants: {
                            a1Hx5fdt4: {
                              "--border-left-width": `0px`,
                              "--border-top-width": `1px`,
                            },
                            zvsq_DzbS: {
                              "--border-left-width": `0px`,
                              "--border-top-width": `1px`,
                            },
                          },
                          children: [
                            h(S.div, {
                              className: `framer-1wnz016`,
                              "data-framer-name": `Identity Wrapper`,
                              layoutDependency: L,
                              layoutId: `r5HAW44MN`,
                              children: [
                                p(q, {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    loading: B(
                                      (l?.y || 0) +
                                        (12 +
                                          ((l?.height || 485) -
                                            24 -
                                            ((l?.height || 485) - 24) * 1) /
                                            2) +
                                        (8 +
                                          (((l?.height || 485) - 24) * 1 -
                                            16 -
                                            (((l?.height || 485) - 24) * 1 - 16) * 1) /
                                            2) +
                                        0 +
                                        (0 +
                                          (((((l?.height || 485) - 24) * 1 - 16) * 1 - 0 - 301) /
                                            1) *
                                            0) +
                                        0 +
                                        65
                                    ),
                                    sizes: `calc((max((max((${l?.width || `100vw`} - 24px) / 1.5, 1px) - 84px) / 2, 1px) - 28px) * 0.4033)`,
                                    ...er(C),
                                  },
                                  className: `framer-1ax2ddu`,
                                  "data-framer-name": `Avatar`,
                                  layoutDependency: L,
                                  layoutId: `kVLQFSdZ8`,
                                  style: {
                                    borderBottomLeftRadius: 6,
                                    borderBottomRightRadius: 6,
                                    borderTopLeftRadius: 6,
                                    borderTopRightRadius: 6,
                                  },
                                  ...Jn(
                                    {
                                      a1Hx5fdt4: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          loading: B(
                                            (l?.y || 0) +
                                              (12 +
                                                ((l?.height || 485) -
                                                  24 -
                                                  ((l?.height || 485) - 24) * 1) /
                                                  2) +
                                              8 +
                                              (0 +
                                                Math.max(
                                                  0,
                                                  (((l?.height || 485) - 24) * 1 - 16 - 337) / 1
                                                ) *
                                                  1 +
                                                ((((l?.height || 485) - 24) * 1 -
                                                  16 -
                                                  (Math.max(
                                                    0,
                                                    (((l?.height || 485) - 24) * 1 - 16 - 337) / 1
                                                  ) *
                                                    1 +
                                                    337)) /
                                                  1) *
                                                  1) +
                                              20 +
                                              120 +
                                              0 +
                                              135
                                          ),
                                          sizes: `calc((max((${l?.width || `100vw`} - 24px) / 1.6, 1px) - 40px) * 0.1373)`,
                                          ...er(C),
                                        },
                                      },
                                      zvsq_DzbS: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          loading: B(
                                            (l?.y || 0) + 12 + 220 + 0 + 370.4 + 20 + 0 + 0 + 145
                                          ),
                                          sizes: `calc((${l?.width || `100vw`} - 24px) * 0.1304)`,
                                          ...er(C),
                                        },
                                      },
                                    },
                                    O,
                                    j
                                  ),
                                }),
                                h(S.div, {
                                  className: `framer-17okwt5`,
                                  "data-framer-name": `Identity`,
                                  layoutDependency: L,
                                  layoutId: `WhIx49fec`,
                                  children: [
                                    p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(S.p, {
                                          className: `framer-styles-preset-lrgpxh`,
                                          "data-styles-preset": `YYZDoACtF`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                          },
                                          children: `Dr. Jay Shah, MD`,
                                        }),
                                      }),
                                      className: `framer-1xjxfae`,
                                      "data-framer-name": `Name`,
                                      fonts: [`Inter`],
                                      layoutDependency: L,
                                      layoutId: `DTspqnUI8`,
                                      style: {
                                        "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                        "--framer-paragraph-spacing": `0px`,
                                        opacity: 0.8,
                                      },
                                      text: te,
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(S.p, {
                                          className: `framer-styles-preset-13jwwjk`,
                                          "data-styles-preset": `OwO2hZXYF`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                          },
                                          children: `Cancer Surgeon & Chief of Medical Staff, Stanford Health Care`,
                                        }),
                                      }),
                                      className: `framer-1kmxhg4`,
                                      "data-framer-name": `Role`,
                                      fonts: [`Inter`],
                                      layoutDependency: L,
                                      layoutId: `RPYNO87UC`,
                                      style: {
                                        "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                        "--framer-paragraph-spacing": `0px`,
                                        opacity: 0.8,
                                      },
                                      text: w,
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            p(R, {
                              __fromCanvasComponent: !0,
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-s9koru`,
                                  "data-styles-preset": `DgFpGq9YU`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                  },
                                  children: ` "We cut our month-end close from 3 days to 4 hours. The AI categorization alone is worth every penny — it's remarkably accurate."`,
                                }),
                              }),
                              className: `framer-1oqlf0p`,
                              "data-framer-name": `Quote`,
                              fonts: [`Inter`],
                              layoutDependency: L,
                              layoutId: `oaywinCwd`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                "--framer-paragraph-spacing": `24px`,
                              },
                              text: ee,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-0PPgU.framer-14ajyu1, .framer-0PPgU .framer-14ajyu1 { display: block; }`,
          `.framer-0PPgU.framer-1qhakv { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 485px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 12px; position: relative; width: 1080px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-0PPgU .framer-ben0j5 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 16px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-0PPgU .framer-4lubp { flex: none; height: 100%; left: calc(50.00000000000002% - 100% / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 100%; z-index: 0; }`,
          `.framer-0PPgU .framer-148s0x0 { flex: none; height: 10%; overflow: visible; position: relative; width: auto; z-index: 1; }`,
          `.framer-0PPgU .framer-2oqsez { align-content: center; align-items: center; display: flex; flex: 2 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 28px; height: 100%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 8px 28px 8px 28px; position: relative; width: 1px; }`,
          `.framer-0PPgU .framer-1i7scel { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
          `.framer-0PPgU .framer-nvzw1e, .framer-0PPgU .framer-1oqlf0p { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-0PPgU .framer-jmiwzl { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 2; }`,
          `.framer-0PPgU .framer-91jm3t { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px 20px 0px 0px; position: relative; width: 1px; }`,
          `.framer-0PPgU .framer-ej7mes, .framer-0PPgU .framer-137lskk, .framer-0PPgU .framer-1xjxfae, .framer-0PPgU .framer-1kmxhg4 { flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-0PPgU .framer-1kge52z-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-0PPgU .framer-1xti0z6 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 0px 28px; position: relative; width: 1px; }`,
          `.framer-0PPgU .framer-1wnz016 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-0PPgU .framer-1ax2ddu { aspect-ratio: 0.9235668789808917 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 129px); overflow: var(--overflow-clip-fallback, clip); position: relative; width: 40%; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-0PPgU .framer-17okwt5 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-0PPgU.framer-v-7rx616.framer-1qhakv { width: 736px; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-ben0j5 { flex: 1.2 0 0px; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-148s0x0 { height: 7%; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-2oqsez { flex-direction: column; gap: unset; justify-content: space-between; padding: 8px 20px 8px 20px; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-1i7scel { height: 1px; padding: 0px 0px 20px 0px; width: 100%; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-1xti0z6, .framer-0PPgU.framer-v-1p5ur3a .framer-1xti0z6 { flex: none; gap: 16px; height: min-content; justify-content: center; padding: 20px 0px 0px 0px; width: 100%; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-1wnz016 { justify-content: center; order: 1; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-1ax2ddu { height: var(--framer-aspect-ratio-supported, 60px); order: 0; width: 14%; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-17okwt5, .framer-0PPgU.framer-v-1p5ur3a .framer-17okwt5 { order: 1; }`,
          `.framer-0PPgU.framer-v-7rx616 .framer-1oqlf0p { order: 0; }`,
          `.framer-0PPgU.framer-v-1p5ur3a.framer-1qhakv { flex-direction: column; gap: 20px; height: min-content; width: 400px; }`,
          `.framer-0PPgU.framer-v-1p5ur3a .framer-ben0j5 { flex: none; height: 200px; width: 100%; }`,
          `.framer-0PPgU.framer-v-1p5ur3a .framer-148s0x0 { height: 24%; }`,
          `.framer-0PPgU.framer-v-1p5ur3a .framer-2oqsez { flex: none; flex-direction: column; gap: 20px; height: min-content; padding: 0px; width: 100%; }`,
          `.framer-0PPgU.framer-v-1p5ur3a .framer-1i7scel { flex: none; gap: 20px; height: min-content; justify-content: center; width: 100%; }`,
          `.framer-0PPgU.framer-v-1p5ur3a .framer-1wnz016 { justify-content: center; }`,
          `.framer-0PPgU.framer-v-1p5ur3a .framer-1ax2ddu { height: var(--framer-aspect-ratio-supported, 217px); order: 0; width: 13%; }`,
          ...ct,
          ...ze,
          ...rt,
          ...Be,
          ...Je,
          `.framer-0PPgU[data-border="true"]::after, .framer-0PPgU [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-0PPgU`
      )),
      (sr.displayName = `Home - Large Testimonial`),
      (sr.defaultProps = { height: 485, width: 1080 }),
      O(sr, {
        variant: {
          options: [`PgV0OFk21`, `a1Hx5fdt4`, `zvsq_DzbS`],
          optionTitles: [`Desktop`, `Tablet`, `Mobile`],
          title: `Variant`,
          type: J.Enum,
        },
        mUqlQK2sG: { title: `Image Quote`, type: J.ResponsiveImage },
        JtzM6ZMB8: { title: `White logo`, type: J.ResponsiveImage },
        fou2NNgbI: {
          defaultValue: `A month-end close that used to take 3 days, now done in 4 hours`,
          title: `Main Text`,
          type: J.String,
        },
        onfou2NNgbIChange: { changes: `fou2NNgbI`, type: J.ChangeHandler },
        REFGRacY6: { defaultValue: `72 hrs`, title: `Number`, type: J.String },
        onREFGRacY6Change: { changes: `REFGRacY6`, type: J.ChangeHandler },
        thUXQnDFf: {
          defaultValue: `saved per month on reconciliation`,
          displayTextArea: !1,
          title: `Describe the number`,
          type: J.String,
        },
        onthUXQnDFfChange: { changes: `thUXQnDFf`, type: J.ChangeHandler },
        V0agMQmRI: { title: `Person`, type: J.ResponsiveImage },
        ThDDH73ZY: {
          defaultValue: ` "We cut our month-end close from 3 days to 4 hours. The AI categorization alone is worth every penny — it's remarkably accurate."`,
          title: `Quote`,
          type: J.String,
        },
        onThDDH73ZYChange: { changes: `ThDDH73ZY`, type: J.ChangeHandler },
        lKwlq4oDD: { defaultValue: `Name`, title: `Name`, type: J.String },
        onlKwlq4oDDChange: { changes: `lKwlq4oDD`, type: J.ChangeHandler },
        T5IwIZRb1: { defaultValue: `Position`, title: `Position`, type: J.String },
        onT5IwIZRb1Change: { changes: `T5IwIZRb1`, type: J.ChangeHandler },
        AMuaoN0Mm: {
          defaultValue: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228)) /* {"name":"Highlight"} */`,
          title: `Fill`,
          type: J.Color,
        },
        REHxOoLlu: { title: `Link`, type: J.Link },
      }),
      K(
        sr,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Yn,
          ...P(st),
          ...P(Ve),
          ...P(at),
          ...P(He),
          ...P(Qe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (sr.loader = { load: (e, t) => (t.locale, Promise.allSettled([N(Ge, {}, t)])) }));
  });
function lr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ur,
  dr,
  fr,
  pr,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  xr = e(() => {
    (g(),
      F(),
      D(),
      r(),
      Le(),
      (ur = [`fTziBJY5i`, `E8poqczrU`]),
      (dr = `framer-Qe0Xv`),
      (fr = { E8poqczrU: `framer-v-12ldr9k`, fTziBJY5i: `framer-v-cak1i8` }),
      (pr = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (mr = (e, t) => `translateX(-50%) ${t}`),
      (hr = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (gr = { Active: `E8poqczrU`, Inactive: `fTziBJY5i` }),
      (_r = S.create(a)),
      (vr = ({ click: e, height: t, id: n, text: r, width: i, ...a }) => ({
        ...a,
        rhBduTb7M: e ?? a.rhBduTb7M,
        variant: gr[a.variant] ?? a.variant ?? `fTziBJY5i`,
        wBoEalRDh: r ?? a.wBoEalRDh ?? `Solo & Freelance`,
      })),
      (yr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (br = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W();
          ve();
          let {
              style: l,
              className: u,
              layoutId: d,
              variant: m,
              wBoEalRDh: g,
              rhBduTb7M: _,
              ...v
            } = vr(e),
            {
              baseVariant: y,
              classNames: b,
              clearLoadingGesture: x,
              gestureHandlers: C,
              gestureVariant: ee,
              isLoading: te,
              setGestureState: w,
              setVariant: T,
              variants: E,
            } = xe({
              cycleOrder: ur,
              defaultVariant: `fTziBJY5i`,
              ref: i,
              variant: m,
              variantClassNames: fr,
            }),
            D = yr(e, E),
            { activeVariantCallback: O, delay: re } = le(y),
            k = O(async (...e) => {
              if ((w({ isPressed: !1 }), _ && (await _(...e)) === !1)) return !1;
            }),
            ie = I(dr, Ie);
          return p(ne, {
            id: d ?? o,
            children: p(_r, {
              animate: E,
              initial: !1,
              children: p(hr, {
                value: pr,
                children: p(S.div, {
                  ...v,
                  ...C,
                  className: I(ie, `framer-cak1i8`, u, b),
                  "data-border": !0,
                  "data-framer-name": `Inactive`,
                  "data-highlight": !0,
                  layoutDependency: D,
                  layoutId: `fTziBJY5i`,
                  onTap: k,
                  ref: i,
                  style: {
                    "--border-bottom-width": `1px`,
                    "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                    "--border-left-width": `1px`,
                    "--border-right-width": `1px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    backgroundColor: `var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, rgb(255, 255, 255))`,
                    borderBottomLeftRadius: 1e3,
                    borderBottomRightRadius: 1e3,
                    borderTopLeftRadius: 1e3,
                    borderTopRightRadius: 1e3,
                    ...l,
                  },
                  variants: {
                    E8poqczrU: {
                      backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                    },
                  },
                  ...lr({ E8poqczrU: { "data-framer-name": `Active` } }, y, ee),
                  children: h(S.div, {
                    className: `framer-a8y6hp`,
                    layoutDependency: D,
                    layoutId: `dYJ6n3W4F`,
                    children: [
                      p(R, {
                        __fromCanvasComponent: !0,
                        children: p(a, {
                          children: p(S.p, {
                            className: `framer-styles-preset-lrgpxh`,
                            "data-styles-preset": `YYZDoACtF`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24)))`,
                            },
                            children: `Solo & Freelance`,
                          }),
                        }),
                        className: `framer-1wx34fg`,
                        "data-framer-name": `Text`,
                        fonts: [`Inter`],
                        layoutDependency: D,
                        layoutId: `dPNsggUJG`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                          opacity: 0.65,
                        },
                        text: g,
                        variants: {
                          E8poqczrU: {
                            "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                            opacity: 1,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...lr(
                          {
                            E8poqczrU: {
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-lrgpxh`,
                                  "data-styles-preset": `YYZDoACtF`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246)))`,
                                  },
                                  children: `Solo & Freelance`,
                                }),
                              }),
                            },
                          },
                          y,
                          ee
                        ),
                      }),
                      p(R, {
                        __fromCanvasComponent: !0,
                        children: p(a, {
                          children: p(S.p, {
                            className: `framer-styles-preset-lrgpxh`,
                            "data-styles-preset": `YYZDoACtF`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24)))`,
                            },
                            children: `Contact us`,
                          }),
                        }),
                        className: `framer-bazzsv`,
                        "data-framer-name": `Text`,
                        fonts: [`Inter`],
                        layoutDependency: D,
                        layoutId: `mlnqJ5kzK`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        transformTemplate: mr,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-Qe0Xv.framer-wa8ak5, .framer-Qe0Xv .framer-wa8ak5 { display: block; }`,
          `.framer-Qe0Xv.framer-cak1i8 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 12px 20px 12px 20px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-Qe0Xv .framer-a8y6hp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
          `.framer-Qe0Xv .framer-1wx34fg { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-Qe0Xv .framer-bazzsv { bottom: -24px; flex: none; height: auto; left: 50%; position: absolute; white-space: pre; width: auto; z-index: 1; }`,
          ...Be,
          `.framer-Qe0Xv[data-border="true"]::after, .framer-Qe0Xv [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-Qe0Xv`
      )),
      (br.displayName = `Built for - Tab Item`),
      (br.defaultProps = { height: 45, width: 156.5 }),
      O(br, {
        variant: {
          options: [`fTziBJY5i`, `E8poqczrU`],
          optionTitles: [`Inactive`, `Active`],
          title: `Variant`,
          type: J.Enum,
        },
        wBoEalRDh: {
          defaultValue: `Solo & Freelance`,
          displayTextArea: !1,
          title: `Text`,
          type: J.String,
        },
        onwBoEalRDhChange: { changes: `wBoEalRDh`, type: J.ChangeHandler },
        rhBduTb7M: { title: `Click`, type: J.EventHandler },
      }),
      K(
        br,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...P(He),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Sr(e) {
  let {
      backgroundColor: n = `#242424`,
      dotColor: r = `rgba(255,255,255,0.14)`,
      dotSize: a = 1.5,
      gap: o = 22,
      hoverRadius: s = 120,
      strength: c = 16,
      borderRadius: l = 12,
    } = e,
    d = _e(),
    f = t(null),
    m = t(null),
    h = t({ x: -9999, y: -9999, active: !1 }),
    g = t([]),
    _ = t(0),
    v = t(!1);
  return (
    i(() => {
      if (u === void 0) return;
      let e = m.current,
        t = f.current;
      if (!e || !t) return;
      let n = e.getContext(`2d`);
      if (!n) return;
      let i = 0,
        l = 0,
        p = Math.min(u.devicePixelRatio || 1, 2);
      function y() {
        let r = t.getBoundingClientRect();
        ((i = r.width),
          (l = r.height),
          (e.width = Math.max(1, Math.floor(i * p))),
          (e.height = Math.max(1, Math.floor(l * p))),
          (e.style.width = i + `px`),
          (e.style.height = l + `px`),
          n.setTransform(p, 0, 0, p, 0, 0));
        let a = [],
          s = ((i % o) + o / 2) % o,
          c = ((l % o) + o / 2) % o;
        for (let e = c; e <= l; e += o)
          for (let t = s; t <= i; t += o) a.push({ bx: t, by: e, x: t, y: e });
        g.current = a;
      }
      function b(e) {
        n.clearRect(0, 0, i, l);
        let t = h.current,
          o = 0;
        for (let i of g.current) {
          let l = i.bx,
            u = i.by;
          if (e && t.active) {
            let e = i.bx - t.x,
              n = i.by - t.y,
              r = Math.hypot(e, n);
            if (r < s && r > 0.001) {
              let t = 1 - r / s;
              ((l = i.bx + (e / r) * t * c), (u = i.by + (n / r) * t * c));
            }
          }
          (e
            ? ((i.x += (l - i.x) * 0.15),
              (i.y += (u - i.y) * 0.15),
              (o = Math.max(o, Math.abs(l - i.x) + Math.abs(u - i.y))))
            : ((i.x = l), (i.y = u)),
            n.beginPath(),
            n.arc(i.x, i.y, a, 0, Math.PI * 2),
            (n.fillStyle = r),
            n.fill());
        }
        return o;
      }
      function x() {
        let e = b(!0);
        h.current.active || e > 0.05
          ? (_.current = requestAnimationFrame(x))
          : ((v.current = !1), b(!1));
      }
      function S() {
        v.current || ((v.current = !0), (_.current = requestAnimationFrame(x)));
      }
      (y(), b(!1));
      let C = new ResizeObserver(() => {
        (y(), v.current || b(!1));
      });
      C.observe(t);
      function ee(e) {
        let n = t.getBoundingClientRect(),
          r = e.clientX - n.left,
          i = e.clientY - n.top,
          a = r >= 0 && r <= n.width && i >= 0 && i <= n.height;
        ((h.current.x = r),
          (h.current.y = i),
          (a || h.current.active) && ((h.current.active = a), S()));
      }
      return (
        d || u.addEventListener(`mousemove`, ee),
        () => {
          (C.disconnect(),
            d || u.removeEventListener(`mousemove`, ee),
            cancelAnimationFrame(_.current),
            (v.current = !1));
        }
      );
    }, [r, a, o, s, c, d]),
    p(`div`, {
      ref: f,
      style: {
        ...e.style,
        position: `relative`,
        overflow: `hidden`,
        background: n,
        borderRadius: l,
        width: `100%`,
        height: `100%`,
      },
      children: p(`canvas`, {
        ref: m,
        style: { position: `absolute`, inset: 0, pointerEvents: `none` },
      }),
    })
  );
}
var Cr = e(() => {
  (x(),
    g(),
    F(),
    r(),
    O(Sr, {
      backgroundColor: { type: J.Color, title: `Background`, defaultValue: `#242424` },
      dotColor: { type: J.Color, title: `Dot Color`, defaultValue: `rgba(255,255,255,0.14)` },
      dotSize: {
        type: J.Number,
        title: `Dot Size`,
        defaultValue: 1.5,
        min: 0.5,
        max: 6,
        step: 0.1,
        unit: `px`,
      },
      gap: {
        type: J.Number,
        title: `Spacing`,
        defaultValue: 22,
        min: 8,
        max: 60,
        step: 1,
        unit: `px`,
      },
      hoverRadius: {
        type: J.Number,
        title: `Hover Radius`,
        defaultValue: 120,
        min: 20,
        max: 320,
        step: 1,
        unit: `px`,
      },
      strength: {
        type: J.Number,
        title: `Motion Strength`,
        defaultValue: 16,
        min: 0,
        max: 60,
        step: 1,
        unit: `px`,
      },
      borderRadius: {
        type: J.Number,
        title: `Corner Radius`,
        defaultValue: 12,
        min: 0,
        max: 48,
        step: 1,
        unit: `px`,
      },
    }));
});
function wr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Tr,
  Er,
  Dr,
  Or,
  kr,
  Ar,
  jr,
  Mr,
  Nr,
  Pr,
  Fr,
  Ir,
  Lr,
  Rr,
  zr,
  Br,
  Vr,
  Hr,
  Ur,
  Wr,
  Gr,
  Kr = e(() => {
    (g(),
      F(),
      D(),
      r(),
      Cr(),
      ut(),
      pt(),
      Ke(),
      Le(),
      (Tr = ae(j(R))),
      (Er = V(Sr)),
      (Dr = ae(j(S.div))),
      (Or = [`eWyi3ZffK`, `LmlklUNEi`]),
      (kr = `framer-cpyHX`),
      (Ar = { eWyi3ZffK: `framer-v-rlxoim`, LmlklUNEi: `framer-v-egb61o` }),
      (jr = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Mr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0.1, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` },
        x: 0,
        y: 0,
      }),
      (Nr = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 5,
        y: 0,
      }),
      (Pr = { delay: 0.2, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (Fr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Pr,
        x: 0,
        y: 0,
      }),
      (Ir = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0.3, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` },
        x: 0,
        y: 0,
      }),
      (Lr = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Rr = {
        opacity: 0.75,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Pr,
        x: 0,
        y: 0,
      }),
      (zr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0.5, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` },
        x: 0,
        y: 0,
      }),
      (Br = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (Vr = { Desktop: `eWyi3ZffK`, Tablet: `LmlklUNEi` }),
      (Hr = S.create(a)),
      (Ur = ({
        heading: e,
        height: t,
        id: n,
        image: r,
        label: i,
        logo: a,
        nameTitle: o,
        paragraph: s,
        testimonial: c,
        width: l,
        ...u
      }) => ({
        ...u,
        a2r9ZMAog:
          s ?? u.a2r9ZMAog ?? `Track every deduction. Close the year in minutes, not weeks.`,
        H1nZPfyEU:
          c ??
          u.H1nZPfyEU ??
          `"PayFlow helped Tom Nakamura save 6 hours a month on expense admin — on the free plan."`,
        If5uivmKN: r ?? u.If5uivmKN,
        Pl8d1Exan: a ??
          u.Pl8d1Exan ?? {
            pixelHeight: 227,
            pixelWidth: 973,
            src: `https://framerusercontent.com/images/7VNnfZbxkxfmAiqpuGM0RFf36Q.png?width=973&height=227`,
            srcSet: `https://framerusercontent.com/images/7VNnfZbxkxfmAiqpuGM0RFf36Q.png?scale-down-to=512&width=973&height=227 512w,https://framerusercontent.com/images/7VNnfZbxkxfmAiqpuGM0RFf36Q.png?width=973&height=227 973w`,
          },
        tcwSeGX2H: i ?? u.tcwSeGX2H ?? `Solo & Freelance`,
        u2PBGjK5y: o ?? u.u2PBGjK5y ?? `Name & Title`,
        variant: Vr[u.variant] ?? u.variant ?? `eWyi3ZffK`,
        xQNzA2dkx: e ?? u.xQNzA2dkx ?? `Your finances, finally organized`,
      })),
      (Wr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Gr = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W(),
            l = ve(),
            {
              style: u,
              className: d,
              layoutId: m,
              variant: g,
              tcwSeGX2H: _,
              xQNzA2dkx: v,
              a2r9ZMAog: y,
              If5uivmKN: b,
              Pl8d1Exan: x,
              H1nZPfyEU: C,
              u2PBGjK5y: ee,
              ...te
            } = Ur(e),
            {
              baseVariant: w,
              classNames: T,
              clearLoadingGesture: E,
              gestureHandlers: D,
              gestureVariant: O,
              isLoading: re,
              setGestureState: k,
              setVariant: ie,
              variants: j,
            } = xe({
              cycleOrder: Or,
              defaultVariant: `eWyi3ZffK`,
              ref: i,
              variant: g,
              variantClassNames: Ar,
            }),
            M = Wr(e, j),
            N = I(kr, Ie, dt, gt, X);
          return p(ne, {
            id: m ?? o,
            children: p(Hr, {
              animate: j,
              initial: !1,
              children: p(Br, {
                value: jr,
                children: h(S.div, {
                  ...te,
                  ...D,
                  className: I(N, `framer-rlxoim`, d, T),
                  "data-framer-name": `Desktop`,
                  layoutDependency: M,
                  layoutId: `eWyi3ZffK`,
                  ref: i,
                  style: { ...u },
                  ...wr({ LmlklUNEi: { "data-framer-name": `Tablet` } }, w, O),
                  children: [
                    h(S.div, {
                      className: `framer-jvgah5`,
                      "data-framer-name": `Content Card`,
                      layoutDependency: M,
                      layoutId: `IozgbzeUd`,
                      style: {
                        backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(241, 242, 237))`,
                        borderBottomLeftRadius: 12,
                        borderBottomRightRadius: 12,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 12,
                      },
                      children: [
                        h(S.div, {
                          className: `framer-ewks8p`,
                          "data-framer-name": `Text Container`,
                          layoutDependency: M,
                          layoutId: `fFEPpOum7`,
                          children: [
                            h(S.div, {
                              className: `framer-xa4rss`,
                              "data-framer-name": `Title Wrapper`,
                              layoutDependency: M,
                              layoutId: `b7jqY_B5L`,
                              children: [
                                p(Tr, {
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __smartComponentFX: !0,
                                  __targetOpacity: 1,
                                  animate: Mr,
                                  children: p(a, {
                                    children: p(S.p, {
                                      className: `framer-styles-preset-lrgpxh`,
                                      "data-styles-preset": `YYZDoACtF`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `left`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                      },
                                      children: `Solo & Freelance`,
                                    }),
                                  }),
                                  className: `framer-1kyufx4`,
                                  "data-framer-appear-id": `1kyufx4`,
                                  "data-framer-name": `Label`,
                                  fonts: [`Inter`],
                                  initial: Nr,
                                  layoutDependency: M,
                                  layoutId: `UGTT_ngyl`,
                                  optimized: !0,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: _,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                p(Tr, {
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __smartComponentFX: !0,
                                  __targetOpacity: 1,
                                  animate: Fr,
                                  children: p(a, {
                                    children: p(S.h3, {
                                      className: `framer-styles-preset-5rsbti`,
                                      "data-styles-preset": `bFWi8RvY9`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `left`,
                                        "--framer-text-color": `var(--extracted-a0htzi, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                      },
                                      children: `Your finances, finally organized`,
                                    }),
                                  }),
                                  className: `framer-1mqsege`,
                                  "data-framer-appear-id": `1mqsege`,
                                  "data-framer-name": `Heading`,
                                  fonts: [`Inter`],
                                  initial: Nr,
                                  layoutDependency: M,
                                  layoutId: `pTsxE9Ede`,
                                  optimized: !0,
                                  style: {
                                    "--extracted-a0htzi": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: v,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            p(Tr, {
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __smartComponentFX: !0,
                              __targetOpacity: 1,
                              animate: Ir,
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-z9blpo`,
                                  "data-styles-preset": `DEBNUzKsl`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                  },
                                  children: `Track every deduction. Close the year in minutes, not weeks.`,
                                }),
                              }),
                              className: `framer-1buz5r3`,
                              "data-framer-appear-id": `1buz5r3`,
                              "data-framer-name": `Paragraph`,
                              fonts: [`Inter`],
                              initial: Nr,
                              layoutDependency: M,
                              layoutId: `SfNAJwCqp`,
                              optimized: !0,
                              style: {
                                "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: y,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        p(q, {
                          background: {
                            alt: `Smiling woman on a brown couch working on her laptop.`,
                            fit: `fill`,
                            intrinsicHeight: 482,
                            intrinsicWidth: 374,
                            loading: B(
                              (l?.y || 0) +
                                (0 + ((l?.height || 480) - 0 - ((l?.height || 480) - 0) * 1) / 2) +
                                (8 +
                                  (((l?.height || 480) - 0) * 1 -
                                    16 -
                                    (((l?.height || 480) - 0) * 1 - 16) * 1) /
                                    2)
                            ),
                            pixelHeight: 482,
                            pixelWidth: 374,
                            sizes: `max((max((${l?.width || `100vw`} - 12px) / 1.4, 1px) - 16px) / 2, 1px)`,
                            ...Lr(b),
                          },
                          className: `framer-oidgel`,
                          layoutDependency: M,
                          layoutId: `DBZCLzUUR`,
                          style: {
                            borderBottomLeftRadius: 8,
                            borderBottomRightRadius: 8,
                            borderTopLeftRadius: 8,
                            borderTopRightRadius: 8,
                          },
                          ...wr(
                            {
                              LmlklUNEi: {
                                background: {
                                  alt: `Smiling woman on a brown couch working on her laptop.`,
                                  fit: `fill`,
                                  intrinsicHeight: 482,
                                  intrinsicWidth: 374,
                                  loading: B(
                                    (l?.y || 0) +
                                      0 +
                                      (((l?.height || 815.5) - 0 - 1021.4) / 2 + 0 + 0) +
                                      8 +
                                      325.4
                                  ),
                                  pixelHeight: 482,
                                  pixelWidth: 374,
                                  sizes: `calc(${l?.width || `100vw`} - 16px)`,
                                  ...Lr(b),
                                },
                              },
                            },
                            w,
                            O
                          ),
                        }),
                      ],
                    }),
                    h(S.div, {
                      className: `framer-1agyiz7`,
                      "data-framer-name": `Testimonial Card`,
                      layoutDependency: M,
                      layoutId: `B6UMHcPMK`,
                      style: {
                        backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        borderBottomLeftRadius: 12,
                        borderBottomRightRadius: 12,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 12,
                      },
                      children: [
                        p(G, {
                          children: p(A, {
                            className: `framer-135gw1v-container`,
                            "data-code-component-plugin-id": `api`,
                            "data-framer-name": `Dot Background`,
                            isAuthoredByUser: !0,
                            layoutDependency: M,
                            layoutId: `QyGfWWNI_-container`,
                            name: `Dot Background`,
                            nodeId: `QyGfWWNI_`,
                            rendersWithMotion: !0,
                            scopeId: `nSdQvQZI6`,
                            style: { opacity: 0.55 },
                            children: p(Sr, {
                              backgroundColor: `rgba(0, 0, 0, 0)`,
                              borderRadius: 0,
                              dotColor: `rgba(255, 255, 255, 0.12)`,
                              dotSize: 1.5,
                              gap: 20,
                              height: `100%`,
                              hoverRadius: 130,
                              id: `QyGfWWNI_`,
                              layoutId: `QyGfWWNI_`,
                              name: `Dot Background`,
                              strength: 14,
                              style: { height: `100%`, width: `100%` },
                              width: `100%`,
                            }),
                          }),
                        }),
                        p(Dr, {
                          __perspectiveFX: !1,
                          __smartComponentFX: !0,
                          __targetOpacity: 0.75,
                          animate: Rr,
                          className: `framer-w5myxc`,
                          "data-framer-appear-id": `w5myxc`,
                          "data-framer-name": `Client Logo`,
                          initial: Nr,
                          layoutDependency: M,
                          layoutId: `uETpj2n6P`,
                          optimized: !0,
                          style: {
                            filter: `brightness(0) contrast(2) invert(1)`,
                            opacity: 0.75,
                            WebkitFilter: `brightness(0) contrast(2) invert(1)`,
                          },
                          children: p(q, {
                            background: {
                              alt: `Thirdogo text logo.`,
                              fit: `fit`,
                              loading: B(
                                (l?.y || 0) +
                                  (0 +
                                    ((l?.height || 480) - 0 - ((l?.height || 480) - 0) * 1) / 2) +
                                  28 +
                                  (0 + ((((l?.height || 480) - 0) * 1 - 56 - 280) / 1) * 0) +
                                  0
                              ),
                              pixelHeight: 227,
                              pixelWidth: 973,
                              sizes: `111.4449px`,
                              ...Lr(x),
                              positionX: `center`,
                              positionY: `center`,
                            },
                            className: `framer-1bgwyhh`,
                            "data-framer-name": `Logo`,
                            fitImageDimension: `width`,
                            layoutDependency: M,
                            layoutId: `mBfTDAf5y`,
                            ...wr(
                              {
                                LmlklUNEi: {
                                  background: {
                                    alt: `Thirdogo text logo.`,
                                    fit: `fit`,
                                    loading: B(
                                      (l?.y || 0) +
                                        0 +
                                        (((l?.height || 815.5) - 0 - 1021.4) / 2 + 641.4 + 12) +
                                        24 +
                                        0 +
                                        0
                                    ),
                                    pixelHeight: 227,
                                    pixelWidth: 973,
                                    sizes: `111.4449px`,
                                    ...Lr(x),
                                    positionX: `center`,
                                    positionY: `center`,
                                  },
                                },
                              },
                              w,
                              O
                            ),
                          }),
                        }),
                        h(S.div, {
                          className: `framer-13wblj`,
                          "data-framer-name": `Quote Block`,
                          layoutDependency: M,
                          layoutId: `Q6D9pPxRA`,
                          children: [
                            p(Tr, {
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __smartComponentFX: !0,
                              __targetOpacity: 1,
                              animate: Ir,
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-z9blpo`,
                                  "data-styles-preset": `DEBNUzKsl`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)))`,
                                  },
                                  children: `"PayFlow helped Tom Nakamura save 6 hours a month on expense admin — on the free plan."`,
                                }),
                              }),
                              className: `framer-1msf9cz`,
                              "data-framer-appear-id": `1msf9cz`,
                              "data-framer-name": `Quote Text`,
                              fonts: [`Inter`],
                              initial: Nr,
                              layoutDependency: M,
                              layoutId: `Dxm31zFMQ`,
                              optimized: !0,
                              style: {
                                "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: C,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            p(Tr, {
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __smartComponentFX: !0,
                              __targetOpacity: 1,
                              animate: zr,
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-s9koru`,
                                  "data-styles-preset": `DgFpGq9YU`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                  },
                                  children: `Track every deduction. Close the year in minutes, not weeks.`,
                                }),
                              }),
                              className: `framer-16ml88j`,
                              "data-framer-appear-id": `16ml88j`,
                              "data-framer-name": `Name & Title`,
                              fonts: [`Inter`],
                              initial: Nr,
                              layoutDependency: M,
                              layoutId: `WB_LMfDrk`,
                              optimized: !0,
                              style: {
                                "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: ee,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-cpyHX.framer-1q8ehuo, .framer-cpyHX .framer-1q8ehuo { display: block; }`,
          `.framer-cpyHX.framer-rlxoim { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: 480px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1080px; }`,
          `.framer-cpyHX .framer-jvgah5 { align-content: center; align-items: center; display: flex; flex: 2.5 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 8px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-cpyHX .framer-ewks8p { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 20px; position: relative; width: 1px; }`,
          `.framer-cpyHX .framer-xa4rss { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 95%; }`,
          `.framer-cpyHX .framer-1kyufx4, .framer-cpyHX .framer-1mqsege, .framer-cpyHX .framer-1msf9cz, .framer-cpyHX .framer-16ml88j { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-cpyHX .framer-1buz5r3 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 95%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-cpyHX .framer-oidgel { flex: 1 0 0px; height: 100%; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-cpyHX .framer-1agyiz7 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 28px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-cpyHX .framer-135gw1v-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }`,
          `.framer-cpyHX .framer-w5myxc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 26px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-cpyHX .framer-1bgwyhh { flex: none; height: 100%; overflow: hidden; position: relative; width: auto; will-change: var(--framer-will-change-filter-override, filter); }`,
          `.framer-cpyHX .framer-13wblj { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-cpyHX.framer-v-egb61o.framer-rlxoim { flex-direction: column; height: min-content; width: 328px; }`,
          `.framer-cpyHX.framer-v-egb61o .framer-jvgah5 { flex: none; flex-direction: column; height: min-content; width: 100%; }`,
          `.framer-cpyHX.framer-v-egb61o .framer-ewks8p { flex: none; gap: 9px; height: min-content; justify-content: flex-start; padding: 16px; width: 100%; }`,
          `.framer-cpyHX.framer-v-egb61o .framer-1buz5r3, .framer-cpyHX.framer-v-egb61o .framer-16ml88j { width: 90%; }`,
          `.framer-cpyHX.framer-v-egb61o .framer-oidgel { aspect-ratio: 1.04 / 1; flex: none; height: auto; max-height: 400px; width: 100%; }`,
          `.framer-cpyHX.framer-v-egb61o .framer-1agyiz7 { flex: none; gap: 40px; height: min-content; justify-content: center; padding: 24px; width: 100%; }`,
          ...Be,
          ...ct,
          ...mt,
          ...Je,
        ],
        `framer-cpyHX`
      )),
      (Gr.displayName = `Built for - content`),
      (Gr.defaultProps = { height: 480, width: 1080 }),
      O(Gr, {
        variant: {
          options: [`eWyi3ZffK`, `LmlklUNEi`],
          optionTitles: [`Desktop`, `Tablet`],
          title: `Variant`,
          type: J.Enum,
        },
        tcwSeGX2H: {
          defaultValue: `Solo & Freelance`,
          displayTextArea: !1,
          title: `Label`,
          type: J.String,
        },
        ontcwSeGX2HChange: { changes: `tcwSeGX2H`, type: J.ChangeHandler },
        xQNzA2dkx: {
          defaultValue: `Your finances, finally organized`,
          displayTextArea: !1,
          title: `Heading`,
          type: J.String,
        },
        onxQNzA2dkxChange: { changes: `xQNzA2dkx`, type: J.ChangeHandler },
        a2r9ZMAog: {
          defaultValue: `Track every deduction. Close the year in minutes, not weeks.`,
          displayTextArea: !1,
          title: `Paragraph`,
          type: J.String,
        },
        ona2r9ZMAogChange: { changes: `a2r9ZMAog`, type: J.ChangeHandler },
        If5uivmKN: { title: `Image`, type: J.ResponsiveImage },
        Pl8d1Exan: {
          __defaultAssetReference: `data:framer/asset-reference,7VNnfZbxkxfmAiqpuGM0RFf36Q.png?originalFilename=Thirdogo.png&width=973&height=227`,
          title: `Logo`,
          type: J.ResponsiveImage,
        },
        H1nZPfyEU: {
          defaultValue: `"PayFlow helped Tom Nakamura save 6 hours a month on expense admin — on the free plan."`,
          displayTextArea: !1,
          title: `Testimonial`,
          type: J.String,
        },
        onH1nZPfyEUChange: { changes: `H1nZPfyEU`, type: J.ChangeHandler },
        u2PBGjK5y: {
          defaultValue: `Name & Title`,
          displayTextArea: !1,
          title: `Name & Title`,
          type: J.String,
        },
        onu2PBGjK5yChange: { changes: `u2PBGjK5y`, type: J.ChangeHandler },
      }),
      K(
        Gr,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Er,
          ...P(He),
          ...P(st),
          ...P(ht),
          ...P(Qe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function qr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Jr,
  Yr,
  Xr,
  Zr,
  Qr,
  $r,
  Z,
  ei,
  ti,
  ni,
  ri,
  ii,
  ai,
  oi,
  si = e(() => {
    (g(),
      F(),
      D(),
      r(),
      Le(),
      xr(),
      Kr(),
      (Jr = V(br)),
      (Yr = V(Gr)),
      (Xr = [`x5oOyG0kV`, `kiIiBlN8x`, `VVha7wJsz`, `VT1b3DzpA`, `SNxw4kPn7`, `cK9YbMd1n`]),
      (Zr = `framer-LnJg7`),
      (Qr = {
        cK9YbMd1n: `framer-v-1e9ofop`,
        kiIiBlN8x: `framer-v-13r83jn`,
        SNxw4kPn7: `framer-v-d6kfqc`,
        VT1b3DzpA: `framer-v-1b19p6d`,
        VVha7wJsz: `framer-v-1mburt5`,
        x5oOyG0kV: `framer-v-1i7fqem`,
      }),
      ($r = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (ei = (e, t) => {
        if (!(!e || typeof e != `object`)) return { ...e, alt: t };
      }),
      (ti = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (ni = {
        "Desktop 1": `x5oOyG0kV`,
        "Desktop 2": `kiIiBlN8x`,
        "Desktop 3": `VVha7wJsz`,
        "Tablet 1": `VT1b3DzpA`,
        "Tablet 2": `SNxw4kPn7`,
        "Tablet 3": `cK9YbMd1n`,
      }),
      (ri = S.create(a)),
      (ii = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: ni[r.variant] ?? r.variant ?? `x5oOyG0kV`,
      })),
      (ai = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (oi = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W(),
            l = ve(),
            { style: u, className: d, layoutId: m, variant: g, ..._ } = ii(e),
            {
              baseVariant: v,
              classNames: y,
              clearLoadingGesture: b,
              gestureHandlers: x,
              gestureVariant: C,
              isLoading: ee,
              setGestureState: te,
              setVariant: w,
              variants: T,
            } = xe({
              cycleOrder: Xr,
              defaultVariant: `x5oOyG0kV`,
              ref: i,
              variant: g,
              variantClassNames: Qr,
            }),
            E = ai(e, T),
            { activeVariantCallback: D, delay: O } = le(v),
            re = D(async (...e) => {
              w(`x5oOyG0kV`);
            }),
            k = D(async (...e) => {
              w(`VT1b3DzpA`);
            }),
            ie = D(async (...e) => {
              w(`kiIiBlN8x`);
            }),
            j = D(async (...e) => {
              w(`SNxw4kPn7`);
            }),
            M = D(async (...e) => {
              w(`VVha7wJsz`);
            }),
            N = D(async (...e) => {
              w(`cK9YbMd1n`);
            }),
            P = I(Zr, Ie),
            F = () => ![`VT1b3DzpA`, `SNxw4kPn7`, `cK9YbMd1n`].includes(v),
            L = () => ![`kiIiBlN8x`, `VVha7wJsz`, `SNxw4kPn7`, `cK9YbMd1n`].includes(v),
            ae = () => !![`kiIiBlN8x`, `SNxw4kPn7`].includes(v),
            oe = () => !![`VVha7wJsz`, `cK9YbMd1n`].includes(v);
          return p(ne, {
            id: m ?? o,
            children: p(ri, {
              animate: T,
              initial: !1,
              children: p(ti, {
                value: $r,
                children: h(S.div, {
                  ..._,
                  ...x,
                  className: I(P, `framer-1i7fqem`, d, y),
                  "data-framer-name": `Desktop 1`,
                  layoutDependency: E,
                  layoutId: `x5oOyG0kV`,
                  ref: i,
                  style: { ...u },
                  ...qr(
                    {
                      cK9YbMd1n: { "data-framer-name": `Tablet 3` },
                      kiIiBlN8x: { "data-framer-name": `Desktop 2` },
                      SNxw4kPn7: { "data-framer-name": `Tablet 2` },
                      VT1b3DzpA: { "data-framer-name": `Tablet 1` },
                      VVha7wJsz: { "data-framer-name": `Desktop 3` },
                    },
                    v,
                    C
                  ),
                  children: [
                    h(S.div, {
                      className: `framer-e66gg0`,
                      "data-framer-name": `Tab Menu`,
                      layoutDependency: E,
                      layoutId: `N1TyJLvA_`,
                      children: [
                        h(S.div, {
                          className: `framer-1a3826i`,
                          "data-framer-name": `Tab Menu`,
                          layoutDependency: E,
                          layoutId: `oPrPDzo_5`,
                          children: [
                            p(G, {
                              height: 45,
                              y:
                                (l?.y || 0) +
                                0 +
                                (((l?.height || 557) - 0 - 557) / 2 + 0 + 0) +
                                0 +
                                0 +
                                0,
                              ...qr(
                                {
                                  cK9YbMd1n: { y: void 0 },
                                  SNxw4kPn7: { y: void 0 },
                                  VT1b3DzpA: { y: void 0 },
                                },
                                v,
                                C
                              ),
                              children: p(A, {
                                className: `framer-14qgiyd-container`,
                                layoutDependency: E,
                                layoutId: `N745Le2qM-container`,
                                nodeId: `N745Le2qM`,
                                rendersWithMotion: !0,
                                scopeId: `E6fxk_bFw`,
                                children: p(br, {
                                  height: `100%`,
                                  id: `N745Le2qM`,
                                  layoutId: `N745Le2qM`,
                                  variant: Z(`E8poqczrU`),
                                  wBoEalRDh: `Solo & Freelance`,
                                  width: `100%`,
                                  ...qr(
                                    {
                                      cK9YbMd1n: { rhBduTb7M: k, variant: Z(`fTziBJY5i`) },
                                      kiIiBlN8x: { rhBduTb7M: re, variant: Z(`fTziBJY5i`) },
                                      SNxw4kPn7: { rhBduTb7M: k, variant: Z(`fTziBJY5i`) },
                                      VVha7wJsz: { rhBduTb7M: re, variant: Z(`fTziBJY5i`) },
                                    },
                                    v,
                                    C
                                  ),
                                }),
                              }),
                            }),
                            p(G, {
                              height: 45,
                              y:
                                (l?.y || 0) +
                                0 +
                                (((l?.height || 557) - 0 - 557) / 2 + 0 + 0) +
                                0 +
                                0 +
                                0,
                              ...qr(
                                {
                                  cK9YbMd1n: { y: void 0 },
                                  SNxw4kPn7: { y: void 0 },
                                  VT1b3DzpA: { y: void 0 },
                                },
                                v,
                                C
                              ),
                              children: p(A, {
                                className: `framer-1grg3a1-container`,
                                layoutDependency: E,
                                layoutId: `X419g5iLh-container`,
                                nodeId: `X419g5iLh`,
                                rendersWithMotion: !0,
                                scopeId: `E6fxk_bFw`,
                                children: p(br, {
                                  height: `100%`,
                                  id: `X419g5iLh`,
                                  layoutId: `X419g5iLh`,
                                  rhBduTb7M: ie,
                                  variant: Z(`fTziBJY5i`),
                                  wBoEalRDh: `Growth Stage`,
                                  width: `100%`,
                                  ...qr(
                                    {
                                      cK9YbMd1n: { rhBduTb7M: j },
                                      kiIiBlN8x: { rhBduTb7M: void 0, variant: Z(`E8poqczrU`) },
                                      SNxw4kPn7: { rhBduTb7M: void 0, variant: Z(`E8poqczrU`) },
                                      VT1b3DzpA: { rhBduTb7M: j },
                                    },
                                    v,
                                    C
                                  ),
                                }),
                              }),
                            }),
                            p(G, {
                              height: 45,
                              y:
                                (l?.y || 0) +
                                0 +
                                (((l?.height || 557) - 0 - 557) / 2 + 0 + 0) +
                                0 +
                                0 +
                                0,
                              ...qr(
                                {
                                  cK9YbMd1n: { y: void 0 },
                                  SNxw4kPn7: { y: void 0 },
                                  VT1b3DzpA: { y: void 0 },
                                },
                                v,
                                C
                              ),
                              children: p(A, {
                                className: `framer-sg0lli-container`,
                                layoutDependency: E,
                                layoutId: `Y_9EMpHE7-container`,
                                nodeId: `Y_9EMpHE7`,
                                rendersWithMotion: !0,
                                scopeId: `E6fxk_bFw`,
                                children: p(br, {
                                  height: `100%`,
                                  id: `Y_9EMpHE7`,
                                  layoutId: `Y_9EMpHE7`,
                                  rhBduTb7M: M,
                                  variant: Z(`fTziBJY5i`),
                                  wBoEalRDh: `Enterprise`,
                                  width: `100%`,
                                  ...qr(
                                    {
                                      cK9YbMd1n: { rhBduTb7M: void 0, variant: Z(`E8poqczrU`) },
                                      SNxw4kPn7: { rhBduTb7M: N },
                                      VT1b3DzpA: { rhBduTb7M: N },
                                      VVha7wJsz: { rhBduTb7M: void 0, variant: Z(`E8poqczrU`) },
                                    },
                                    v,
                                    C
                                  ),
                                }),
                              }),
                            }),
                          ],
                        }),
                        F() &&
                          h(S.div, {
                            className: `framer-1sxsg1h`,
                            "data-framer-name": `Progress Bar`,
                            layoutDependency: E,
                            layoutId: `iuCn5u01X`,
                            children: [
                              h(S.div, {
                                className: `framer-11sgxu1`,
                                "data-framer-name": `Progress Track`,
                                layoutDependency: E,
                                layoutId: `fnvL9XzIH`,
                                style: {
                                  borderBottomLeftRadius: 100,
                                  borderBottomRightRadius: 100,
                                  borderTopLeftRadius: 100,
                                  borderTopRightRadius: 100,
                                },
                                children: [
                                  p(S.div, {
                                    className: `framer-144soz3`,
                                    "data-framer-name": `Fill`,
                                    layoutDependency: E,
                                    layoutId: `uR7tR1APX`,
                                    style: {
                                      backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                  }),
                                  p(S.div, {
                                    className: `framer-181dvtp`,
                                    "data-framer-name": `Background`,
                                    layoutDependency: E,
                                    layoutId: `QEjr_EW5X`,
                                    style: {
                                      backgroundColor: `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                                    },
                                  }),
                                ],
                              }),
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: p(S.p, {
                                    className: `framer-styles-preset-lrgpxh`,
                                    "data-styles-preset": `YYZDoACtF`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                    },
                                    children: `1/3`,
                                  }),
                                }),
                                className: `framer-19bj3fd`,
                                "data-framer-name": `Step Index`,
                                fonts: [`Inter`],
                                layoutDependency: E,
                                layoutId: `Np4hHEq2R`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                                ...qr(
                                  {
                                    kiIiBlN8x: {
                                      children: p(a, {
                                        children: p(S.p, {
                                          className: `framer-styles-preset-lrgpxh`,
                                          "data-styles-preset": `YYZDoACtF`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                          },
                                          children: `2/3`,
                                        }),
                                      }),
                                    },
                                    VVha7wJsz: {
                                      children: p(a, {
                                        children: p(S.p, {
                                          className: `framer-styles-preset-lrgpxh`,
                                          "data-styles-preset": `YYZDoACtF`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                          },
                                          children: `3/3`,
                                        }),
                                      }),
                                    },
                                  },
                                  v,
                                  C
                                ),
                              }),
                            ],
                          }),
                      ],
                    }),
                    h(S.div, {
                      className: `framer-1mtvauh`,
                      "data-framer-name": `Tab Content`,
                      layoutDependency: E,
                      layoutId: `zRjOpDcbJ`,
                      children: [
                        L() &&
                          p(G, {
                            height: 480,
                            width: l?.width || `100vw`,
                            y:
                              (l?.y || 0) +
                              0 +
                              (((l?.height || 557) - 0 - 557) / 2 + 45 + 32) +
                              0 +
                              0,
                            ...qr({ VT1b3DzpA: { y: void 0 } }, v, C),
                            children: p(A, {
                              className: `framer-10lqq3n-container`,
                              layoutDependency: E,
                              layoutId: `KTY86v_1e-container`,
                              nodeId: `KTY86v_1e`,
                              rendersWithMotion: !0,
                              scopeId: `E6fxk_bFw`,
                              children: p(Gr, {
                                a2r9ZMAog: `Track every deduction. Close the year in minutes, not weeks.`,
                                H1nZPfyEU: `"As a solo consultant, tax season used to be a nightmare. Payflow's automatic categorization saved me 20+ hours this year. Worth every penny."`,
                                height: `100%`,
                                id: `KTY86v_1e`,
                                If5uivmKN: ei(
                                  {
                                    pixelHeight: 1366,
                                    pixelWidth: 1256,
                                    src: `../../assets/images/VP4n0N3HEflTYvIgEmpU43TdyJs.jpg?width=1256&height=1366`,
                                    srcSet: `../../assets/images/VP4n0N3HEflTYvIgEmpU43TdyJs.jpg 941w,../../assets/images/VP4n0N3HEflTYvIgEmpU43TdyJs.jpg?width=1256&height=1366 1256w`,
                                  },
                                  `A smiling woman wearing glasses and a denim jacket working on a silver laptop while sitting on a comfortable black leather seat.`
                                ),
                                layoutId: `KTY86v_1e`,
                                Pl8d1Exan: ei(
                                  {
                                    pixelHeight: 99,
                                    pixelWidth: 381,
                                    src: `../../assets/images/XiideQNkQlTF7RTg32MWJfJYYzM.png`,
                                  },
                                  `Secondogo Logo`
                                ),
                                style: { height: `100%`, width: `100%` },
                                tcwSeGX2H: `Solo & Freelance`,
                                u2PBGjK5y: `Tom Reyes - Founder`,
                                variant: Z(`eWyi3ZffK`),
                                width: `100%`,
                                xQNzA2dkx: `Your finances, finally organized`,
                                ...qr(
                                  {
                                    VT1b3DzpA: {
                                      style: { width: `100%` },
                                      variant: Z(`LmlklUNEi`),
                                    },
                                  },
                                  v,
                                  C
                                ),
                              }),
                            }),
                          }),
                        ae() &&
                          p(G, {
                            ...qr(
                              {
                                kiIiBlN8x: {
                                  height: 480,
                                  width: l?.width || `100vw`,
                                  y:
                                    (l?.y || 0) +
                                    0 +
                                    (((l?.height || 557) - 0 - 557) / 2 + 45 + 32) +
                                    0 +
                                    0,
                                },
                                SNxw4kPn7: { height: 480, width: l?.width || `100vw` },
                              },
                              v,
                              C
                            ),
                            children: p(A, {
                              className: `framer-5expzt-container`,
                              layoutDependency: E,
                              layoutId: `NQjxRVZGY-container`,
                              nodeId: `NQjxRVZGY`,
                              rendersWithMotion: !0,
                              scopeId: `E6fxk_bFw`,
                              children: p(Gr, {
                                a2r9ZMAog: `Multi-level approval flows that enforce your policy — automatically, without micromanagement.`,
                                H1nZPfyEU: `"We went from a chaotic email approval chain to a system that just works. My team submits expenses in seconds and I only review what actually needs my attention."`,
                                height: `100%`,
                                id: `NQjxRVZGY`,
                                If5uivmKN: ei(
                                  {
                                    pixelHeight: 5464,
                                    pixelWidth: 8192,
                                    src: `https://framerusercontent.com/images/iKpvJMIZX1gNUN2z9Psp3FJbsBs.jpg?width=8192&height=5464`,
                                    srcSet: `https://framerusercontent.com/images/iKpvJMIZX1gNUN2z9Psp3FJbsBs.jpg?scale-down-to=512&width=8192&height=5464 512w,https://framerusercontent.com/images/iKpvJMIZX1gNUN2z9Psp3FJbsBs.jpg?scale-down-to=1024&width=8192&height=5464 1024w,https://framerusercontent.com/images/iKpvJMIZX1gNUN2z9Psp3FJbsBs.jpg?scale-down-to=2048&width=8192&height=5464 2048w,https://framerusercontent.com/images/iKpvJMIZX1gNUN2z9Psp3FJbsBs.jpg?scale-down-to=4096&width=8192&height=5464 4096w,https://framerusercontent.com/images/iKpvJMIZX1gNUN2z9Psp3FJbsBs.jpg?width=8192&height=5464 8192w`,
                                  },
                                  `A focused woman wearing a blue beanie and glasses reclining on a tan leather couch, using a tablet laptop in a cozy home setting near a window.`
                                ),
                                layoutId: `NQjxRVZGY`,
                                Pl8d1Exan: ei(
                                  {
                                    pixelHeight: 124,
                                    pixelWidth: 421,
                                    src: `../../assets/images/WU9LwVHKfn6p7qS1s5hd6Mql6M.png`,
                                  },
                                  `Thirdogo Logo`
                                ),
                                style: { height: `100%`, width: `100%` },
                                tcwSeGX2H: `Growth Stage`,
                                u2PBGjK5y: `Sarah Chen - Head of Finance`,
                                variant: Z(`eWyi3ZffK`),
                                width: `100%`,
                                xQNzA2dkx: `Scale spend without losing control`,
                                ...qr(
                                  {
                                    SNxw4kPn7: {
                                      style: { width: `100%` },
                                      variant: Z(`LmlklUNEi`),
                                    },
                                  },
                                  v,
                                  C
                                ),
                              }),
                            }),
                          }),
                        oe() &&
                          p(G, {
                            ...qr(
                              {
                                cK9YbMd1n: { height: 480, width: l?.width || `100vw` },
                                VVha7wJsz: {
                                  height: 480,
                                  width: l?.width || `100vw`,
                                  y:
                                    (l?.y || 0) +
                                    0 +
                                    (((l?.height || 557) - 0 - 557) / 2 + 45 + 32) +
                                    0 +
                                    0,
                                },
                              },
                              v,
                              C
                            ),
                            children: p(A, {
                              className: `framer-1xagas7-container`,
                              layoutDependency: E,
                              layoutId: `yX7xEZa9u-container`,
                              nodeId: `yX7xEZa9u`,
                              rendersWithMotion: !0,
                              scopeId: `E6fxk_bFw`,
                              children: p(Gr, {
                                a2r9ZMAog: `Full departmental visibility, custom policy enforcement, and dedicated support at every step.`,
                                H1nZPfyEU: `"We cut our month-end close from 3 days to 4 hours. The AI categorization alone is worth every penny—it's remarkably accurate."`,
                                height: `100%`,
                                id: `yX7xEZa9u`,
                                If5uivmKN: ei(
                                  {
                                    pixelHeight: 1337,
                                    pixelWidth: 891,
                                    src: `https://framerusercontent.com/images/VmwSRfGMKk7SftNa0lRKvsynM.jpg?width=891&height=1337`,
                                    srcSet: `https://framerusercontent.com/images/VmwSRfGMKk7SftNa0lRKvsynM.jpg?scale-down-to=1024&width=891&height=1337 682w,https://framerusercontent.com/images/VmwSRfGMKk7SftNa0lRKvsynM.jpg?width=891&height=1337 891w`,
                                  },
                                  `Collaborative workplace discussion showing two colleagues talking across a table in a modern, brightly lit office environment.`
                                ),
                                layoutId: `yX7xEZa9u`,
                                Pl8d1Exan: ei(
                                  {
                                    pixelHeight: 115,
                                    pixelWidth: 421,
                                    src: `../../assets/images/cIWNv70de142yHJfsRSNcWL7E.png`,
                                  },
                                  `Firstogo Logo`
                                ),
                                style: { height: `100%`, width: `100%` },
                                tcwSeGX2H: `Enterprise`,
                                u2PBGjK5y: `James Liu - CFO`,
                                variant: Z(`eWyi3ZffK`),
                                width: `100%`,
                                xQNzA2dkx: `Total financial command at scale`,
                                ...qr(
                                  {
                                    cK9YbMd1n: {
                                      style: { width: `100%` },
                                      variant: Z(`LmlklUNEi`),
                                    },
                                  },
                                  v,
                                  C
                                ),
                              }),
                            }),
                          }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-LnJg7.framer-hqojkr, .framer-LnJg7 .framer-hqojkr { display: block; }`,
          `.framer-LnJg7.framer-1i7fqem { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1080px; }`,
          `.framer-LnJg7 .framer-e66gg0 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-LnJg7 .framer-1a3826i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
          `.framer-LnJg7 .framer-14qgiyd-container, .framer-LnJg7 .framer-1grg3a1-container, .framer-LnJg7 .framer-sg0lli-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-LnJg7 .framer-1sxsg1h { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
          `.framer-LnJg7 .framer-11sgxu1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 66px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-LnJg7 .framer-144soz3 { flex: none; height: 6px; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: calc(50.00000000000002% - 6px / 2); width: 33%; z-index: 1; }`,
          `.framer-LnJg7 .framer-181dvtp { flex: none; height: 5px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`,
          `.framer-LnJg7 .framer-19bj3fd { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-LnJg7 .framer-1mtvauh { align-content: center; align-items: center; aspect-ratio: 2.25 / 1; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: var(--framer-aspect-ratio-supported, 480px); justify-content: center; min-height: 380px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-LnJg7 .framer-10lqq3n-container, .framer-LnJg7 .framer-5expzt-container, .framer-LnJg7 .framer-1xagas7-container { flex: 1 0 0px; height: 1px; position: relative; width: 100%; }`,
          `.framer-LnJg7.framer-v-13r83jn .framer-144soz3 { width: 66%; }`,
          `.framer-LnJg7.framer-v-1mburt5 .framer-144soz3 { width: 100%; }`,
          `.framer-LnJg7.framer-v-1b19p6d.framer-1i7fqem, .framer-LnJg7.framer-v-d6kfqc.framer-1i7fqem, .framer-LnJg7.framer-v-1e9ofop.framer-1i7fqem { gap: 20px; width: 367px; }`,
          `.framer-LnJg7.framer-v-1b19p6d .framer-1a3826i, .framer-LnJg7.framer-v-d6kfqc .framer-1a3826i, .framer-LnJg7.framer-v-1e9ofop .framer-1a3826i { flex: 1 0 0px; flex-wrap: wrap; justify-content: center; width: 1px; }`,
          `.framer-LnJg7.framer-v-1b19p6d .framer-1mtvauh { aspect-ratio: unset; height: min-content; min-height: unset; }`,
          `.framer-LnJg7.framer-v-1b19p6d .framer-10lqq3n-container, .framer-LnJg7.framer-v-d6kfqc .framer-5expzt-container, .framer-LnJg7.framer-v-1e9ofop .framer-1xagas7-container { flex: none; height: auto; }`,
          `.framer-LnJg7.framer-v-d6kfqc .framer-1mtvauh { height: var(--framer-aspect-ratio-supported, 905px); min-height: unset; }`,
          `.framer-LnJg7.framer-v-1e9ofop .framer-1mtvauh { aspect-ratio: unset; height: min-content; }`,
          ...Be,
        ],
        `framer-LnJg7`
      )),
      (oi.displayName = `Built for - Content Wrapper`),
      (oi.defaultProps = { height: 557, width: 1080 }),
      O(oi, {
        variant: {
          options: [`x5oOyG0kV`, `kiIiBlN8x`, `VVha7wJsz`, `VT1b3DzpA`, `SNxw4kPn7`, `cK9YbMd1n`],
          optionTitles: [`Desktop 1`, `Desktop 2`, `Desktop 3`, `Tablet 1`, `Tablet 2`, `Tablet 3`],
          title: `Variant`,
          type: J.Enum,
        },
      }),
      K(
        oi,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Jr,
          ...Yr,
          ...P(He),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (oi.loader = {
        load: (e, t) => (t.locale, Promise.allSettled([N(br, {}, t), N(Gr, {}, t)])),
      }));
  }),
  ci,
  li,
  ui,
  di = e(() => {
    (F(),
      oe.loadFonts([
        `FR;InterDisplay-Medium`,
        `FR;InterDisplay-Bold`,
        `FR;InterDisplay-BoldItalic`,
        `FR;InterDisplay-MediumItalic`,
      ]),
      (ci = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/F3kdpd2N0cToWV5huaZjjgM.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/0iDmxkizU9goZoclqIqsV5rvETU.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/r0mv3NegmA0akcQsNFotG32Las.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/I11LrmuBDQZweplJ62KkVsklU5Y.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/UjFZPDy3qGuDktQM4q9CxhKfIa8.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/8exwVHJy2DhJ4N5prYlVMrEKmQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/UTeedEK21hO5jDxEUldzdScUqpg.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/Ig8B8nzy11hzIWEIYnkg91sofjo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/qITWJ2WdG0wrgQPDb8lvnYnTXDg.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/qctQFoJqJ9aIbRSIp0AhCQpFxn8.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/fXvVh2JeZlehNcEhKHpHH0frSl0.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/7pScaNeb6M7n2HF2jKemDqzCIr4.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/qS4UjQYyATcVV9rODk0Zx9KhkY8.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/VfD2n20yM7v0hrUEBHEyafsmMBY.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/4oIO9fB59bn3cKFWz7piCj28z9s.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/MzumQQZJQBC6KM1omtmwOtsogtI.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/F5Lmfd3fCAu7TwiYbI4DLWw4ks.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/A5P4nkYCJlLQxGxaS1lzG8PNSc.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/vuPfygr1n1zYxscvWgGI8hRf3LE.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/jplzYzqFHXreyADwk9yrkQlWQ.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/sSIKP2TfVPvfK7YVENPE5H87A.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/gawbeo7iEJSRZ4kcrh6YRrU8o.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/RkMAGv2iAm3rw7tZzs7FaZf0rM.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/8E92vrr3j1gDqzepmeSbD2u0JxA.woff2`,
              weight: `500`,
            },
          ],
        },
      ]),
      (li = [
        `.framer-KWdz2 .framer-styles-preset-t5zo1b:not(.rich-text-wrapper), .framer-KWdz2 .framer-styles-preset-t5zo1b.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1439px) and (min-width: 1200px) { .framer-KWdz2 .framer-styles-preset-t5zo1b:not(.rich-text-wrapper), .framer-KWdz2 .framer-styles-preset-t5zo1b.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 22px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 1199px) and (min-width: 744px) { .framer-KWdz2 .framer-styles-preset-t5zo1b:not(.rich-text-wrapper), .framer-KWdz2 .framer-styles-preset-t5zo1b.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 17px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 743px) and (min-width: 0px) { .framer-KWdz2 .framer-styles-preset-t5zo1b:not(.rich-text-wrapper), .framer-KWdz2 .framer-styles-preset-t5zo1b.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-italic: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #181818); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (ui = `framer-KWdz2`));
  }),
  fi,
  pi,
  mi,
  hi,
  gi,
  _i,
  vi,
  yi = e(() => {
    (g(),
      F(),
      r(),
      (fi = `var(--framer-icon-mask)`),
      (pi = d(function (e, t) {
        return p(`svg`, { ...e, ref: t, children: e.children });
      })),
      (mi = S.create(pi)),
      (hi = d((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? p(mi, { ...a, layoutId: r, ref: t, children: i })
          : p(`svg`, { ...a, ref: t, children: i });
      })),
      (gi = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 18 0 L 1.5 0 C 0.672 0 0 0.672 0 1.5 L 0 15 C 0 15.828 0.672 16.5 1.5 16.5 L 18 16.5 C 18.828 16.5 19.5 15.828 19.5 15 L 19.5 1.5 C 19.5 0.672 18.828 0 18 0 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="16.5px" id="CcIDqS4bW" transform="translate(2.25 3.75)" width="19.5px"/><path d="M 0 5.25 L 3.75 9 L 12.75 0" fill="transparent" height="9px" id="txP0X4MiU" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(6 7.5)" width="12.75px"/></svg>`),
      (_i = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (vi = z(
        d(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: s,
              qxTvv_EBh: c,
              ...l
            } = _i(e),
            u = se(`4119102008`, gi);
          return p(hi, {
            ...l,
            className: I(`framer-uMwCf`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": c, "--21h8s6": o, "--pgex8v": s, ...n },
            viewBox: `0 0 24 24`,
            children: p(`use`, { href: u }),
          });
        }),
        [
          `.framer-uMwCf { -webkit-mask: ${fi}; aspect-ratio: 1; display: block; mask: ${fi}; width: 24px; }`,
        ],
        `framer-uMwCf`
      )),
      (vi.displayName = `Check`),
      O(vi, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: J.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: J.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: J.Number,
        },
      }));
  });
function bi(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var xi,
  Si,
  Ci,
  wi,
  Ti,
  Ei,
  Di,
  Oi,
  ki,
  Ai,
  ji,
  Q,
  Mi = e(() => {
    (g(),
      F(),
      D(),
      r(),
      yi(),
      Te(),
      Oe(),
      (xi = V(vi)),
      (Si = [`jDQTeu6iK`, `ybVla_wQQ`]),
      (Ci = `framer-sVdM1`),
      (wi = { jDQTeu6iK: `framer-v-1wrhf3q`, ybVla_wQQ: `framer-v-bd2elq` }),
      (Ti = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ei = (e, t) => `translate(-50%, -50%) ${t}`),
      (Di = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (Oi = { "Variant 2": `ybVla_wQQ`, Cream: `jDQTeu6iK` }),
      (ki = S.create(a)),
      (Ai = ({ height: e, id: t, text: n, width: r, ...i }) => ({
        ...i,
        SCg_sM5EL: n ?? i.SCg_sM5EL ?? `Text`,
        variant: Oi[i.variant] ?? i.variant ?? `jDQTeu6iK`,
      })),
      (ji = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Q = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W();
          ve();
          let { style: l, className: u, layoutId: d, variant: m, SCg_sM5EL: g, ..._ } = Ai(e),
            {
              baseVariant: v,
              classNames: y,
              clearLoadingGesture: b,
              gestureHandlers: x,
              gestureVariant: C,
              isLoading: ee,
              setGestureState: te,
              setVariant: w,
              variants: T,
            } = xe({
              cycleOrder: Si,
              defaultVariant: `jDQTeu6iK`,
              ref: i,
              variant: m,
              variantClassNames: wi,
            }),
            E = ji(e, T),
            D = I(Ci, we, Pe);
          return p(ne, {
            id: d ?? o,
            children: p(ki, {
              animate: T,
              initial: !1,
              children: p(Di, {
                value: Ti,
                children: h(S.div, {
                  ..._,
                  ...x,
                  className: I(D, `framer-1wrhf3q`, u, y),
                  "data-framer-name": `Cream`,
                  layoutDependency: E,
                  layoutId: `jDQTeu6iK`,
                  ref: i,
                  style: { ...l },
                  ...bi({ ybVla_wQQ: { "data-framer-name": `Variant 2` } }, v, C),
                  children: [
                    h(S.div, {
                      className: `framer-o572x6`,
                      "data-framer-name": `Icon Wrapper`,
                      layoutDependency: E,
                      layoutId: `BrgKjMY1F`,
                      children: [
                        p(M, {
                          className: `framer-q2v1qq`,
                          layoutDependency: E,
                          layoutId: `Eg9cPaUEZ`,
                          requiresOverflowVisible: !1,
                          svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 26.4 26.4" overflow="visible"><path d="M 13.2 1.26 L 25.754 10.381 L 20.959 25.14 L 5.441 25.14 L 0.646 10.381 Z" fill="var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))"></path></svg>`,
                          withExternalLayout: !0,
                          ...bi(
                            {
                              ybVla_wQQ: {
                                svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 22.586 22.586" overflow="visible"><path d="M 11.293 1.078 L 22.033 8.882 L 17.931 21.508 L 4.655 21.508 L 0.553 8.882 Z" fill="var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))"></path></svg>`,
                              },
                            },
                            v,
                            C
                          ),
                        }),
                        p(vi, {
                          animated: !0,
                          className: `framer-1jotq9r`,
                          layoutDependency: E,
                          layoutId: `vUHXETQGy`,
                          style: {
                            "--1m6trwb": 0,
                            "--21h8s6": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                            "--pgex8v": 2,
                          },
                          transformTemplate: Ei,
                        }),
                      ],
                    }),
                    p(R, {
                      __fromCanvasComponent: !0,
                      children: p(a, {
                        children: p(S.p, {
                          className: `framer-styles-preset-168zpc5`,
                          "data-styles-preset": `lPhOoTWAs`,
                          dir: `auto`,
                          style: {
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                          },
                          children: `Text`,
                        }),
                      }),
                      className: `framer-jo8uyp`,
                      "data-framer-name": `Text`,
                      fonts: [`Inter`],
                      layoutDependency: E,
                      layoutId: `kO5hazSZX`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      text: g,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...bi(
                        {
                          ybVla_wQQ: {
                            children: p(a, {
                              children: p(S.p, {
                                className: `framer-styles-preset-ckayli`,
                                "data-styles-preset": `ujTJFhzuR`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                },
                                children: `Text`,
                              }),
                            }),
                          },
                        },
                        v,
                        C
                      ),
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-sVdM1.framer-1mhmvxi, .framer-sVdM1 .framer-1mhmvxi { display: block; }`,
          `.framer-sVdM1.framer-1wrhf3q { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 381px; }`,
          `.framer-sVdM1 .framer-o572x6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 28px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 26px; }`,
          `.framer-sVdM1 .framer-q2v1qq { height: 27px; position: relative; width: 27px; }`,
          `.framer-sVdM1 .framer-1jotq9r { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 16px); left: 50%; position: absolute; top: 52%; width: 16px; z-index: 1; }`,
          `.framer-sVdM1 .framer-jo8uyp { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
          `.framer-sVdM1.framer-v-bd2elq.framer-1wrhf3q { width: min-content; }`,
          `.framer-sVdM1.framer-v-bd2elq .framer-o572x6 { height: 24px; width: 22px; }`,
          `.framer-sVdM1.framer-v-bd2elq .framer-q2v1qq { height: 23px; width: 23px; }`,
          `.framer-sVdM1.framer-v-bd2elq .framer-1jotq9r { height: var(--framer-aspect-ratio-supported, 13px); width: 13px; }`,
          `.framer-sVdM1.framer-v-bd2elq .framer-jo8uyp { flex: none; white-space: pre; width: auto; }`,
          ...je,
          ...Ae,
        ],
        `framer-sVdM1`
      )),
      (Q.displayName = `Bullet Point`),
      (Q.defaultProps = { height: 27.5, width: 381 }),
      O(Q, {
        variant: {
          options: [`jDQTeu6iK`, `ybVla_wQQ`],
          optionTitles: [`Cream`, `Variant 2`],
          title: `Variant`,
          type: J.Enum,
        },
        SCg_sM5EL: { defaultValue: `Text`, displayTextArea: !1, title: `Text`, type: J.String },
        onSCg_sM5ELChange: { changes: `SCg_sM5EL`, type: J.ChangeHandler },
      }),
      K(
        Q,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...xi,
          ...P(Ne),
          ...P(Me),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Ni(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Pi,
  Fi,
  Ii,
  Li,
  Ri,
  zi,
  Bi,
  Vi,
  Hi,
  Ui,
  Wi,
  Gi,
  Ki,
  qi,
  Ji,
  Yi,
  Xi,
  Zi,
  Qi,
  $i,
  ea,
  ta,
  na = e(() => {
    (g(),
      F(),
      D(),
      r(),
      Te(),
      Re(),
      Oe(),
      di(),
      We(),
      Mi(),
      (Pi = j(R)),
      (Fi = j(S.div)),
      (Ii = V(Ge)),
      (Li = V(Q)),
      (Ri = [`MT39vOzhq`, `bnYjTUrL5`]),
      (zi = `framer-VXd9k`),
      (Bi = { bnYjTUrL5: `framer-v-riyzds`, MT39vOzhq: `framer-v-1b1sl7n` }),
      (Vi = { delay: 0, duration: 0.4, ease: [0, 1.04, 0.4, 1], type: `tween` }),
      (Hi = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Ui = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 5,
        y: 0,
      }),
      (Wi = { delay: 0.1, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (Gi = { delay: 0.2, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (Ki = { delay: 0.3, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (qi = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Ji = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (Yi = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (Xi = { "With Img": `bnYjTUrL5`, "Without Img": `MT39vOzhq` }),
      (Zi = S.create(a)),
      (Qi = (e, t) => {
        let [n, r] = o(e),
          [i, a] = o(e);
        return t ? [e, t] : (e !== i && (r(e), a(e)), [n, r]);
      }),
      ($i = ({
        amount: e,
        buttonLink: t,
        buttonText: n,
        height: r,
        id: i,
        image: a,
        mostPopular: o,
        mouseEnter: s,
        planName: c,
        point1: l,
        point10: u,
        point2: d,
        point3: f,
        point4: p,
        point5: m,
        point6: h,
        point7: g,
        point8: _,
        point9: v,
        popularTagVisibility: y,
        unit: b,
        whatSIncluded: x,
        width: S,
        ...C
      }) => ({
        ...C,
        Aw1yMDT6y: e ?? C.Aw1yMDT6y,
        cpbcusvLS: g ?? C.cpbcusvLS ?? `Text`,
        DMBWs6h5J: l ?? C.DMBWs6h5J ?? `Text`,
        ekFu2OM9I: a ??
          C.ekFu2OM9I ?? {
            alt: ``,
            pixelHeight: 3548,
            pixelWidth: 4716,
            src: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548`,
            srcSet: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=512&width=4716&height=3548 512w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg 1024w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=2048&width=4716&height=3548 2048w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=4096&width=4716&height=3548 4096w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548 4716w`,
          },
        h8HL_ad_A: h ?? C.h8HL_ad_A ?? `Text`,
        HQE2wIWnQ: t ?? C.HQE2wIWnQ,
        iBt2xlhXp: d ?? C.iBt2xlhXp ?? `Text`,
        JuvgK3QCo: _ ?? C.JuvgK3QCo ?? `Text`,
        Kr8D23xz_: m ?? C.Kr8D23xz_ ?? `Text`,
        lxf9M0Avi: b ?? C.lxf9M0Avi ?? `/month`,
        n8wBqAlqu: f ?? C.n8wBqAlqu ?? `Text`,
        nA1J2srX1: x ?? C.nA1J2srX1 ?? `WHAT'S INCLUDED `,
        NHVPvr6yQ: v ?? C.NHVPvr6yQ ?? `Text`,
        NIVpbzrUC: s ?? C.NIVpbzrUC,
        qVScCKxOx: c ?? C.qVScCKxOx ?? `Plan Name`,
        T7SWnNeaX: p ?? C.T7SWnNeaX ?? `Text`,
        uJQ6vYyyi: y ?? C.uJQ6vYyyi ?? !0,
        UV2pyqW9l: u ?? C.UV2pyqW9l ?? `Text`,
        variant: Xi[C.variant] ?? C.variant ?? `MT39vOzhq`,
        xCJyCE1NO: o ?? C.xCJyCE1NO ?? `Most Popular`,
        ybTMLbi1c: n ?? C.ybTMLbi1c ?? `Contact us`,
      })),
      (ea = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (ta = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W(),
            l = ve(),
            {
              style: u,
              className: d,
              layoutId: m,
              variant: g,
              ekFu2OM9I: _,
              qVScCKxOx: v,
              xCJyCE1NO: y,
              uJQ6vYyyi: b,
              Aw1yMDT6y: x,
              lxf9M0Avi: C,
              ybTMLbi1c: ee,
              onybTMLbi1cChange: te,
              HQE2wIWnQ: w,
              nA1J2srX1: T,
              DMBWs6h5J: E,
              onDMBWs6h5JChange: D,
              iBt2xlhXp: O,
              oniBt2xlhXpChange: re,
              n8wBqAlqu: k,
              onn8wBqAlquChange: ie,
              T7SWnNeaX: j,
              onT7SWnNeaXChange: M,
              Kr8D23xz_: N,
              onKr8D23xz_Change: P,
              h8HL_ad_A: F,
              onh8HL_ad_AChange: L,
              cpbcusvLS: ae,
              oncpbcusvLSChange: oe,
              JuvgK3QCo: se,
              onJuvgK3QCoChange: z,
              NHVPvr6yQ: V,
              onNHVPvr6yQChange: ce,
              UV2pyqW9l: H,
              onUV2pyqW9lChange: ue,
              NIVpbzrUC: U,
              ...de
            } = $i(e),
            [fe, pe] = Qi(ee, te),
            [me, he] = Qi(E, D),
            [K, ge] = Qi(O, re),
            [J, _e] = Qi(k, ie),
            [ye, be] = Qi(j, M),
            [Y, Se] = Qi(N, P),
            [Ce, Te] = Qi(F, L),
            [Ee, De] = Qi(ae, oe),
            [Oe, ke] = Qi(se, z),
            [Ae, je] = Qi(V, ce),
            [Me, Ne] = Qi(H, ue),
            {
              baseVariant: Fe,
              classNames: Ie,
              clearLoadingGesture: Le,
              gestureHandlers: Re,
              gestureVariant: ze,
              isLoading: Be,
              setGestureState: Ve,
              setVariant: He,
              variants: We,
            } = xe({
              cycleOrder: Ri,
              defaultVariant: `MT39vOzhq`,
              ref: i,
              variant: g,
              variantClassNames: Bi,
            }),
            X = ea(e, We),
            { activeVariantCallback: Ke, delay: qe } = le(Fe),
            Je = Ke(async (...e) => {
              if ((Ve({ isHovered: !0 }), U && (await U(...e)) === !1)) return !1;
            }),
            Ye = I(zi, ui, Pe, Ue, we),
            Xe = () => Fe === `bnYjTUrL5`,
            Ze = Ji(me),
            Qe = Ji(K),
            $e = Ji(J),
            et = Ji(ye),
            tt = Ji(Y),
            nt = Ji(Ce),
            rt = Ji(Ee),
            it = Ji(Oe),
            at = Ji(Ae),
            ot = Ji(Me);
          return p(ne, {
            id: m ?? o,
            children: p(Zi, {
              animate: We,
              initial: !1,
              children: p(Yi, {
                value: Vi,
                children: h(S.div, {
                  ...de,
                  ...Re,
                  className: I(Ye, `framer-1b1sl7n`, d, Ie),
                  "data-framer-name": `Without Img`,
                  "data-highlight": !0,
                  layoutDependency: X,
                  layoutId: `MT39vOzhq`,
                  onMouseEnter: Je,
                  ref: i,
                  style: {
                    backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                    ...u,
                  },
                  ...Ni({ bnYjTUrL5: { "data-framer-name": `With Img` } }, Fe, ze),
                  children: [
                    h(S.div, {
                      className: `framer-13b720p`,
                      layoutDependency: X,
                      layoutId: `UeTtSCCjL`,
                      children: [
                        h(q, {
                          className: `framer-1ctbnxx`,
                          "data-framer-name": `Header`,
                          layoutDependency: X,
                          layoutId: `fUAvreG0u`,
                          style: {
                            backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(241, 242, 237))`,
                            borderBottomLeftRadius: 12,
                            borderBottomRightRadius: 12,
                            borderTopLeftRadius: 12,
                            borderTopRightRadius: 12,
                          },
                          variants: { bnYjTUrL5: { backgroundColor: `rgba(0, 0, 0, 0)` } },
                          ...Ni(
                            {
                              bnYjTUrL5: {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  intrinsicHeight: 3803,
                                  intrinsicWidth: 1884,
                                  loading: B((l?.y || 0) + 12 + 0 + 0 + 0),
                                  pixelHeight: 3548,
                                  pixelWidth: 4716,
                                  sizes: `calc(${l?.width || `100vw`} - 24px)`,
                                  ...Hi(_),
                                },
                              },
                            },
                            Fe,
                            ze
                          ),
                          children: [
                            Xe() &&
                              p(S.div, {
                                className: `framer-cp5our`,
                                "data-framer-name": `Overlay`,
                                layoutDependency: X,
                                layoutId: `CLUFyjzIA`,
                                style: {
                                  background: `linear-gradient(180deg, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)) -30%, var(--token-4bab0ed5-fca6-40d6-b63b-70fca4c4fede, rgba(26, 26, 26, 0)) 37.50879786036036%)`,
                                },
                              }),
                            h(S.div, {
                              className: `framer-1ughpml`,
                              layoutDependency: X,
                              layoutId: `o4aEcGXsl`,
                              children: [
                                p(Pi, {
                                  __framer__animate: { transition: Wi },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Ui,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __smartComponentFX: !0,
                                  __targetOpacity: 1,
                                  children: p(a, {
                                    children: p(S.h3, {
                                      className: `framer-styles-preset-t5zo1b`,
                                      "data-styles-preset": `vN3W9lXXR`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-a0htzi, var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85)))`,
                                      },
                                      children: `Sell Side Advisory`,
                                    }),
                                  }),
                                  className: `framer-11jryy8`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  layoutDependency: X,
                                  layoutId: `rNh24duBm`,
                                  style: {
                                    "--extracted-a0htzi": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                    "--framer-paragraph-spacing": `24px`,
                                  },
                                  text: v,
                                  variants: {
                                    bnYjTUrL5: {
                                      "--extracted-a0htzi": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                                    },
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Ni(
                                    {
                                      bnYjTUrL5: {
                                        children: p(a, {
                                          children: p(S.h3, {
                                            className: `framer-styles-preset-t5zo1b`,
                                            "data-styles-preset": `vN3W9lXXR`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-a0htzi, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246)))`,
                                            },
                                            children: `Sell Side Advisory`,
                                          }),
                                        }),
                                      },
                                    },
                                    Fe,
                                    ze
                                  ),
                                }),
                                b !== !1 &&
                                  p(Fi, {
                                    __framer__animate: { transition: Gi },
                                    __framer__animateOnce: !0,
                                    __framer__enter: Ui,
                                    __framer__styleAppearEffectEnabled: !0,
                                    __framer__threshold: 0,
                                    __perspectiveFX: !1,
                                    __smartComponentFX: !0,
                                    __targetOpacity: 1,
                                    className: `framer-1lgxq24`,
                                    "data-border": !0,
                                    "data-framer-name": `Popular Tag`,
                                    layoutDependency: X,
                                    layoutId: `tgai55dih`,
                                    style: {
                                      "--border-bottom-width": `1px`,
                                      "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                                      "--border-left-width": `1px`,
                                      "--border-right-width": `1px`,
                                      "--border-style": `solid`,
                                      "--border-top-width": `1px`,
                                      borderBottomLeftRadius: 1e3,
                                      borderBottomRightRadius: 1e3,
                                      borderTopLeftRadius: 1e3,
                                      borderTopRightRadius: 1e3,
                                    },
                                    variants: {
                                      bnYjTUrL5: {
                                        "--border-color": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                      },
                                    },
                                    children: p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(S.p, {
                                          className: `framer-styles-preset-ckayli`,
                                          "data-styles-preset": `ujTJFhzuR`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                          },
                                          children: `Most Popular`,
                                        }),
                                      }),
                                      className: `framer-1nqau1l`,
                                      "data-framer-name": `Text`,
                                      fonts: [`Inter`],
                                      layoutDependency: X,
                                      layoutId: `pt2OA4CKQ`,
                                      style: {
                                        "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                                        "--framer-link-text-decoration": `underline`,
                                      },
                                      text: y,
                                      variants: {
                                        bnYjTUrL5: {
                                          "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        },
                                      },
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                      ...Ni(
                                        {
                                          bnYjTUrL5: {
                                            children: p(a, {
                                              children: p(S.p, {
                                                className: `framer-styles-preset-ckayli`,
                                                "data-styles-preset": `ujTJFhzuR`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)))`,
                                                },
                                                children: `Most Popular`,
                                              }),
                                            }),
                                          },
                                        },
                                        Fe,
                                        ze
                                      ),
                                    }),
                                  }),
                              ],
                            }),
                            h(Fi, {
                              __framer__animate: { transition: Ki },
                              __framer__animateOnce: !0,
                              __framer__enter: Ui,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0,
                              __perspectiveFX: !1,
                              __smartComponentFX: !0,
                              __targetOpacity: 1,
                              className: `framer-19du1ij`,
                              layoutDependency: X,
                              layoutId: `Dn3ohHbCh`,
                              children: [
                                p(R, {
                                  __fromCanvasComponent: !0,
                                  children: p(a, {
                                    children: p(S.p, {
                                      className: `framer-styles-preset-mmx512`,
                                      "data-styles-preset": `rJOQ0M57v`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85)))`,
                                      },
                                      children: `€4,500`,
                                    }),
                                  }),
                                  className: `framer-1vef87f`,
                                  "data-framer-name": `Amount`,
                                  fonts: [`Inter`],
                                  layoutDependency: X,
                                  layoutId: `ItOqcE3hL`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  text: x,
                                  variants: {
                                    bnYjTUrL5: {
                                      "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                                    },
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Ni(
                                    {
                                      bnYjTUrL5: {
                                        children: p(a, {
                                          children: p(S.p, {
                                            className: `framer-styles-preset-mmx512`,
                                            "data-styles-preset": `rJOQ0M57v`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246)))`,
                                            },
                                            children: `€4,500`,
                                          }),
                                        }),
                                      },
                                    },
                                    Fe,
                                    ze
                                  ),
                                }),
                                p(R, {
                                  __fromCanvasComponent: !0,
                                  children: p(a, {
                                    children: p(S.p, {
                                      className: `framer-styles-preset-168zpc5`,
                                      "data-styles-preset": `lPhOoTWAs`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                      },
                                      children: `/month`,
                                    }),
                                  }),
                                  className: `framer-uqt5qq`,
                                  "data-framer-name": `/month`,
                                  fonts: [`Inter`],
                                  layoutDependency: X,
                                  layoutId: `HegIKYO6u`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  text: C,
                                  variants: {
                                    bnYjTUrL5: {
                                      "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                                    },
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Ni(
                                    {
                                      bnYjTUrL5: {
                                        children: p(a, {
                                          children: p(S.p, {
                                            className: `framer-styles-preset-168zpc5`,
                                            "data-styles-preset": `lPhOoTWAs`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246)))`,
                                            },
                                            children: `/month`,
                                          }),
                                        }),
                                      },
                                    },
                                    Fe,
                                    ze
                                  ),
                                }),
                              ],
                            }),
                          ],
                        }),
                        p(G, {
                          height: 49,
                          width: `calc(${l?.width || `100vw`} - 24px)`,
                          y: (l?.y || 0) + 12 + 0 + 0 + 238,
                          children: p(A, {
                            className: `framer-10mgyr6-container`,
                            layoutDependency: X,
                            layoutId: `jwkr1kiov-container`,
                            nodeId: `jwkr1kiov`,
                            rendersWithMotion: !0,
                            scopeId: `rnQUneE2q`,
                            children: p(Ge, {
                              height: `100%`,
                              id: `jwkr1kiov`,
                              layoutId: `jwkr1kiov`,
                              Nf07IDQiu: fe,
                              onNf07IDQiuChange: pe,
                              p2PAKPGEq: w,
                              style: { width: `100%` },
                              variant: qi(`Vh9z0dyqm`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      ],
                    }),
                    h(S.div, {
                      className: `framer-11wqljf`,
                      layoutDependency: X,
                      layoutId: `WiJciLAxj`,
                      children: [
                        p(R, {
                          __fromCanvasComponent: !0,
                          children: p(a, {
                            children: p(S.p, {
                              className: `framer-styles-preset-ckayli`,
                              "data-styles-preset": `ujTJFhzuR`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                              },
                              children: `WHAT'S INCLUDED `,
                            }),
                          }),
                          className: `framer-biww56`,
                          "data-framer-name": `What's include`,
                          fonts: [`Inter`],
                          layoutDependency: X,
                          layoutId: `pNe3FxtuO`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                            "--framer-paragraph-spacing": `0px`,
                          },
                          text: T,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        h(S.div, {
                          className: `framer-2ba0gz`,
                          "data-framer-name": `List`,
                          layoutDependency: X,
                          layoutId: `PPKVzMQjV`,
                          children: [
                            Ze !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-9hw7qj-container`,
                                  layoutDependency: X,
                                  layoutId: `sehBMe2hM-container`,
                                  nodeId: `sehBMe2hM`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `sehBMe2hM`,
                                    layoutId: `sehBMe2hM`,
                                    onSCg_sM5ELChange: he,
                                    SCg_sM5EL: me,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            Qe !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-194hahu-container`,
                                  layoutDependency: X,
                                  layoutId: `aUTllCtRK-container`,
                                  nodeId: `aUTllCtRK`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `aUTllCtRK`,
                                    layoutId: `aUTllCtRK`,
                                    onSCg_sM5ELChange: ge,
                                    SCg_sM5EL: K,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            $e !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-uvkzzx-container`,
                                  layoutDependency: X,
                                  layoutId: `ykzvoMIEM-container`,
                                  nodeId: `ykzvoMIEM`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `ykzvoMIEM`,
                                    layoutId: `ykzvoMIEM`,
                                    onSCg_sM5ELChange: _e,
                                    SCg_sM5EL: J,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            et !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-1i6tl8b-container`,
                                  layoutDependency: X,
                                  layoutId: `fB_pUIOhq-container`,
                                  nodeId: `fB_pUIOhq`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `fB_pUIOhq`,
                                    layoutId: `fB_pUIOhq`,
                                    onSCg_sM5ELChange: be,
                                    SCg_sM5EL: ye,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            tt !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-7jv5tl-container`,
                                  layoutDependency: X,
                                  layoutId: `cVR4EQkq9-container`,
                                  nodeId: `cVR4EQkq9`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `cVR4EQkq9`,
                                    layoutId: `cVR4EQkq9`,
                                    onSCg_sM5ELChange: Se,
                                    SCg_sM5EL: Y,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            nt !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-n846c9-container`,
                                  layoutDependency: X,
                                  layoutId: `CdMc4j2Uz-container`,
                                  nodeId: `CdMc4j2Uz`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `CdMc4j2Uz`,
                                    layoutId: `CdMc4j2Uz`,
                                    onSCg_sM5ELChange: Te,
                                    SCg_sM5EL: Ce,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            rt !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-19zykfj-container`,
                                  layoutDependency: X,
                                  layoutId: `sFwFsPAlB-container`,
                                  nodeId: `sFwFsPAlB`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `sFwFsPAlB`,
                                    layoutId: `sFwFsPAlB`,
                                    onSCg_sM5ELChange: De,
                                    SCg_sM5EL: Ee,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            it !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-xivb3m-container`,
                                  layoutDependency: X,
                                  layoutId: `MBXEIbYPv-container`,
                                  nodeId: `MBXEIbYPv`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `MBXEIbYPv`,
                                    layoutId: `MBXEIbYPv`,
                                    onSCg_sM5ELChange: ke,
                                    SCg_sM5EL: Oe,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            at !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-lifkxv-container`,
                                  layoutDependency: X,
                                  layoutId: `K4YEbN47y-container`,
                                  nodeId: `K4YEbN47y`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `K4YEbN47y`,
                                    layoutId: `K4YEbN47y`,
                                    onSCg_sM5ELChange: je,
                                    SCg_sM5EL: Ae,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            ot !== !1 &&
                              p(G, {
                                height: 27,
                                width: `calc(${l?.width || `100vw`} - 54px)`,
                                y: (l?.y || 0) + 12 + 323 + 0 + 111 + 0 + 195,
                                children: p(A, {
                                  className: `framer-eh86az-container`,
                                  layoutDependency: X,
                                  layoutId: `enyqc19w2-container`,
                                  nodeId: `enyqc19w2`,
                                  rendersWithMotion: !0,
                                  scopeId: `rnQUneE2q`,
                                  children: p(Q, {
                                    height: `100%`,
                                    id: `enyqc19w2`,
                                    layoutId: `enyqc19w2`,
                                    onSCg_sM5ELChange: Ne,
                                    SCg_sM5EL: Me,
                                    style: { width: `100%` },
                                    variant: qi(`jDQTeu6iK`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-VXd9k.framer-1pfqzw, .framer-VXd9k .framer-1pfqzw { display: block; }`,
          `.framer-VXd9k.framer-1b1sl7n { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 36px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 12px 12px 36px 12px; position: relative; width: 429px; }`,
          `.framer-VXd9k .framer-13b720p { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-VXd9k .framer-1ctbnxx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 218px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 20px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-VXd9k .framer-cp5our { flex: none; height: 305%; left: calc(49.876543209876566% - 100% / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 100%; z-index: 0; }`,
          `.framer-VXd9k .framer-1ughpml, .framer-VXd9k .framer-2ba0gz { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-VXd9k .framer-11jryy8, .framer-VXd9k .framer-biww56 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-VXd9k .framer-1lgxq24 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 8px 12px 8px 12px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
          `.framer-VXd9k .framer-1nqau1l, .framer-VXd9k .framer-1vef87f, .framer-VXd9k .framer-uqt5qq { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-VXd9k .framer-19du1ij { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-VXd9k .framer-10mgyr6-container, .framer-VXd9k .framer-9hw7qj-container, .framer-VXd9k .framer-194hahu-container, .framer-VXd9k .framer-uvkzzx-container, .framer-VXd9k .framer-1i6tl8b-container, .framer-VXd9k .framer-7jv5tl-container, .framer-VXd9k .framer-n846c9-container, .framer-VXd9k .framer-19zykfj-container, .framer-VXd9k .framer-xivb3m-container, .framer-VXd9k .framer-lifkxv-container, .framer-VXd9k .framer-eh86az-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-VXd9k .framer-11wqljf { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px 16px 0px 14px; position: relative; width: 100%; }`,
          ...li,
          ...Ae,
          ...ze,
          ...je,
          `.framer-VXd9k[data-border="true"]::after, .framer-VXd9k [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-VXd9k`
      )),
      (ta.displayName = `Pricing Card`),
      (ta.defaultProps = { height: 797, width: 429 }),
      O(ta, {
        variant: {
          options: [`MT39vOzhq`, `bnYjTUrL5`],
          optionTitles: [`Without Img`, `With Img`],
          title: `Variant`,
          type: J.Enum,
        },
        ekFu2OM9I: {
          __defaultAssetReference: `data:framer/asset-reference,t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?originalFilename=the-cleveland-museum-of-art-z4XudP6GxGs-unsplash.jpg&width=4716&height=3548`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?originalFilename=the-cleveland-museum-of-art-z4XudP6GxGs-unsplash.jpg&width=4716&height=3548`,
          },
          title: `Image`,
          type: J.ResponsiveImage,
        },
        qVScCKxOx: {
          defaultValue: `Plan Name`,
          displayTextArea: !1,
          title: `Plan Name`,
          type: J.String,
        },
        onqVScCKxOxChange: { changes: `qVScCKxOx`, type: J.ChangeHandler },
        xCJyCE1NO: {
          defaultValue: `Most Popular`,
          displayTextArea: !1,
          title: `Most popular`,
          type: J.String,
        },
        onxCJyCE1NOChange: { changes: `xCJyCE1NO`, type: J.ChangeHandler },
        uJQ6vYyyi: { defaultValue: !0, title: `Popular Tag Visibility`, type: J.Boolean },
        onuJQ6vYyyiChange: { changes: `uJQ6vYyyi`, type: J.ChangeHandler },
        Aw1yMDT6y: { displayTextArea: !1, optional: !0, title: `Amount`, type: J.String },
        onAw1yMDT6yChange: { changes: `Aw1yMDT6y`, type: J.ChangeHandler },
        lxf9M0Avi: { defaultValue: `/month`, displayTextArea: !1, title: `Unit`, type: J.String },
        onlxf9M0AviChange: { changes: `lxf9M0Avi`, type: J.ChangeHandler },
        ybTMLbi1c: {
          defaultValue: `Contact us`,
          displayTextArea: !1,
          title: `Button Text`,
          type: J.String,
        },
        onybTMLbi1cChange: { changes: `ybTMLbi1c`, type: J.ChangeHandler },
        HQE2wIWnQ: { title: `Button Link`, type: J.Link },
        nA1J2srX1: {
          defaultValue: `WHAT'S INCLUDED `,
          displayTextArea: !1,
          title: `What's included`,
          type: J.String,
        },
        onnA1J2srX1Change: { changes: `nA1J2srX1`, type: J.ChangeHandler },
        DMBWs6h5J: { defaultValue: `Text`, displayTextArea: !1, title: `Point 1`, type: J.String },
        onDMBWs6h5JChange: { changes: `DMBWs6h5J`, type: J.ChangeHandler },
        iBt2xlhXp: { defaultValue: `Text`, displayTextArea: !1, title: `Point 2`, type: J.String },
        oniBt2xlhXpChange: { changes: `iBt2xlhXp`, type: J.ChangeHandler },
        n8wBqAlqu: { defaultValue: `Text`, displayTextArea: !1, title: `Point 3`, type: J.String },
        onn8wBqAlquChange: { changes: `n8wBqAlqu`, type: J.ChangeHandler },
        T7SWnNeaX: { defaultValue: `Text`, displayTextArea: !1, title: `Point 4`, type: J.String },
        onT7SWnNeaXChange: { changes: `T7SWnNeaX`, type: J.ChangeHandler },
        Kr8D23xz_: { defaultValue: `Text`, displayTextArea: !1, title: `Point 5`, type: J.String },
        onKr8D23xz_Change: { changes: `Kr8D23xz_`, type: J.ChangeHandler },
        h8HL_ad_A: { defaultValue: `Text`, displayTextArea: !1, title: `Point 6`, type: J.String },
        onh8HL_ad_AChange: { changes: `h8HL_ad_A`, type: J.ChangeHandler },
        cpbcusvLS: { defaultValue: `Text`, displayTextArea: !1, title: `Point 7`, type: J.String },
        oncpbcusvLSChange: { changes: `cpbcusvLS`, type: J.ChangeHandler },
        JuvgK3QCo: { defaultValue: `Text`, displayTextArea: !1, title: `Point 8`, type: J.String },
        onJuvgK3QCoChange: { changes: `JuvgK3QCo`, type: J.ChangeHandler },
        NHVPvr6yQ: { defaultValue: `Text`, displayTextArea: !1, title: `Point 9`, type: J.String },
        onNHVPvr6yQChange: { changes: `NHVPvr6yQ`, type: J.ChangeHandler },
        UV2pyqW9l: { defaultValue: `Text`, displayTextArea: !1, title: `Point 10`, type: J.String },
        onUV2pyqW9lChange: { changes: `UV2pyqW9l`, type: J.ChangeHandler },
        NIVpbzrUC: { title: `Mouse Enter`, type: J.EventHandler },
      }),
      K(
        ta,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Ii,
          ...Li,
          ...P(ci),
          ...P(Me),
          ...P(Ve),
          ...P(Ne),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (ta.loader = {
        load: (e, t) => (t.locale, Promise.allSettled([N(Ge, {}, t), N(Q, {}, t)])),
      }));
  });
function ra(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ia,
  aa,
  oa,
  sa,
  ca,
  la,
  ua,
  da,
  fa,
  pa,
  ma,
  ha,
  ga,
  _a,
  va = e(() => {
    (g(),
      F(),
      D(),
      r(),
      tt(),
      Le(),
      na(),
      (ia = V(ta)),
      (aa = [`qAy1hx_l0`, `eLkLopUzV`]),
      (oa = `framer-AMmeI`),
      (sa = { eLkLopUzV: `framer-v-1a9ixjw`, qAy1hx_l0: `framer-v-s3fsr9` }),
      (ca = { duration: 0, type: `tween` }),
      (la = (e, t) => {
        if (!(!e || typeof e != `object`)) return { ...e, alt: t };
      }),
      (ua = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (da = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (fa = { Annual: `eLkLopUzV`, Monthly: `qAy1hx_l0` }),
      (pa = S.create(a)),
      (ma = { Center: `center`, End: `flex-end`, Start: `flex-start` }),
      (ha = ({ align: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        obfsmpzmx: ma[e] ?? e ?? i.obfsmpzmx ?? `center`,
        variant: fa[i.variant] ?? i.variant ?? `qAy1hx_l0`,
      })),
      (ga = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (_a = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W(),
            l = ve(),
            { style: u, className: d, layoutId: m, variant: g, obfsmpzmx: _, ...v } = ha(e),
            {
              baseVariant: y,
              classNames: b,
              clearLoadingGesture: x,
              gestureHandlers: C,
              gestureVariant: ee,
              isLoading: te,
              setGestureState: w,
              setVariant: T,
              variants: E,
            } = xe({
              cycleOrder: aa,
              defaultVariant: `qAy1hx_l0`,
              ref: i,
              variant: g,
              variantClassNames: sa,
            }),
            D = ga(e, E),
            { activeVariantCallback: O, delay: re } = le(y),
            k = O(async (...e) => {
              T(`qAy1hx_l0`);
            }),
            ie = O(async (...e) => {
              T(`eLkLopUzV`);
            }),
            j = I(oa, Ie, ot);
          return (
            Se(),
            p(ne, {
              id: m ?? o,
              children: p(pa, {
                animate: E,
                initial: !1,
                children: p(da, {
                  value: ca,
                  children: h(S.div, {
                    ...v,
                    ...C,
                    className: I(j, `framer-s3fsr9`, d, b),
                    "data-framer-name": `Monthly`,
                    layoutDependency: D,
                    layoutId: `qAy1hx_l0`,
                    ref: i,
                    style: { "--11ugwr8": _, ...u },
                    ...ra({ eLkLopUzV: { "data-framer-name": `Annual` } }, y, ee),
                    children: [
                      h(S.div, {
                        className: `framer-8cyify`,
                        "data-framer-name": `Pricing Toggle`,
                        layoutDependency: D,
                        layoutId: `psru0HBAk`,
                        style: {
                          backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))`,
                          borderBottomLeftRadius: 100,
                          borderBottomRightRadius: 100,
                          borderTopLeftRadius: 100,
                          borderTopRightRadius: 100,
                        },
                        children: [
                          p(S.div, {
                            className: `framer-notupb`,
                            "data-framer-name": `Montly`,
                            layoutDependency: D,
                            layoutId: `ATcRcTEIw`,
                            style: {
                              backgroundColor: `var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, rgb(255, 255, 255))`,
                              borderBottomLeftRadius: 100,
                              borderBottomRightRadius: 100,
                              borderTopLeftRadius: 100,
                              borderTopRightRadius: 100,
                            },
                            variants: { eLkLopUzV: { backgroundColor: `rgba(0, 0, 0, 0)` } },
                            ...ra({ eLkLopUzV: { "data-highlight": !0, onTap: k } }, y, ee),
                            children: p(R, {
                              __fromCanvasComponent: !0,
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-lrgpxh`,
                                  "data-styles-preset": `YYZDoACtF`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `center`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85)))`,
                                  },
                                  children: `Monthly`,
                                }),
                              }),
                              className: `framer-1u2w4ku`,
                              "data-framer-name": `Text`,
                              fonts: [`Inter`],
                              layoutDependency: D,
                              layoutId: `vUUSfUdqK`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              verticalAlignment: `center`,
                              withExternalLayout: !0,
                            }),
                          }),
                          h(S.div, {
                            className: `framer-itszh5`,
                            "data-framer-name": `Annual`,
                            "data-highlight": !0,
                            layoutDependency: D,
                            layoutId: `qsBgvnyiU`,
                            onTap: ie,
                            style: {
                              backgroundColor: `rgba(0, 0, 0, 0)`,
                              borderBottomLeftRadius: 100,
                              borderBottomRightRadius: 100,
                              borderTopLeftRadius: 100,
                              borderTopRightRadius: 100,
                            },
                            variants: {
                              eLkLopUzV: {
                                backgroundColor: `var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, rgb(255, 255, 255))`,
                              },
                            },
                            children: [
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: p(S.p, {
                                    className: `framer-styles-preset-lrgpxh`,
                                    "data-styles-preset": `YYZDoACtF`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85)))`,
                                    },
                                    children: `Annual `,
                                  }),
                                }),
                                className: `framer-1rvtnoz`,
                                "data-framer-name": `Text`,
                                fonts: [`Inter`],
                                layoutDependency: D,
                                layoutId: `ZPggfHuEy`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(S.div, {
                                className: `framer-1csq0jx`,
                                "data-framer-name": `Save 20%`,
                                layoutDependency: D,
                                layoutId: `YNopviIU_`,
                                style: {
                                  backgroundColor: `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                                  borderBottomLeftRadius: 100,
                                  borderBottomRightRadius: 100,
                                  borderTopLeftRadius: 100,
                                  borderTopRightRadius: 100,
                                },
                                variants: {
                                  eLkLopUzV: {
                                    backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))`,
                                  },
                                },
                                children: p(R, {
                                  __fromCanvasComponent: !0,
                                  children: p(a, {
                                    children: p(S.p, {
                                      className: `framer-styles-preset-1xcey7`,
                                      "data-styles-preset": `sw2wCU1Cv`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                      },
                                      children: `Save 20% `,
                                    }),
                                  }),
                                  className: `framer-upepgz`,
                                  "data-framer-name": `Text`,
                                  fonts: [`Inter`],
                                  layoutDependency: D,
                                  layoutId: `hZg0XDww2`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      h(S.div, {
                        className: `framer-8uvkrv`,
                        "data-border": !0,
                        "data-framer-name": `Pricing Plans Wrapper`,
                        layoutDependency: D,
                        layoutId: `g6Bb4GHSS`,
                        style: {
                          "--border-bottom-width": `1px`,
                          "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                          "--border-left-width": `1px`,
                          "--border-right-width": `1px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1px`,
                          backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                          borderBottomLeftRadius: 16,
                          borderBottomRightRadius: 16,
                          borderTopLeftRadius: 16,
                          borderTopRightRadius: 16,
                        },
                        children: [
                          p(be, {
                            links: [
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              p(G, {
                                height: 802,
                                width: `max((${l?.width || `100vw`} - 2px) / 3, 1px)`,
                                y:
                                  (l?.y || 0) +
                                  0 +
                                  (((l?.height || 802.5) - 0 - 865.6) / 2 + 43.6 + 20) +
                                  0,
                                children: p(A, {
                                  className: `framer-1rjaaej-container`,
                                  "data-framer-name": `Pricing Card 1 (monthly`,
                                  layoutDependency: D,
                                  layoutId: `abTajxib1-container`,
                                  name: `Pricing Card 1 (monthly`,
                                  nodeId: `abTajxib1`,
                                  rendersWithMotion: !0,
                                  scopeId: `IP1J88FVj`,
                                  children: p(ta, {
                                    Aw1yMDT6y: `$15`,
                                    cpbcusvLS: ``,
                                    DMBWs6h5J: `Up to 5 team members`,
                                    ekFu2OM9I: la(
                                      {
                                        pixelHeight: 1333,
                                        pixelWidth: 829,
                                        src: `https://framerusercontent.com/images/0AltNeh23WAwJrCFTQ5kzzjCVg8.jpg?width=829&height=1333`,
                                        srcSet: `https://framerusercontent.com/images/0AltNeh23WAwJrCFTQ5kzzjCVg8.jpg?scale-down-to=1024&width=829&height=1333 636w,https://framerusercontent.com/images/0AltNeh23WAwJrCFTQ5kzzjCVg8.jpg?width=829&height=1333 829w`,
                                      },
                                      `A scenic watercolor painting of towering white coastal cliffs by the sea, serving as a background graphic representing enterprise success.`
                                    ),
                                    h8HL_ad_A: `Basic reporting`,
                                    height: `100%`,
                                    HQE2wIWnQ: e[0],
                                    iBt2xlhXp: `AI receipt capture`,
                                    id: `abTajxib1`,
                                    JuvgK3QCo: ``,
                                    Kr8D23xz_: `Email support`,
                                    layoutId: `abTajxib1`,
                                    lxf9M0Avi: `per user / month`,
                                    n8wBqAlqu: `Mobile apps (iOS & Android)`,
                                    nA1J2srX1: `WHAT'S INCLUDED `,
                                    name: `Pricing Card 1 (monthly`,
                                    NHVPvr6yQ: ``,
                                    qVScCKxOx: `Starter`,
                                    style: { width: `100%` },
                                    T7SWnNeaX: `QuickBooks/Xero sync`,
                                    uJQ6vYyyi: !1,
                                    UV2pyqW9l: ``,
                                    variant: ua(`MT39vOzhq`),
                                    width: `100%`,
                                    xCJyCE1NO: `Most Popular`,
                                    ybTMLbi1c: `Get started free`,
                                    ...ra(
                                      {
                                        eLkLopUzV: {
                                          Aw1yMDT6y: `$144`,
                                          HQE2wIWnQ: e[1],
                                          lxf9M0Avi: `per user / year`,
                                        },
                                      },
                                      y,
                                      ee
                                    ),
                                  }),
                                }),
                              }),
                          }),
                          p(S.div, {
                            className: `framer-ly77y7`,
                            "data-border": !0,
                            "data-framer-name": `Line`,
                            layoutDependency: D,
                            layoutId: `aVAd0acmW`,
                            style: {
                              "--border-bottom-width": `1px`,
                              "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                              "--border-left-width": `1px`,
                              "--border-right-width": `1px`,
                              "--border-style": `dashed`,
                              "--border-top-width": `1px`,
                            },
                          }),
                          p(be, {
                            links: [
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              p(G, {
                                height: 802,
                                width: `max((${l?.width || `100vw`} - 2px) / 3, 1px)`,
                                y:
                                  (l?.y || 0) +
                                  0 +
                                  (((l?.height || 802.5) - 0 - 865.6) / 2 + 43.6 + 20) +
                                  0,
                                children: p(A, {
                                  className: `framer-1iy32q-container`,
                                  "data-framer-name": `Pricing Card 2 (monthly)`,
                                  layoutDependency: D,
                                  layoutId: `aPNCs1ERs-container`,
                                  name: `Pricing Card 2 (monthly)`,
                                  nodeId: `aPNCs1ERs`,
                                  rendersWithMotion: !0,
                                  scopeId: `IP1J88FVj`,
                                  children: p(ta, {
                                    Aw1yMDT6y: `$25`,
                                    cpbcusvLS: `Advanced reporting & exports`,
                                    DMBWs6h5J: `Unlimited team members`,
                                    ekFu2OM9I: la(
                                      {
                                        pixelHeight: 1053,
                                        pixelWidth: 1432,
                                        src: `../../assets/images/h9xxBk9etJ2OFU01j1JjbWumg0.jpg?width=1432&height=1053`,
                                        srcSet: `../../assets/images/h9xxBk9etJ2OFU01j1JjbWumg0.jpg 512w,../../assets/images/h9xxBk9etJ2OFU01j1JjbWumg0.jpg?scale-down-to=1024&width=1432&height=1053 1024w,../../assets/images/h9xxBk9etJ2OFU01j1JjbWumg0.jpg?width=1432&height=1053 1432w`,
                                      },
                                      `A peaceful watercolor painting of misty hills and green pine trees under a cloudy sky, representing organic business growth.`
                                    ),
                                    h8HL_ad_A: `Priority support (chat & email)`,
                                    height: `100%`,
                                    HQE2wIWnQ: e[0],
                                    iBt2xlhXp: `Corporate cards (virtual & physical)`,
                                    id: `aPNCs1ERs`,
                                    JuvgK3QCo: `Custom categories`,
                                    Kr8D23xz_: `Multi-currency support`,
                                    layoutId: `aPNCs1ERs`,
                                    lxf9M0Avi: `per user / month`,
                                    n8wBqAlqu: `Smart approval workflows`,
                                    nA1J2srX1: `EVERYTHING IN STARTER, PLUS`,
                                    name: `Pricing Card 2 (monthly)`,
                                    NHVPvr6yQ: ``,
                                    qVScCKxOx: `Professional`,
                                    style: { width: `100%` },
                                    T7SWnNeaX: `Real-time analytics`,
                                    uJQ6vYyyi: !0,
                                    UV2pyqW9l: ``,
                                    variant: ua(`bnYjTUrL5`),
                                    width: `100%`,
                                    xCJyCE1NO: `Most Popular`,
                                    ybTMLbi1c: `Start 14-day free trial`,
                                    ...ra(
                                      {
                                        eLkLopUzV: {
                                          Aw1yMDT6y: `$240`,
                                          HQE2wIWnQ: e[1],
                                          lxf9M0Avi: `per user / year`,
                                        },
                                      },
                                      y,
                                      ee
                                    ),
                                  }),
                                }),
                              }),
                          }),
                          p(S.div, {
                            className: `framer-144incb`,
                            "data-border": !0,
                            "data-framer-name": `Line`,
                            layoutDependency: D,
                            layoutId: `MuS8HxA9w`,
                            style: {
                              "--border-bottom-width": `1px`,
                              "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                              "--border-left-width": `1px`,
                              "--border-right-width": `1px`,
                              "--border-style": `dashed`,
                              "--border-top-width": `1px`,
                            },
                          }),
                          p(be, {
                            links: [
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              p(G, {
                                height: 802,
                                width: `max((${l?.width || `100vw`} - 2px) / 3, 1px)`,
                                y:
                                  (l?.y || 0) +
                                  0 +
                                  (((l?.height || 802.5) - 0 - 865.6) / 2 + 43.6 + 20) +
                                  0,
                                children: p(A, {
                                  className: `framer-16phofe-container`,
                                  "data-framer-name": `Pricing Card 3 (monthly)`,
                                  layoutDependency: D,
                                  layoutId: `jeJQq_qYU-container`,
                                  name: `Pricing Card 3 (monthly)`,
                                  nodeId: `jeJQq_qYU`,
                                  rendersWithMotion: !0,
                                  scopeId: `IP1J88FVj`,
                                  children: p(ta, {
                                    Aw1yMDT6y: `Custom`,
                                    cpbcusvLS: `SLA guarantees`,
                                    DMBWs6h5J: `Dedicated account manager`,
                                    ekFu2OM9I: la(
                                      {
                                        pixelHeight: 1183,
                                        pixelWidth: 1572,
                                        src: `https://framerusercontent.com/images/Y41BdteB6PBI7TbeG5g4FGDN4g.jpg?width=1572&height=1183`,
                                        srcSet: `https://framerusercontent.com/images/Y41BdteB6PBI7TbeG5g4FGDN4g.jpg?scale-down-to=512&width=1572&height=1183 512w,https://framerusercontent.com/images/Y41BdteB6PBI7TbeG5g4FGDN4g.jpg?scale-down-to=1024&width=1572&height=1183 1024w,https://framerusercontent.com/images/Y41BdteB6PBI7TbeG5g4FGDN4g.jpg?width=1572&height=1183 1572w`,
                                      },
                                      ` An abstract watercolor landscape depicting quiet, rolling blue hills under a soft golden sky, used as a B2B branding background.`
                                    ),
                                    h8HL_ad_A: `API access`,
                                    height: `100%`,
                                    HQE2wIWnQ: e[0],
                                    iBt2xlhXp: `Custom integrations`,
                                    id: `jeJQq_qYU`,
                                    JuvgK3QCo: `Onboarding & training`,
                                    Kr8D23xz_: `Custom approval chains`,
                                    layoutId: `jeJQq_qYU`,
                                    lxf9M0Avi: ``,
                                    n8wBqAlqu: `SSO & SAML support`,
                                    nA1J2srX1: `WHAT'S INCLUDED `,
                                    name: `Pricing Card 3 (monthly)`,
                                    NHVPvr6yQ: ``,
                                    qVScCKxOx: `Enterprise`,
                                    style: { width: `100%` },
                                    T7SWnNeaX: `Advanced security controls`,
                                    uJQ6vYyyi: !1,
                                    UV2pyqW9l: ``,
                                    variant: ua(`MT39vOzhq`),
                                    width: `100%`,
                                    xCJyCE1NO: `Most Popular`,
                                    ybTMLbi1c: `Talk to sales`,
                                    ...ra({ eLkLopUzV: { HQE2wIWnQ: e[1] } }, y, ee),
                                  }),
                                }),
                              }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            })
          );
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-AMmeI.framer-l914sn, .framer-AMmeI .framer-l914sn { display: block; }`,
          `.framer-AMmeI.framer-s3fsr9 { align-content: var(--11ugwr8); align-items: var(--11ugwr8); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1040px; }`,
          `.framer-AMmeI .framer-8cyify { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 2px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-AMmeI .framer-notupb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 8px 14px 8px 14px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-AMmeI .framer-1u2w4ku { flex: none; height: 24px; position: relative; white-space: pre; width: auto; }`,
          `.framer-AMmeI .framer-itszh5 { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 3px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 6px 6px 6px 10px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-AMmeI .framer-1rvtnoz, .framer-AMmeI .framer-upepgz { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-AMmeI .framer-1csq0jx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 6px 8px 6px 8px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-AMmeI .framer-8uvkrv { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-AMmeI .framer-1rjaaej-container, .framer-AMmeI .framer-1iy32q-container, .framer-AMmeI .framer-16phofe-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
          `.framer-AMmeI .framer-ly77y7, .framer-AMmeI .framer-144incb { align-self: stretch; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }`,
          `.framer-AMmeI.framer-v-1a9ixjw .framer-notupb { cursor: pointer; }`,
          ...Be,
          ...nt,
          `.framer-AMmeI[data-border="true"]::after, .framer-AMmeI [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-AMmeI`
      )),
      (_a.displayName = `Pricing Grid`),
      (_a.defaultProps = { height: 802.5, width: 1040 }),
      O(_a, {
        variant: {
          options: [`qAy1hx_l0`, `eLkLopUzV`],
          optionTitles: [`Monthly`, `Annual`],
          title: `Variant`,
          type: J.Enum,
        },
        obfsmpzmx: {
          defaultValue: `center`,
          options: [`flex-start`, `center`, `flex-end`],
          optionTitles: [`Start`, `Center`, `End`],
          title: `Align`,
          type: J.Enum,
        },
      }),
      K(
        _a,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...ia,
          ...P(He),
          ...P(it),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (_a.loader = { load: (e, t) => (t.locale, Promise.allSettled([N(ta, {}, t)])) }));
  });
function ya(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ba,
  xa,
  Sa,
  Ca,
  wa,
  Ta,
  Ea,
  Da,
  Oa,
  ka,
  Aa = e(() => {
    (g(),
      F(),
      D(),
      r(),
      Oe(),
      (ba = [`gpwA3OMbn`, `qTuKpyLZI`]),
      (xa = `framer-gujj3`),
      (Sa = { gpwA3OMbn: `framer-v-icszpu`, qTuKpyLZI: `framer-v-ukdtcf` }),
      (Ca = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (wa = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (Ta = { Active: `gpwA3OMbn`, Inactive: `qTuKpyLZI` }),
      (Ea = S.create(a)),
      (Da = ({ height: e, id: t, text: n, width: r, ...i }) => ({
        ...i,
        ALAaNMPVc: n ?? i.ALAaNMPVc ?? `Capture`,
        variant: Ta[i.variant] ?? i.variant ?? `gpwA3OMbn`,
      })),
      (Oa = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (ka = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W();
          ve();
          let { style: l, className: u, layoutId: d, variant: m, ALAaNMPVc: g, ..._ } = Da(e),
            {
              baseVariant: v,
              classNames: y,
              clearLoadingGesture: b,
              gestureHandlers: x,
              gestureVariant: C,
              isLoading: ee,
              setGestureState: te,
              setVariant: w,
              variants: T,
            } = xe({
              cycleOrder: ba,
              defaultVariant: `gpwA3OMbn`,
              ref: i,
              variant: m,
              variantClassNames: Sa,
            }),
            E = Oa(e, T),
            D = I(xa, Pe);
          return p(ne, {
            id: d ?? o,
            children: p(Ea, {
              animate: T,
              initial: !1,
              children: p(wa, {
                value: Ca,
                children: h(S.div, {
                  ..._,
                  ...x,
                  className: I(D, `framer-icszpu`, u, y),
                  "data-framer-name": `Active`,
                  layoutDependency: E,
                  layoutId: `gpwA3OMbn`,
                  ref: i,
                  style: { opacity: 1, ...l },
                  variants: { qTuKpyLZI: { opacity: 0.5 } },
                  ...ya({ qTuKpyLZI: { "data-framer-name": `Inactive` } }, v, C),
                  children: [
                    p(R, {
                      __fromCanvasComponent: !0,
                      children: p(a, {
                        children: p(S.p, {
                          className: `framer-styles-preset-ckayli`,
                          "data-styles-preset": `ujTJFhzuR`,
                          dir: `auto`,
                          style: {
                            "--framer-text-alignment": `left`,
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246)))`,
                          },
                          children: `Capture`,
                        }),
                      }),
                      className: `framer-197fg0l`,
                      "data-framer-name": `Text`,
                      fonts: [`Inter`],
                      layoutDependency: E,
                      layoutId: `KNRZqmI19`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      text: g,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    p(S.div, {
                      className: `framer-nbc18h`,
                      "data-framer-name": `Dot`,
                      layoutDependency: E,
                      layoutId: `RVKfe9agK`,
                      style: {
                        backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                        borderBottomLeftRadius: 1e3,
                        borderBottomRightRadius: 1e3,
                        borderTopLeftRadius: 1e3,
                        borderTopRightRadius: 1e3,
                      },
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-gujj3.framer-18o9wbj, .framer-gujj3 .framer-18o9wbj { display: block; }`,
          `.framer-gujj3.framer-icszpu { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 260px; }`,
          `.framer-gujj3 .framer-197fg0l { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
          `.framer-gujj3 .framer-nbc18h { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 7px); overflow: var(--overflow-clip-fallback, clip); position: relative; width: 7px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-gujj3.framer-v-ukdtcf .framer-nbc18h { height: var(--framer-aspect-ratio-supported, 5px); width: 5px; }`,
          ...Ae,
        ],
        `framer-gujj3`
      )),
      (ka.displayName = `How it Works - Menu Item`),
      (ka.defaultProps = { height: 18, width: 260 }),
      O(ka, {
        variant: {
          options: [`gpwA3OMbn`, `qTuKpyLZI`],
          optionTitles: [`Active`, `Inactive`],
          title: `Variant`,
          type: J.Enum,
        },
        ALAaNMPVc: { defaultValue: `Capture`, displayTextArea: !1, title: `Text`, type: J.String },
        onALAaNMPVcChange: { changes: `ALAaNMPVc`, type: J.ChangeHandler },
      }),
      K(
        ka,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...P(Me),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function ja(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  Ra,
  za,
  Ba,
  Va,
  Ha,
  Ua,
  Wa = e(() => {
    (g(),
      F(),
      D(),
      r(),
      Aa(),
      (Ma = V(ka)),
      (Na = [`fCkgl_EDR`, `DJVHE2U0l`, `oCd4xWf6y`]),
      (Pa = `framer-glrLH`),
      (Fa = {
        DJVHE2U0l: `framer-v-12e6joz`,
        fCkgl_EDR: `framer-v-gqfntj`,
        oCd4xWf6y: `framer-v-1tf79zv`,
      }),
      (Ia = { delay: 0, duration: 0.4, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (La = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Ra = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (za = {
        "Item 1 - Active": `fCkgl_EDR`,
        "Item 2 - Active": `DJVHE2U0l`,
        "Item 3 - Active": `oCd4xWf6y`,
      }),
      (Ba = S.create(a)),
      (Va = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: za[r.variant] ?? r.variant ?? `fCkgl_EDR`,
      })),
      (Ha = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ua = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            a = f(),
            { activeLocale: o, setLocale: s } = W(),
            c = ve(),
            { style: l, className: u, layoutId: d, variant: m, ...g } = Va(e),
            {
              baseVariant: _,
              classNames: v,
              clearLoadingGesture: y,
              gestureHandlers: b,
              gestureVariant: x,
              isLoading: C,
              setGestureState: ee,
              setVariant: te,
              variants: w,
            } = xe({
              cycleOrder: Na,
              defaultVariant: `fCkgl_EDR`,
              ref: i,
              variant: m,
              variantClassNames: Fa,
            }),
            T = Ha(e, w),
            E = I(Pa);
          return p(ne, {
            id: d ?? a,
            children: p(Ba, {
              animate: w,
              initial: !1,
              children: p(Ra, {
                value: Ia,
                children: h(S.div, {
                  ...g,
                  ...b,
                  className: I(E, `framer-gqfntj`, u, v),
                  "data-framer-name": `Item 1 - Active`,
                  layoutDependency: T,
                  layoutId: `fCkgl_EDR`,
                  ref: i,
                  style: { ...l },
                  ...ja(
                    {
                      DJVHE2U0l: { "data-framer-name": `Item 2 - Active` },
                      oCd4xWf6y: { "data-framer-name": `Item 3 - Active` },
                    },
                    _,
                    x
                  ),
                  children: [
                    p(S.div, {
                      className: `framer-7jnt5`,
                      "data-framer-name": `Line`,
                      layoutDependency: T,
                      layoutId: `B47F3Gi8i`,
                      style: {
                        backgroundColor: `var(--token-5341978f-47a7-401c-9a0f-605b3f6d5e46, rgba(248, 248, 246, 0.05))`,
                      },
                    }),
                    p(G, {
                      height: 18,
                      width: c?.width || `100vw`,
                      y: (c?.y || 0) + 0 + 21,
                      children: p(A, {
                        className: `framer-9hu7wu-container`,
                        layoutDependency: T,
                        layoutId: `rHhhocqsn-container`,
                        nodeId: `rHhhocqsn`,
                        rendersWithMotion: !0,
                        scopeId: `KwQAkQJaB`,
                        children: p(ka, {
                          ALAaNMPVc: `Capture`,
                          height: `100%`,
                          id: `rHhhocqsn`,
                          layoutId: `rHhhocqsn`,
                          style: { width: `100%` },
                          variant: La(`gpwA3OMbn`),
                          width: `100%`,
                          ...ja(
                            {
                              DJVHE2U0l: { variant: La(`qTuKpyLZI`) },
                              oCd4xWf6y: { variant: La(`qTuKpyLZI`) },
                            },
                            _,
                            x
                          ),
                        }),
                      }),
                    }),
                    p(S.div, {
                      className: `framer-kdddml`,
                      "data-framer-name": `Line`,
                      layoutDependency: T,
                      layoutId: `ZosB8PZ8O`,
                      style: {
                        backgroundColor: `var(--token-5341978f-47a7-401c-9a0f-605b3f6d5e46, rgba(248, 248, 246, 0.05))`,
                      },
                    }),
                    p(G, {
                      height: 18,
                      width: c?.width || `100vw`,
                      y: (c?.y || 0) + 0 + 80,
                      children: p(A, {
                        className: `framer-1ddinis-container`,
                        layoutDependency: T,
                        layoutId: `eJR89_NQ9-container`,
                        nodeId: `eJR89_NQ9`,
                        rendersWithMotion: !0,
                        scopeId: `KwQAkQJaB`,
                        children: p(ka, {
                          ALAaNMPVc: `Approve`,
                          height: `100%`,
                          id: `eJR89_NQ9`,
                          layoutId: `eJR89_NQ9`,
                          style: { width: `100%` },
                          variant: La(`qTuKpyLZI`),
                          width: `100%`,
                          ...ja({ DJVHE2U0l: { variant: La(`gpwA3OMbn`) } }, _, x),
                        }),
                      }),
                    }),
                    p(S.div, {
                      className: `framer-pp2xcx`,
                      "data-framer-name": `Line`,
                      layoutDependency: T,
                      layoutId: `kgxBDjFZ_`,
                      style: {
                        backgroundColor: `var(--token-5341978f-47a7-401c-9a0f-605b3f6d5e46, rgba(248, 248, 246, 0.05))`,
                      },
                    }),
                    p(G, {
                      height: 18,
                      width: c?.width || `100vw`,
                      y: (c?.y || 0) + 0 + 139,
                      children: p(A, {
                        className: `framer-1m20gu7-container`,
                        layoutDependency: T,
                        layoutId: `UfmVd3BPK-container`,
                        nodeId: `UfmVd3BPK`,
                        rendersWithMotion: !0,
                        scopeId: `KwQAkQJaB`,
                        children: p(ka, {
                          ALAaNMPVc: `Sync`,
                          height: `100%`,
                          id: `UfmVd3BPK`,
                          layoutId: `UfmVd3BPK`,
                          style: { width: `100%` },
                          variant: La(`qTuKpyLZI`),
                          width: `100%`,
                          ...ja({ oCd4xWf6y: { variant: La(`gpwA3OMbn`) } }, _, x),
                        }),
                      }),
                    }),
                    p(S.div, {
                      className: `framer-tar2e2`,
                      "data-framer-name": `Line`,
                      layoutDependency: T,
                      layoutId: `RX31yQjpj`,
                      style: {
                        backgroundColor: `var(--token-5341978f-47a7-401c-9a0f-605b3f6d5e46, rgba(248, 248, 246, 0.05))`,
                      },
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-glrLH.framer-7kyqsb, .framer-glrLH .framer-7kyqsb { display: block; }`,
          `.framer-glrLH.framer-gqfntj { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 204px; }`,
          `.framer-glrLH .framer-7jnt5, .framer-glrLH .framer-kdddml, .framer-glrLH .framer-pp2xcx, .framer-glrLH .framer-tar2e2 { flex: none; height: 1px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`,
          `.framer-glrLH .framer-9hu7wu-container, .framer-glrLH .framer-1ddinis-container, .framer-glrLH .framer-1m20gu7-container { flex: none; height: auto; position: relative; width: 100%; }`,
        ],
        `framer-glrLH`
      )),
      (Ua.displayName = `Menu Wrapper`),
      (Ua.defaultProps = { height: 178.5, width: 204 }),
      O(Ua, {
        variant: {
          options: [`fCkgl_EDR`, `DJVHE2U0l`, `oCd4xWf6y`],
          optionTitles: [`Item 1 - Active`, `Item 2 - Active`, `Item 3 - Active`],
          title: `Variant`,
          type: J.Enum,
        },
      }),
      K(Ua, [{ explicitInter: !0, fonts: [] }, ...Ma], { supportsExplicitInterCodegen: !0 }),
      (Ua.loader = { load: (e, t) => (t.locale, Promise.allSettled([N(ka, {}, t)])) }));
  });
function Ga(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ka,
  qa,
  Ja,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  eo,
  to,
  no = e(() => {
    (g(),
      F(),
      D(),
      r(),
      Te(),
      di(),
      (Ka = [`y7eYKcZ_b`, `zn8RcOP46`]),
      (qa = `framer-7BY3r`),
      (Ja = { y7eYKcZ_b: `framer-v-ep2cg4`, zn8RcOP46: `framer-v-1c9116s` }),
      (Ya = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Xa = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (Za = { Closed: `y7eYKcZ_b`, Open: `zn8RcOP46` }),
      (Qa = S.create(a)),
      ($a = ({ answer: e, height: t, id: n, question: r, width: i, ...a }) => ({
        ...a,
        nQlyVetl3: e ?? a.nQlyVetl3 ?? `Answer`,
        TfXyuMbLT: r ?? a.TfXyuMbLT ?? `Question?`,
        variant: Za[a.variant] ?? a.variant ?? `y7eYKcZ_b`,
      })),
      (eo = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (to = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W();
          ve();
          let {
              style: l,
              className: u,
              layoutId: d,
              variant: m,
              TfXyuMbLT: g,
              nQlyVetl3: _,
              ...v
            } = $a(e),
            {
              baseVariant: y,
              classNames: b,
              clearLoadingGesture: x,
              gestureHandlers: C,
              gestureVariant: ee,
              isLoading: te,
              setGestureState: w,
              setVariant: T,
              variants: E,
            } = xe({
              cycleOrder: Ka,
              defaultVariant: `y7eYKcZ_b`,
              ref: i,
              variant: m,
              variantClassNames: Ja,
            }),
            D = eo(e, E),
            { activeVariantCallback: O, delay: re } = le(y),
            k = O(async (...e) => {
              (w({ isPressed: !1 }), T(`zn8RcOP46`));
            }),
            ie = O(async (...e) => {
              (w({ isPressed: !1 }), T(`y7eYKcZ_b`));
            }),
            A = I(qa, ui, we),
            j = () => y === `zn8RcOP46`;
          return p(ne, {
            id: d ?? o,
            children: p(Qa, {
              animate: E,
              initial: !1,
              children: p(Xa, {
                value: Ya,
                children: h(S.div, {
                  ...v,
                  ...C,
                  className: I(A, `framer-ep2cg4`, u, b),
                  "data-framer-name": `Closed`,
                  "data-highlight": !0,
                  layoutDependency: D,
                  layoutId: `y7eYKcZ_b`,
                  onTap: k,
                  ref: i,
                  style: { ...l },
                  ...Ga({ zn8RcOP46: { "data-framer-name": `Open`, onTap: ie } }, y, ee),
                  children: [
                    h(S.div, {
                      className: `framer-vpxocu`,
                      "data-framer-name": `Question Wrapper`,
                      layoutDependency: D,
                      layoutId: `GWwDehkNz`,
                      children: [
                        p(R, {
                          __fromCanvasComponent: !0,
                          children: p(a, {
                            children: p(S.h3, {
                              className: `framer-styles-preset-t5zo1b`,
                              "data-styles-preset": `vN3W9lXXR`,
                              dir: `auto`,
                              children: `Question?`,
                            }),
                          }),
                          className: `framer-1ouamgt`,
                          "data-framer-name": `Question`,
                          fonts: [`Inter`],
                          layoutDependency: D,
                          layoutId: `nFkx6Fxnu`,
                          style: { "--framer-paragraph-spacing": `0px` },
                          text: g,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        p(S.div, {
                          className: `framer-dl5z0k`,
                          "data-border": !0,
                          "data-framer-name": `Plus Icon`,
                          layoutDependency: D,
                          layoutId: `oh9xul72s`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `rgba(0, 0, 0, 0)`,
                            borderBottomLeftRadius: 100,
                            borderBottomRightRadius: 100,
                            borderTopLeftRadius: 100,
                            borderTopRightRadius: 100,
                          },
                          variants: {
                            zn8RcOP46: {
                              backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                            },
                          },
                          children: h(S.div, {
                            className: `framer-1sg4lxr`,
                            layoutDependency: D,
                            layoutId: `rfNQKrMbz`,
                            style: { rotate: 0 },
                            variants: { zn8RcOP46: { rotate: 45 } },
                            children: [
                              p(S.div, {
                                className: `framer-11j407e`,
                                layoutDependency: D,
                                layoutId: `jVVNAFHH4`,
                                style: {
                                  backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24))`,
                                },
                                variants: {
                                  zn8RcOP46: {
                                    backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(255, 255, 255))`,
                                  },
                                },
                              }),
                              p(S.div, {
                                className: `framer-cjgbvr`,
                                layoutDependency: D,
                                layoutId: `wbsPrT1qm`,
                                style: {
                                  backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24))`,
                                },
                                variants: {
                                  zn8RcOP46: {
                                    backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(255, 255, 255))`,
                                  },
                                },
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    j() &&
                      p(R, {
                        __fromCanvasComponent: !0,
                        children: p(a, {
                          children: p(S.p, {
                            className: `framer-styles-preset-168zpc5`,
                            "data-styles-preset": `lPhOoTWAs`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85)))`,
                            },
                            children: `Answer`,
                          }),
                        }),
                        className: `framer-et69f7`,
                        "data-framer-name": `Answer`,
                        fonts: [`Inter`],
                        layoutDependency: D,
                        layoutId: `JsiVld999`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                          "--framer-paragraph-spacing": `0px`,
                        },
                        text: _,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-7BY3r.framer-1w52fvk, .framer-7BY3r .framer-1w52fvk { display: block; }`,
          `.framer-7BY3r.framer-ep2cg4 { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 424px; }`,
          `.framer-7BY3r .framer-vpxocu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-7BY3r .framer-1ouamgt { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
          `.framer-7BY3r .framer-dl5z0k { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 40px); overflow: hidden; position: relative; width: 40px; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
          `.framer-7BY3r .framer-1sg4lxr { flex: none; height: 14px; left: calc(50.00000000000002% - 14px / 2); overflow: visible; position: absolute; top: calc(50.00000000000002% - 14px / 2); width: 14px; }`,
          `.framer-7BY3r .framer-11j407e { flex: none; height: 2px; left: 0px; overflow: visible; position: absolute; right: 0px; top: calc(50.00000000000002% - 2px / 2); }`,
          `.framer-7BY3r .framer-cjgbvr { bottom: 0px; flex: none; left: calc(50.00000000000002% - 2px / 2); overflow: visible; position: absolute; top: 0px; width: 2px; }`,
          `.framer-7BY3r .framer-et69f7 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 90%; word-break: break-word; word-wrap: break-word; }`,
          ...li,
          ...je,
          `.framer-7BY3r[data-border="true"]::after, .framer-7BY3r [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-7BY3r`
      )),
      (to.displayName = `FAQ Item`),
      (to.defaultProps = { height: 40, width: 424 }),
      O(to, {
        variant: {
          options: [`y7eYKcZ_b`, `zn8RcOP46`],
          optionTitles: [`Closed`, `Open`],
          title: `Variant`,
          type: J.Enum,
        },
        TfXyuMbLT: {
          defaultValue: `Question?`,
          displayTextArea: !1,
          title: `Question`,
          type: J.String,
        },
        onTfXyuMbLTChange: { changes: `TfXyuMbLT`, type: J.ChangeHandler },
        nQlyVetl3: { defaultValue: `Answer`, displayTextArea: !1, title: `Answer`, type: J.String },
        onnQlyVetl3Change: { changes: `nQlyVetl3`, type: J.ChangeHandler },
      }),
      K(
        to,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...P(ci),
          ...P(Ne),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function ro(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var io,
  ao,
  oo,
  so,
  co,
  lo,
  uo,
  fo,
  po,
  mo,
  ho = e(() => {
    (g(),
      F(),
      D(),
      r(),
      ut(),
      pt(),
      Le(),
      (io = [`p54lF0r5W`, `fM7ocUK8E`, `ktxZo3Ear`]),
      (ao = `framer-PRGPR`),
      (oo = {
        fM7ocUK8E: `framer-v-1ljta2b`,
        ktxZo3Ear: `framer-v-ck7imx`,
        p54lF0r5W: `framer-v-11s7fvx`,
      }),
      (so = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (co = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (lo = { Desktop: `p54lF0r5W`, Mobile: `ktxZo3Ear`, Tablet: `fM7ocUK8E` }),
      (uo = S.create(a)),
      (fo = ({ height: e, id: t, step: n, text: r, title: i, width: a, ...o }) => ({
        ...o,
        k8FKRRvxG: i ?? o.k8FKRRvxG ?? `Just forward the receipt. Done.`,
        MXAw4P5Na: n ?? o.MXAw4P5Na ?? `01`,
        variant: lo[o.variant] ?? o.variant ?? `p54lF0r5W`,
        zyaoqsFkD:
          r ??
          o.zyaoqsFkD ??
          `Forward receipts to receipts@payflow.io, snap a photo in the app, or connect your card. AI reads everything - vendor, amount, date, category - in under 3 seconds.`,
      })),
      (po = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (mo = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W();
          ve();
          let {
              style: l,
              className: u,
              layoutId: d,
              variant: m,
              MXAw4P5Na: g,
              k8FKRRvxG: _,
              zyaoqsFkD: v,
              ...y
            } = fo(e),
            {
              baseVariant: b,
              classNames: x,
              clearLoadingGesture: C,
              gestureHandlers: ee,
              gestureVariant: te,
              isLoading: w,
              setGestureState: T,
              setVariant: E,
              variants: D,
            } = xe({
              cycleOrder: io,
              defaultVariant: `p54lF0r5W`,
              ref: i,
              variant: m,
              variantClassNames: oo,
            }),
            O = po(e, D),
            re = I(ao, Ie, dt, gt);
          return p(ne, {
            id: d ?? o,
            children: p(uo, {
              animate: D,
              initial: !1,
              children: p(co, {
                value: so,
                children: h(S.div, {
                  ...y,
                  ...ee,
                  className: I(re, `framer-11s7fvx`, u, x),
                  "data-framer-name": `Desktop`,
                  layoutDependency: O,
                  layoutId: `p54lF0r5W`,
                  ref: i,
                  style: { ...l },
                  ...ro(
                    {
                      fM7ocUK8E: { "data-framer-name": `Tablet` },
                      ktxZo3Ear: { "data-framer-name": `Mobile` },
                    },
                    b,
                    te
                  ),
                  children: [
                    h(S.div, {
                      className: `framer-1sqii2p`,
                      "data-framer-name": `Title Wrapper`,
                      layoutDependency: O,
                      layoutId: `eHBQOZCDI`,
                      children: [
                        p(R, {
                          __fromCanvasComponent: !0,
                          children: p(a, {
                            children: p(S.p, {
                              className: `framer-styles-preset-lrgpxh`,
                              "data-styles-preset": `YYZDoACtF`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(248, 248, 246, 0.7)))`,
                              },
                              children: `01`,
                            }),
                          }),
                          className: `framer-iw0svd`,
                          "data-framer-name": `Number`,
                          fonts: [`Inter`],
                          layoutDependency: O,
                          layoutId: `OZnnCmyW7`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(248, 248, 246, 0.7))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                            opacity: 0.75,
                          },
                          text: g,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        p(R, {
                          __fromCanvasComponent: !0,
                          children: p(a, {
                            children: p(S.h3, {
                              className: `framer-styles-preset-5rsbti`,
                              "data-styles-preset": `bFWi8RvY9`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-a0htzi, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)))`,
                              },
                              children: `Just forward the receipt. Done.`,
                            }),
                          }),
                          className: `framer-ajhqix`,
                          "data-framer-name": `Title`,
                          fonts: [`Inter`],
                          layoutDependency: O,
                          layoutId: `M34MG5pvn`,
                          style: {
                            "--extracted-a0htzi": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: _,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      ],
                    }),
                    p(R, {
                      __fromCanvasComponent: !0,
                      children: p(a, {
                        children: p(S.p, {
                          className: `framer-styles-preset-z9blpo`,
                          "data-styles-preset": `DEBNUzKsl`,
                          dir: `auto`,
                          style: {
                            "--framer-text-alignment": `left`,
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-b45c8585-96d0-45c7-806f-58e80f7b3bf1, rgba(248, 248, 246, 0.85)))`,
                          },
                          children: `Forward receipts to receipts@payflow.io, snap a photo in the app, or connect your card. AI reads everything - vendor, amount, date, category - in under 3 seconds.`,
                        }),
                      }),
                      className: `framer-10nzkb6`,
                      "data-framer-name": `Paragraph`,
                      fonts: [`Inter`],
                      layoutDependency: O,
                      layoutId: `SWSIz_BbK`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-b45c8585-96d0-45c7-806f-58e80f7b3bf1, rgba(248, 248, 246, 0.85))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                        opacity: 0.75,
                      },
                      text: v,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-PRGPR.framer-1qfmp1l, .framer-PRGPR .framer-1qfmp1l { display: block; }`,
          `.framer-PRGPR.framer-11s7fvx { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; height: 465px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 24px 0px 24px 0px; position: relative; width: 363px; }`,
          `.framer-PRGPR .framer-1sqii2p { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-PRGPR .framer-iw0svd, .framer-PRGPR .framer-10nzkb6 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-PRGPR .framer-ajhqix { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 80%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-PRGPR.framer-v-1ljta2b.framer-11s7fvx { height: 355px; padding: 0px 0px 24px 0px; width: 294px; }`,
          `.framer-PRGPR.framer-v-1ljta2b .framer-1sqii2p { padding: 24px 0px 24px 0px; }`,
          `.framer-PRGPR.framer-v-1ljta2b .framer-ajhqix { width: 100%; }`,
          `.framer-PRGPR.framer-v-ck7imx.framer-11s7fvx { gap: 12px; height: min-content; justify-content: center; padding: 12px; width: 362px; }`,
          ...Be,
          ...ct,
          ...mt,
        ],
        `framer-PRGPR`
      )),
      (mo.displayName = `How it works - Content Card`),
      (mo.defaultProps = { height: 465, width: 362.5 }),
      O(mo, {
        variant: {
          options: [`p54lF0r5W`, `fM7ocUK8E`, `ktxZo3Ear`],
          optionTitles: [`Desktop`, `Tablet`, `Mobile`],
          title: `Variant`,
          type: J.Enum,
        },
        MXAw4P5Na: { defaultValue: `01`, displayTextArea: !1, title: `Step`, type: J.String },
        onMXAw4P5NaChange: { changes: `MXAw4P5Na`, type: J.ChangeHandler },
        k8FKRRvxG: {
          defaultValue: `Just forward the receipt. Done.`,
          displayTextArea: !1,
          title: `Title`,
          type: J.String,
        },
        onk8FKRRvxGChange: { changes: `k8FKRRvxG`, type: J.ChangeHandler },
        zyaoqsFkD: {
          defaultValue: `Forward receipts to receipts@payflow.io, snap a photo in the app, or connect your card. AI reads everything - vendor, amount, date, category - in under 3 seconds.`,
          displayTextArea: !1,
          title: `Text`,
          type: J.String,
        },
        onzyaoqsFkDChange: { changes: `zyaoqsFkD`, type: J.ChangeHandler },
      }),
      K(
        mo,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...P(He),
          ...P(st),
          ...P(ht),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  go,
  _o,
  vo,
  yo,
  bo,
  xo,
  So,
  Co,
  wo,
  To = e(() => {
    (g(),
      F(),
      D(),
      r(),
      pt(),
      Te(),
      De(),
      (go = `framer-QpHRV`),
      (_o = { UMJg6aUSM: `framer-v-1r8ns2y` }),
      (vo = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (yo = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (bo = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return p(T.Provider, { value: i, children: t });
      }),
      (xo = S.create(a)),
      (So = ({ avatar: e, height: t, id: n, name1: r, quote: i, role: a, width: o, ...s }) => ({
        ...s,
        heejnWipa: e ?? s.heejnWipa,
        k85eYuHEz: r ?? s.k85eYuHEz ?? `Sofia Reyes`,
        sOAcreWjM: a ?? s.sOAcreWjM ?? `Head of Ops, Stackly`,
        W9SRTu3D9:
          i ??
          s.W9SRTu3D9 ??
          `"My team used to dread submitting expenses. Now they don't think about it — snap and move on. Adoption was immediate and I didn't have to chase a single person."`,
      })),
      (Co = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (wo = z(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = f(),
            { activeLocale: s, setLocale: c } = W(),
            l = ve(),
            {
              style: u,
              className: d,
              layoutId: m,
              variant: g,
              W9SRTu3D9: _,
              heejnWipa: v,
              k85eYuHEz: y,
              sOAcreWjM: b,
              ...x
            } = So(e),
            {
              baseVariant: C,
              classNames: ee,
              clearLoadingGesture: te,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: E,
              setGestureState: D,
              setVariant: O,
              variants: re,
            } = xe({ defaultVariant: `UMJg6aUSM`, ref: i, variant: g, variantClassNames: _o }),
            k = Co(e, re),
            ie = I(go, we, gt, ke);
          return p(ne, {
            id: m ?? o,
            children: p(xo, {
              animate: re,
              initial: !1,
              children: p(bo, {
                value: vo,
                children: h(S.div, {
                  ...x,
                  ...w,
                  className: I(ie, `framer-1r8ns2y`, d, ee),
                  "data-border": !0,
                  layoutDependency: k,
                  layoutId: `UMJg6aUSM`,
                  ref: i,
                  style: {
                    "--border-bottom-width": `1px`,
                    "--border-color": `var(--token-c4764dd8-3845-4ee7-824c-3e01149901e6, rgba(26, 26, 26, 0.05))`,
                    "--border-left-width": `1px`,
                    "--border-right-width": `1px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    backgroundColor: `var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, rgb(255, 255, 255))`,
                    borderBottomLeftRadius: 12,
                    borderBottomRightRadius: 12,
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                    ...u,
                  },
                  children: [
                    p(R, {
                      __fromCanvasComponent: !0,
                      children: p(a, {
                        children: p(S.p, {
                          className: `framer-styles-preset-168zpc5`,
                          "data-styles-preset": `lPhOoTWAs`,
                          dir: `auto`,
                          style: {
                            "--framer-text-alignment": `left`,
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                          },
                          children: `Whether you're a solo founder getting organized, a scaling team tightening controls, or an enterprise closing the books at speed — PayFlow fits.`,
                        }),
                      }),
                      className: `framer-ewn3p1`,
                      "data-framer-name": `Quote Text`,
                      fonts: [`Inter`],
                      layoutDependency: k,
                      layoutId: `XJYSZNcAe`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      text: _,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    h(S.div, {
                      className: `framer-1szt4ug`,
                      "data-framer-name": `Bio Block`,
                      layoutDependency: k,
                      layoutId: `Q_jodytm7`,
                      children: [
                        p(q, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: B(
                              (l?.y || 0) +
                                24 +
                                (117 + (((l?.height || 275) - 48 - 327) / 1) * 1) +
                                0 +
                                159
                            ),
                            sizes: `51px`,
                            ...yo(v),
                          },
                          className: `framer-ndxhp0`,
                          "data-framer-name": `Avatar`,
                          layoutDependency: k,
                          layoutId: `phYDRHqTy`,
                          style: {
                            borderBottomLeftRadius: 100,
                            borderBottomRightRadius: 100,
                            borderTopLeftRadius: 100,
                            borderTopRightRadius: 100,
                          },
                        }),
                        h(S.div, {
                          className: `framer-1exyurs`,
                          "data-framer-name": `Name & Role`,
                          layoutDependency: k,
                          layoutId: `Dgc7yQDjs`,
                          children: [
                            p(R, {
                              __fromCanvasComponent: !0,
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-z9blpo`,
                                  "data-styles-preset": `DEBNUzKsl`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                  },
                                  children: `Pedro Gutierrez`,
                                }),
                              }),
                              className: `framer-1a1bsbc`,
                              "data-framer-name": `Name`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `XrKqLsBr7`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: y,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            p(R, {
                              __fromCanvasComponent: !0,
                              children: p(a, {
                                children: p(S.p, {
                                  className: `framer-styles-preset-1cz70xf`,
                                  "data-styles-preset": `XPfikvfqT`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)))`,
                                  },
                                  children: `Head of Ops, Stackly`,
                                }),
                              }),
                              className: `framer-u4fvm3`,
                              "data-framer-name": `Role`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `eoMPLQYfs`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: b,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-QpHRV.framer-awfvj7, .framer-QpHRV .framer-awfvj7 { display: block; }`,
          `.framer-QpHRV.framer-1r8ns2y { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; height: 275px; justify-content: space-between; padding: 24px; position: relative; width: 335px; }`,
          `.framer-QpHRV .framer-ewn3p1, .framer-QpHRV .framer-1a1bsbc, .framer-QpHRV .framer-u4fvm3 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-QpHRV .framer-1szt4ug { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-QpHRV .framer-ndxhp0 { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 51px); overflow: var(--overflow-clip-fallback, clip); position: relative; width: 51px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-QpHRV .framer-1exyurs { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
          ...je,
          ...mt,
          ...Fe,
          `.framer-QpHRV[data-border="true"]::after, .framer-QpHRV [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-QpHRV`
      )),
      (wo.displayName = `Home - Small Testimonial`),
      (wo.defaultProps = { height: 275, width: 335 }),
      O(wo, {
        W9SRTu3D9: {
          defaultValue: `"My team used to dread submitting expenses. Now they don't think about it — snap and move on. Adoption was immediate and I didn't have to chase a single person."`,
          title: `Quote`,
          type: J.String,
        },
        onW9SRTu3D9Change: { changes: `W9SRTu3D9`, type: J.ChangeHandler },
        heejnWipa: { title: `Avatar`, type: J.ResponsiveImage },
        k85eYuHEz: { defaultValue: `Sofia Reyes`, title: `Name`, type: J.String },
        onk85eYuHEzChange: { changes: `k85eYuHEz`, type: J.ChangeHandler },
        sOAcreWjM: { defaultValue: `Head of Ops, Stackly`, title: `Role`, type: J.String },
        onsOAcreWjMChange: { changes: `sOAcreWjM`, type: J.ChangeHandler },
      }),
      K(
        wo,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...P(Ne),
          ...P(ht),
          ...P(Ee),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  Eo,
  Do,
  Oo,
  ko,
  Ao,
  jo,
  Mo,
  No,
  Po,
  Fo,
  Io,
  Lo,
  Ro,
  zo,
  Bo,
  Vo,
  Ho,
  Uo,
  Wo,
  Go,
  Ko,
  qo,
  Jo,
  Yo,
  Xo,
  Zo,
  Qo,
  $o,
  es,
  ts,
  ns,
  rs,
  is,
  as,
  os,
  ss,
  cs,
  ls,
  us,
  ds,
  fs,
  $,
  ps,
  ms,
  hs,
  gs,
  _s,
  vs,
  ys,
  bs,
  xs,
  Ss,
  Cs,
  ws,
  Ts,
  Es,
  Ds,
  Os,
  ks;
e(() => {
  (g(),
    F(),
    D(),
    r(),
    Mn(),
    Xe(),
    qn(),
    cr(),
    We(),
    si(),
    lt(),
    va(),
    yt(),
    Wa(),
    no(),
    ho(),
    vt(),
    To(),
    Mi(),
    qe(),
    ut(),
    pt(),
    Ke(),
    xt(),
    Tt(),
    At(),
    (Eo = V(Ye)),
    (Do = ae(S.div)),
    (Oo = ae(R)),
    (ko = V(Ge)),
    (Ao = ae(H)),
    (jo = V(bt)),
    (Mo = V(_t)),
    (No = V(ft)),
    (Po = j(R)),
    (Fo = j(S.div)),
    (Io = j(q)),
    (Lo = V(Ua)),
    (Ro = he(Ua)),
    (zo = V(mo)),
    (Bo = V(yn)),
    (Vo = V(oi)),
    (Ho = V(wo)),
    (Uo = j(H)),
    (Wo = V(sr)),
    (Go = V(_a)),
    (Ko = V(Kn)),
    (qo = V(Q)),
    (Jo = re(S.div)),
    (Yo = V(to)),
    (Xo = {
      fscUm8Rg1: `(max-width: 743.98px)`,
      WQLkyLRf1: `(min-width: 1200px)`,
      ywgPVL6oQ: `(min-width: 744px) and (max-width: 1199.98px)`,
    }),
    (Zo = () => typeof document < `u`),
    (Qo = [`featured`, `date`, `featured-2`, `featured-3`, `after-created`, `featured-4`]),
    ($o = `framer-2eVyK`),
    (es = {
      fscUm8Rg1: `framer-v-1j7n6ge`,
      WQLkyLRf1: `framer-v-72rtr7`,
      ywgPVL6oQ: `framer-v-1a3notg`,
    }),
    (ts = (e, t, n) => (e && t ? `position` : n)),
    (ns = { delay: 0.1, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
    (rs = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: ns,
      x: 0,
      y: 0,
    }),
    (is = {
      opacity: 0.001,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 0,
    }),
    (as = {
      filter: `blur(3px)`,
      opacity: 0.001,
      rotate: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 10,
    }),
    (os = { delay: 0.2, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
    (ss = {
      effect: as,
      repeat: !1,
      startDelay: 0,
      threshold: 1,
      tokenization: `line`,
      transition: os,
      trigger: `onInView`,
      type: `appear`,
    }),
    (cs = { delay: 0.4, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
    (ls = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: cs,
      x: 0,
      y: 0,
    }),
    (us = {
      opacity: 0.001,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 10,
    }),
    (ds = { delay: 0.5, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
    (fs = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: ds,
      x: 0,
      y: 0,
    }),
    ($ = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (ps = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: { bounce: 0.1, delay: 0.7, duration: 1.2, type: `spring` },
      x: 0,
      y: 0,
    }),
    (ms = (e, t) => `translateX(-50%) ${t}`),
    (hs = (e, t) => `translate(-50%, -50%) ${t}`),
    (gs = {
      effect: as,
      repeat: !1,
      startDelay: 0,
      threshold: 1,
      tokenization: `line`,
      transition: { delay: 0.05, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` },
      trigger: `onInView`,
      type: `appear`,
    }),
    (_s = {
      opacity: 0,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 10,
    }),
    (vs = { delay: 0.3, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
    (ys = {
      opacity: 0,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 20,
    }),
    (bs = {
      opacity: 0,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 20,
      y: 0,
    }),
    (xs = (e, t) => {
      if (!(!e || typeof e != `object`)) return { ...e, alt: t };
    }),
    (Ss = (e) =>
      typeof e == `object` && e && typeof e.src == `string`
        ? e
        : typeof e == `string`
          ? { src: e }
          : void 0),
    (Cs = () => ({
      from: { alias: `I2DMtwfCR`, data: Ze, type: `Collection` },
      limit: { type: `LiteralValue`, value: 4 },
      select: [
        { collection: `I2DMtwfCR`, name: `wN6a8mOze`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `ckuWZInTp`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `xUGa43xaA`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `vZcUYUmCT`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `FTSaqilky`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `HmJWS1T2O`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `v_Trdbbjp`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `q_BQooKOL`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `KPFoISTRs`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `f780Wcxq_`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `bL6XD4LNH`, type: `Identifier` },
        { collection: `I2DMtwfCR`, name: `id`, type: `Identifier` },
      ],
    })),
    (ws = ({ query: e, pageSize: t, children: n }) => n(Ce(e))),
    (Ts = { Desktop: `WQLkyLRf1`, Phone: `fscUm8Rg1`, Tablet: `ywgPVL6oQ` }),
    (Es = ({ value: e }) =>
      me()
        ? null
        : p(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (Ds = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: Ts[r.variant] ?? r.variant ?? `WQLkyLRf1`,
    })),
    (Os = z(
      d(function (e, n) {
        let r = t(null),
          i = n ?? r,
          o = f(),
          { activeLocale: l, setLocale: u } = W(),
          d = ve(),
          { style: m, className: g, layoutId: v, variant: y, ...b } = Ds(e);
        ce(c(() => kt({}, l), [l]));
        let [x, C] = de(y, Xo, !1),
          ee = I($o, X, wt, gt, Ot, dt),
          te = s(pe)?.isLayoutTemplate,
          w = !!s(T)?.transition?.layout,
          E = ts(te, w),
          D = U(`w2JfRe5lA`),
          O = ie();
        Se();
        let re = U(`ggGjVz6C8`),
          k = t(null),
          A = U(`NvhOEX5h1`),
          j = t(null),
          M = () => !Zo() || x !== `fscUm8Rg1`,
          N = t(null),
          P = t(null),
          F = U(`XG4SURnCu`),
          ae = U(`rWREsUhNA`),
          oe = U(`GNNptgRy9`),
          se = t(null),
          z = U(`AtG4OBXlC`),
          V = t(null),
          le = U(`WVroLLywQ`),
          fe = t(null),
          me = U(`HoJdTjuSE`),
          he = t(null),
          K = U(`ipxKm8DJI`),
          J = t(null),
          _e = U(`dS8SKToWP`),
          xe = t(null),
          Ce = U(`NwlB0OStt`),
          we = t(null),
          Te = U(`GJBPQfno_`),
          Ee = t(null);
        return (
          ye({}),
          p(pe.Provider, {
            value: {
              activeVariantId: x,
              humanReadableVariantMap: Ts,
              primaryVariantId: `WQLkyLRf1`,
              variantClassNames: es,
            },
            children: h(ne, {
              id: v ?? o,
              children: [
                p(Es, {
                  value: `html body { background: var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, rgb(255, 255, 255)); }`,
                }),
                h(S.div, {
                  ...b,
                  className: I(ee, `framer-72rtr7`, g),
                  ref: i,
                  style: { ...m },
                  children: [
                    p(G, {
                      children: p(H, {
                        className: `framer-1ifdq1e-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: E,
                        nodeId: `eWKNQZ8k7`,
                        scopeId: `augiA20Il`,
                        children: p(Ye, {
                          height: `100%`,
                          id: `eWKNQZ8k7`,
                          infinite: !1,
                          intensity: 12,
                          layoutId: `eWKNQZ8k7`,
                          orientation: `vertical`,
                          smooth: !0,
                          width: `100%`,
                        }),
                      }),
                    }),
                    p(S.div, {
                      className: `framer-lpd668`,
                      "data-framer-name": `nav-trigger`,
                      id: D,
                      layout: E,
                      ref: O(D),
                    }),
                    p(S.section, {
                      className: `framer-14ez6co`,
                      "data-framer-name": `Hero`,
                      layout: E,
                      children: h(`div`, {
                        className: `framer-14vtwwh`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-syvxx9`,
                            "data-framer-name": `Text Wrapper`,
                            children: [
                              h(Do, {
                                animate: rs,
                                className: `framer-1b0ixyi`,
                                "data-border": !0,
                                "data-framer-appear-id": `1b0ixyi`,
                                "data-framer-name": `Pill`,
                                initial: is,
                                optimized: !0,
                                children: [
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        background: {
                                          alt: `Three white wavy lines in a black circle logo.`,
                                          fit: `fill`,
                                          intrinsicHeight: 100,
                                          intrinsicWidth: 100,
                                          loading: B(
                                            (d?.y || 0) + 0 + 200 + 100 + 0 + 0 + 0 + 0 + 0 + 4
                                          ),
                                          pixelHeight: 100,
                                          pixelWidth: 100,
                                          sizes: `28px`,
                                          src: `../../assets/images/Q3Qbu8y4wqItGSkflFNp7HvTg.png`,
                                        },
                                      },
                                      ywgPVL6oQ: {
                                        background: {
                                          alt: `Three white wavy lines in a black circle logo.`,
                                          fit: `fill`,
                                          intrinsicHeight: 100,
                                          intrinsicWidth: 100,
                                          loading: B(
                                            (d?.y || 0) + 0 + 200 + 120 + 0 + 0 + 0 + 0 + 0 + 4
                                          ),
                                          pixelHeight: 100,
                                          pixelWidth: 100,
                                          sizes: `28px`,
                                          src: `../../assets/images/Q3Qbu8y4wqItGSkflFNp7HvTg.png`,
                                        },
                                      },
                                    },
                                    children: p(q, {
                                      background: {
                                        alt: `Payflow favicon`,
                                        fit: `fill`,
                                        intrinsicHeight: 100,
                                        intrinsicWidth: 100,
                                        loading: B(
                                          (d?.y || 0) + 0 + 200 + 160 + 0 + 0 + 0 + 0 + 0 + 4
                                        ),
                                        pixelHeight: 100,
                                        pixelWidth: 100,
                                        sizes: `28px`,
                                        src: `../../assets/images/Q3Qbu8y4wqItGSkflFNp7HvTg.png`,
                                      },
                                      className: `framer-110q9az`,
                                    }),
                                  }),
                                  p(R, {
                                    __fromCanvasComponent: !0,
                                    children: p(a, {
                                      children: p(`p`, {
                                        className: `framer-styles-preset-s9koru`,
                                        "data-styles-preset": `DgFpGq9YU`,
                                        dir: `auto`,
                                        children: `Trusted by 12,000+ individuals and businesses`,
                                      }),
                                    }),
                                    className: `framer-18jlper`,
                                    "data-framer-name": `Text`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: h(`h1`, {
                                    className: `framer-styles-preset-zucctp`,
                                    "data-styles-preset": `dWY3RF9U8`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                    children: [
                                      `Stop chasing receipts. `,
                                      p(`br`, {}),
                                      `Start growing your business.`,
                                    ],
                                  }),
                                }),
                                className: `framer-17ti3na`,
                                "data-framer-name": `Heading`,
                                effect: ss,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(Oo, {
                                __fromCanvasComponent: !0,
                                animate: ls,
                                children: p(a, {
                                  children: p(`p`, {
                                    className: `framer-styles-preset-z9blpo`,
                                    "data-styles-preset": `DEBNUzKsl`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                    },
                                    children: `The expense management platform built for entrepreneurs, startups, and small teams who are tired of spreadsheets and manual tracking.`,
                                  }),
                                }),
                                className: `framer-1ogwfqd`,
                                "data-framer-appear-id": `1ogwfqd`,
                                "data-framer-name": `Paragraph`,
                                fonts: [`Inter`],
                                initial: us,
                                optimized: !0,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(be, {
                                links: [
                                  {
                                    href: { webPageId: `nrDPRjBGL` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `nrDPRjBGL` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `nrDPRjBGL` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        y: (d?.y || 0) + 0 + 200 + 100 + 0 + 0 + 0 + 0 + 283.4,
                                      },
                                      ywgPVL6oQ: {
                                        y: (d?.y || 0) + 0 + 200 + 120 + 0 + 0 + 0 + 0 + 283.4,
                                      },
                                    },
                                    children: p(G, {
                                      height: 49,
                                      y: (d?.y || 0) + 0 + 200 + 160 + 0 + 0 + 0 + 0 + 295.4,
                                      children: p(Ao, {
                                        animate: fs,
                                        className: `framer-xxmzwn-container`,
                                        "data-framer-appear-id": `xxmzwn`,
                                        initial: us,
                                        nodeId: `klmIZJT1J`,
                                        optimized: !0,
                                        rendersWithMotion: !0,
                                        scopeId: `augiA20Il`,
                                        children: p(Y, {
                                          breakpoint: x,
                                          overrides: {
                                            fscUm8Rg1: { p2PAKPGEq: e[2] },
                                            ywgPVL6oQ: { p2PAKPGEq: e[1] },
                                          },
                                          children: p(Ge, {
                                            height: `100%`,
                                            id: `klmIZJT1J`,
                                            layoutId: `klmIZJT1J`,
                                            Nf07IDQiu: `Get a free demo`,
                                            p2PAKPGEq: e[0],
                                            variant: $(`NDUgktqea`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            ],
                          }),
                          h(Do, {
                            animate: ps,
                            className: `framer-rosd92`,
                            "data-framer-appear-id": `rosd92`,
                            "data-framer-name": `Visual Wrapper`,
                            initial: is,
                            optimized: !0,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    background: {
                                      alt: `Laughing woman with long curly hair, holding a notebook.`,
                                      fit: `fill`,
                                      intrinsicHeight: 1061,
                                      intrinsicWidth: 852,
                                      loading: B(
                                        (d?.y || 0) + 0 + 200 + 100 + 0 + 0 + 372.4 + 0 + 0
                                      ),
                                      pixelHeight: 1061,
                                      pixelWidth: 852,
                                      sizes: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                                      src: `../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg?width=852&height=1061`,
                                      srcSet: `../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg 822w,../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg?width=852&height=1061 852w`,
                                    },
                                  },
                                  ywgPVL6oQ: {
                                    background: {
                                      alt: `Laughing woman with long curly hair, holding a notebook.`,
                                      fit: `fill`,
                                      intrinsicHeight: 1061,
                                      intrinsicWidth: 852,
                                      loading: B((d?.y || 0) + 0 + 200 + 120 + 0 + 0 + 372.4 + 0),
                                      pixelHeight: 1061,
                                      pixelWidth: 852,
                                      sizes: `max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 3, 1px)`,
                                      src: `../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg?width=852&height=1061`,
                                      srcSet: `../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg 822w,../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg?width=852&height=1061 852w`,
                                    },
                                  },
                                },
                                children: h(q, {
                                  background: {
                                    alt: `Laughing woman with long curly hair, holding a notebook.`,
                                    fit: `fill`,
                                    intrinsicHeight: 1061,
                                    intrinsicWidth: 852,
                                    loading: B((d?.y || 0) + 0 + 200 + 160 + 0 + 0 + 404.4 + 0),
                                    pixelHeight: 1061,
                                    pixelWidth: 852,
                                    sizes: `max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 3, 1px)`,
                                    src: `../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg?width=852&height=1061`,
                                    srcSet: `../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg 822w,../../assets/images/mXLGT74AMXrCDUC76H70XyIFo.jpg?width=852&height=1061 852w`,
                                  },
                                  className: `framer-lp2he7`,
                                  "data-framer-name": `Visual Hero 1`,
                                  children: [
                                    p(`div`, {
                                      className: `framer-1i0hv0r`,
                                      "data-border": !0,
                                      "data-framer-name": `Outline Box`,
                                    }),
                                    p(`div`, {
                                      className: `framer-17tri62`,
                                      "data-framer-name": `Widget 1`,
                                    }),
                                    p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          background: {
                                            alt: `Pending expense approvals list with costs and options to approve or reject.`,
                                            fit: `fill`,
                                            intrinsicHeight: 390,
                                            intrinsicWidth: 660,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                200 +
                                                100 +
                                                0 +
                                                0 +
                                                372.4 +
                                                0 +
                                                0 +
                                                226.5
                                            ),
                                            pixelHeight: 390,
                                            pixelWidth: 660,
                                            sizes: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.72, 362px)`,
                                            src: `../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg?width=660&height=390`,
                                            srcSet: `../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg 512w,../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg?width=660&height=390 660w`,
                                          },
                                          transformTemplate: hs,
                                        },
                                        ywgPVL6oQ: {
                                          background: {
                                            alt: `Pending expense approvals list with costs and options to approve or reject.`,
                                            fit: `fill`,
                                            intrinsicHeight: 390,
                                            intrinsicWidth: 660,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                200 +
                                                120 +
                                                0 +
                                                0 +
                                                372.4 +
                                                0 +
                                                320 -
                                                170.3607
                                            ),
                                            pixelHeight: 390,
                                            pixelWidth: 660,
                                            sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 3, 1px) * 0.78)`,
                                            src: `../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg?width=660&height=390`,
                                            srcSet: `../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg 512w,../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg?width=660&height=390 660w`,
                                          },
                                        },
                                      },
                                      children: p(q, {
                                        background: {
                                          alt: `Pending expense approvals list with costs and options to approve or reject.`,
                                          fit: `fill`,
                                          intrinsicHeight: 390,
                                          intrinsicWidth: 660,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              200 +
                                              160 +
                                              0 +
                                              0 +
                                              404.4 +
                                              0 +
                                              490 -
                                              177.3607
                                          ),
                                          pixelHeight: 390,
                                          pixelWidth: 660,
                                          sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 3, 1px) * 0.72)`,
                                          src: `../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg?width=660&height=390`,
                                          srcSet: `../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg 512w,../../assets/images/ag0UpfKucuKm8gxVHsEkIObwOMo.jpg?width=660&height=390 660w`,
                                        },
                                        className: `framer-ajpihx`,
                                        "data-framer-name": `Widget 2`,
                                        transformTemplate: ms,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    background: {
                                      alt: `Painting of houses, trees, and fields in a rural landscape.`,
                                      fit: `fill`,
                                      intrinsicHeight: 1105,
                                      intrinsicWidth: 1365,
                                      loading: B(
                                        (d?.y || 0) + 0 + 200 + 100 + 0 + 0 + 372.4 + 0 + 416
                                      ),
                                      pixelHeight: 1105,
                                      pixelWidth: 1365,
                                      sizes: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                                      src: `../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?width=1365&height=1105`,
                                      srcSet: `../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?scale-down-to=512&width=1365&height=1105 512w,../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg 1024w,../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?width=1365&height=1105 1365w`,
                                    },
                                  },
                                  ywgPVL6oQ: {
                                    background: {
                                      alt: `Painting of houses, trees, and fields in a rural landscape.`,
                                      fit: `fill`,
                                      intrinsicHeight: 1105,
                                      intrinsicWidth: 1365,
                                      loading: B((d?.y || 0) + 0 + 200 + 120 + 0 + 0 + 372.4 + 0),
                                      pixelHeight: 1105,
                                      pixelWidth: 1365,
                                      sizes: `max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 1.5, 1px)`,
                                      src: `../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?width=1365&height=1105`,
                                      srcSet: `../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?scale-down-to=512&width=1365&height=1105 512w,../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg 1024w,../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?width=1365&height=1105 1365w`,
                                    },
                                  },
                                },
                                children: p(q, {
                                  background: {
                                    alt: `Painting of houses, trees, and fields in a rural landscape.`,
                                    fit: `fill`,
                                    intrinsicHeight: 1105,
                                    intrinsicWidth: 1365,
                                    loading: B((d?.y || 0) + 0 + 200 + 160 + 0 + 0 + 404.4 + 0),
                                    pixelHeight: 1105,
                                    pixelWidth: 1365,
                                    sizes: `max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 1.5, 1px)`,
                                    src: `../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?width=1365&height=1105`,
                                    srcSet: `../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?scale-down-to=512&width=1365&height=1105 512w,../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg 1024w,../../assets/images/TSJEmo3HFim46DqBxHZOxuASA.jpg?width=1365&height=1105 1365w`,
                                  },
                                  className: `framer-r8zwga`,
                                  "data-framer-name": `Visual Hero 2`,
                                  children: p(`div`, {
                                    className: `framer-tb13ul`,
                                    "data-framer-name": `Widget Wrapper`,
                                    children: p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          background: {
                                            alt: `Dashboard showing Sarah's expenses, budget status, and recent transactions.`,
                                            fit: `fill`,
                                            intrinsicHeight: 958,
                                            intrinsicWidth: 1266,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                200 +
                                                100 +
                                                0 +
                                                0 +
                                                372.4 +
                                                0 +
                                                416 +
                                                44 +
                                                12
                                            ),
                                            pixelHeight: 958,
                                            pixelWidth: 1266,
                                            sizes: `max(min(min(${d?.width || `100vw`} * 0.9, 1200px) * 1.4696, 660px) - 24px, 1px)`,
                                            src: `../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?width=1266&height=958`,
                                            srcSet: `../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?scale-down-to=512&width=1266&height=958 512w,../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg 1024w,../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?width=1266&height=958 1266w`,
                                          },
                                        },
                                        ywgPVL6oQ: {
                                          background: {
                                            alt: `Dashboard showing Sarah's expenses, budget status, and recent transactions.`,
                                            fit: `fill`,
                                            intrinsicHeight: 958,
                                            intrinsicWidth: 1266,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                200 +
                                                120 +
                                                0 +
                                                0 +
                                                372.4 +
                                                0 +
                                                40 +
                                                12
                                            ),
                                            pixelHeight: 958,
                                            pixelWidth: 1266,
                                            sizes: `max(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 1.5, 1px) - 24px, 1px)`,
                                            src: `../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?width=1266&height=958`,
                                            srcSet: `../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?scale-down-to=512&width=1266&height=958 512w,../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg 1024w,../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?width=1266&height=958 1266w`,
                                          },
                                        },
                                      },
                                      children: p(q, {
                                        background: {
                                          alt: `Dashboard showing Sarah's expenses, budget status, and recent transactions.`,
                                          fit: `fill`,
                                          intrinsicHeight: 958,
                                          intrinsicWidth: 1266,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              200 +
                                              160 +
                                              0 +
                                              0 +
                                              404.4 +
                                              0 +
                                              60 +
                                              16
                                          ),
                                          pixelHeight: 958,
                                          pixelWidth: 1266,
                                          sizes: `max(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 1.5, 1px) - 32px, 1px)`,
                                          src: `../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?width=1266&height=958`,
                                          srcSet: `../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?scale-down-to=512&width=1266&height=958 512w,../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg 1024w,../../assets/images/ukrBv5NrrzKfRN85WXHmuQicDk.jpg?width=1266&height=958 1266w`,
                                        },
                                        className: `framer-5nro3c`,
                                        "data-framer-name": `Widget 3`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          p(Y, {
                            breakpoint: x,
                            overrides: {
                              fscUm8Rg1: { y: (d?.y || 0) + 0 + 200 + 100 + 0 + 0 + 1228.4 },
                              ywgPVL6oQ: { y: (d?.y || 0) + 0 + 200 + 120 + 0 + 0 + 732.4 },
                            },
                            children: p(G, {
                              height: 111,
                              width: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                              y: (d?.y || 0) + 0 + 200 + 160 + 0 + 0 + 954.4,
                              children: p(H, {
                                className: `framer-1t7pfdo-container`,
                                nodeId: `aDwk8xFqZ`,
                                scopeId: `augiA20Il`,
                                children: p(bt, {
                                  height: `100%`,
                                  id: `aDwk8xFqZ`,
                                  layoutId: `aDwk8xFqZ`,
                                  style: { width: `100%` },
                                  variant: $(`oQA9WEfNu`),
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          p(Y, {
                            breakpoint: x,
                            overrides: {
                              fscUm8Rg1: {
                                height: 320,
                                y: (d?.y || 0) + 0 + 200 + 100 + 0 + 0 + 1379.4,
                              },
                              ywgPVL6oQ: { y: (d?.y || 0) + 0 + 200 + 120 + 0 + 0 + 883.4 },
                            },
                            children: p(G, {
                              height: 165,
                              width: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                              y: (d?.y || 0) + 0 + 200 + 160 + 0 + 0 + 1125.4,
                              children: p(H, {
                                className: `framer-1ra2xy9-container`,
                                nodeId: `GuLWk7t1j`,
                                scopeId: `augiA20Il`,
                                children: p(Y, {
                                  breakpoint: x,
                                  overrides: { fscUm8Rg1: { variant: $(`u5bkvyLAe`) } },
                                  children: p(_t, {
                                    C8LZOrcfM: !0,
                                    height: `100%`,
                                    id: `GuLWk7t1j`,
                                    j4steUGTW: !0,
                                    layoutId: `GuLWk7t1j`,
                                    style: { height: `100%`, width: `100%` },
                                    variant: $(`aSQd84qwg`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-oaz764`,
                      "data-framer-name": `Features`,
                      id: re,
                      layout: E,
                      ref: k,
                      children: h(`div`, {
                        className: `framer-hu0qi8`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-18eappw`,
                            "data-framer-name": `Title Wrapper`,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    y: (d?.y || 0) + 0 + 2079.4 + 80 + 0 + 0 + 0 + 0 + 0,
                                  },
                                  ywgPVL6oQ: {
                                    y: (d?.y || 0) + 0 + 1448.4 + 80 + 0 + 0 + 0 + 0 + 0,
                                  },
                                },
                                children: p(G, {
                                  height: 18,
                                  y: (d?.y || 0) + 0 + 1770.4 + 120 + 0 + 0 + 0 + 0 + 0,
                                  children: p(H, {
                                    className: `framer-1cpnpul-container`,
                                    nodeId: `ffBjEsHaX`,
                                    scopeId: `augiA20Il`,
                                    children: p(ft, {
                                      GV8NQS9He: `Feature`,
                                      height: `100%`,
                                      id: `ffBjEsHaX`,
                                      layoutId: `ffBjEsHaX`,
                                      variant: $(`ihR3cfVDT`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: h(`h2`, {
                                    className: `framer-styles-preset-dpkcyd`,
                                    "data-styles-preset": `rPFGBCgWm`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                    },
                                    children: [
                                      `Everything you need. `,
                                      p(`br`, {}),
                                      `Nothing you don't.`,
                                    ],
                                  }),
                                }),
                                className: `framer-1eswliq`,
                                "data-framer-name": `Heading`,
                                effect: gs,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(Po, {
                                __framer__animate: { transition: os },
                                __framer__animateOnce: !0,
                                __framer__enter: _s,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0.5,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 0.8,
                                children: p(a, {
                                  children: p(`p`, {
                                    className: `framer-styles-preset-z9blpo`,
                                    "data-styles-preset": `DEBNUzKsl`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                    },
                                    children: `Built for speed, designed for simplicity. Every feature earns its place.`,
                                  }),
                                }),
                                className: `framer-yunshi`,
                                "data-framer-name": `Paragraph`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          h(`div`, {
                            className: `framer-28b0cn`,
                            "data-framer-name": `Content Wrapper`,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    background: {
                                      alt: `Watercolor painting of a cloudy mountain landscape.`,
                                      fit: `fill`,
                                      intrinsicHeight: 3548,
                                      intrinsicWidth: 4716,
                                      loading: B(
                                        (d?.y || 0) + 0 + 2079.4 + 80 + 0 + 0 + 307.2 + 0 + 0
                                      ),
                                      pixelHeight: 3548,
                                      pixelWidth: 4716,
                                      sizes: `max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px)`,
                                      src: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548`,
                                      srcSet: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=512&width=4716&height=3548 512w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg 1024w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=2048&width=4716&height=3548 2048w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=4096&width=4716&height=3548 4096w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548 4716w`,
                                    },
                                  },
                                  ywgPVL6oQ: {
                                    background: {
                                      alt: `Watercolor painting of a cloudy mountain landscape.`,
                                      fit: `fill`,
                                      intrinsicHeight: 3548,
                                      intrinsicWidth: 4716,
                                      loading: B(
                                        (d?.y || 0) + 0 + 1448.4 + 80 + 0 + 0 + 307.2 + 0 + 0
                                      ),
                                      pixelHeight: 3548,
                                      pixelWidth: 4716,
                                      sizes: `max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px)`,
                                      src: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548`,
                                      srcSet: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=512&width=4716&height=3548 512w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg 1024w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=2048&width=4716&height=3548 2048w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=4096&width=4716&height=3548 4096w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548 4716w`,
                                    },
                                  },
                                },
                                children: h(q, {
                                  background: {
                                    alt: `Watercolor painting of a cloudy mountain landscape.`,
                                    fit: `fill`,
                                    intrinsicHeight: 3548,
                                    intrinsicWidth: 4716,
                                    loading: B(
                                      (d?.y || 0) + 0 + 1770.4 + 120 + 0 + 0 + 335.2 + 0 + 0
                                    ),
                                    pixelHeight: 3548,
                                    pixelWidth: 4716,
                                    sizes: `max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px)`,
                                    src: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548`,
                                    srcSet: `../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=512&width=4716&height=3548 512w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg 1024w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=2048&width=4716&height=3548 2048w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?scale-down-to=4096&width=4716&height=3548 4096w,../../assets/images/t0lBfK2WrmNH2l9nOjLOyV5cxE.jpg?width=4716&height=3548 4716w`,
                                  },
                                  className: `framer-17ej8su`,
                                  "data-framer-name": `Feature 1`,
                                  children: [
                                    p(`div`, {
                                      className: `framer-10345v4`,
                                      "data-framer-name": `Overlay`,
                                    }),
                                    h(`div`, {
                                      className: `framer-zut9jk`,
                                      "data-framer-name": `Text Wrapper`,
                                      children: [
                                        p(R, {
                                          __fromCanvasComponent: !0,
                                          children: p(a, {
                                            children: p(`h3`, {
                                              className: `framer-styles-preset-5rsbti`,
                                              "data-styles-preset": `bFWi8RvY9`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-alignment": `left`,
                                                "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                              },
                                              children: `AI Receipt Capture`,
                                            }),
                                          }),
                                          className: `framer-1ohlkjf`,
                                          "data-framer-name": `Heading`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        p(R, {
                                          __fromCanvasComponent: !0,
                                          children: p(a, {
                                            children: p(`p`, {
                                              className: `framer-styles-preset-z9blpo`,
                                              "data-styles-preset": `DEBNUzKsl`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-alignment": `left`,
                                                "--framer-text-color": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                              },
                                              children: `Snap a photo, forward an email, or upload a PDF. AI extracts vendor, amount, date, and category in under 3 seconds with 99% accuracy.`,
                                            }),
                                          }),
                                          className: `framer-1ssz2vz`,
                                          "data-framer-name": `Paragraph`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    p(`div`, {
                                      className: `framer-1mi8teo`,
                                      "data-framer-name": `Graphic Wrapper`,
                                      children: p(Fo, {
                                        __framer__animate: { transition: ns },
                                        __framer__animateOnce: !0,
                                        __framer__enter: _s,
                                        __framer__styleAppearEffectEnabled: !0,
                                        __framer__threshold: 0,
                                        __perspectiveFX: !1,
                                        __targetOpacity: 1,
                                        className: `framer-1g1gafq`,
                                        "data-framer-name": `Mobile Wrapper`,
                                        children: p(Y, {
                                          breakpoint: x,
                                          overrides: {
                                            fscUm8Rg1: {
                                              background: {
                                                alt: `Digital receipt processed by AI for Amazon Web Services, $842.00.`,
                                                fit: `fill`,
                                                intrinsicHeight: 949,
                                                intrinsicWidth: 538.5,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    2079.4 +
                                                    80 +
                                                    0 +
                                                    0 +
                                                    307.2 +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    212.4 +
                                                    0 +
                                                    0 +
                                                    12
                                                ),
                                                pixelHeight: 1898,
                                                pixelWidth: 1077,
                                                positionX: `center`,
                                                positionY: `top`,
                                                sizes: `181.9515px`,
                                                src: `../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg?width=1077&height=1898`,
                                                srcSet: `../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg 581w,../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg?width=1077&height=1898 1077w`,
                                              },
                                            },
                                            ywgPVL6oQ: {
                                              background: {
                                                alt: `Digital receipt processed by AI for Amazon Web Services, $842.00.`,
                                                fit: `fill`,
                                                intrinsicHeight: 949,
                                                intrinsicWidth: 538.5,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    1448.4 +
                                                    80 +
                                                    0 +
                                                    0 +
                                                    307.2 +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    220.4 +
                                                    0 +
                                                    0 +
                                                    12
                                                ),
                                                pixelHeight: 1898,
                                                pixelWidth: 1077,
                                                positionX: `center`,
                                                positionY: `top`,
                                                sizes: `200.6886px`,
                                                src: `../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg?width=1077&height=1898`,
                                                srcSet: `../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg 581w,../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg?width=1077&height=1898 1077w`,
                                              },
                                            },
                                          },
                                          children: p(q, {
                                            background: {
                                              alt: `Digital receipt processed by AI for Amazon Web Services, $842.00.`,
                                              fit: `fill`,
                                              intrinsicHeight: 949,
                                              intrinsicWidth: 538.5,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  1770.4 +
                                                  120 +
                                                  0 +
                                                  0 +
                                                  335.2 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  236.4 +
                                                  0 +
                                                  21.008 +
                                                  12
                                              ),
                                              pixelHeight: 1898,
                                              pixelWidth: 1077,
                                              positionX: `center`,
                                              positionY: `top`,
                                              sizes: `289.6384px`,
                                              src: `../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg?width=1077&height=1898`,
                                              srcSet: `../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg 581w,../../assets/images/UypTyFi4R5nXmDWJYptb9WAPy8c.jpg?width=1077&height=1898 1077w`,
                                            },
                                            className: `framer-9v5ept`,
                                            "data-framer-name": `Mobile Preview`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              h(`div`, {
                                className: `framer-1cbktk3`,
                                "data-framer-name": `Feature 2`,
                                children: [
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        background: {
                                          alt: `Grid of tiny white squares.`,
                                          backgroundSize: 1.3,
                                          fit: `tile`,
                                          intrinsicHeight: 800,
                                          intrinsicWidth: 800,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              2079.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              521.29 +
                                              -8
                                          ),
                                          pixelHeight: 1200,
                                          pixelWidth: 1200,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) + 15px)`,
                                          src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                          srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                        },
                                      },
                                      ywgPVL6oQ: {
                                        background: {
                                          alt: `Grid of tiny white squares.`,
                                          backgroundSize: 1.3,
                                          fit: `tile`,
                                          intrinsicHeight: 800,
                                          intrinsicWidth: 800,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              1448.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              0 +
                                              -8
                                          ),
                                          pixelHeight: 1200,
                                          pixelWidth: 1200,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) + 15px)`,
                                          src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                          srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                        },
                                      },
                                    },
                                    children: p(q, {
                                      background: {
                                        alt: `Grid of tiny white squares.`,
                                        backgroundSize: 1.3,
                                        fit: `tile`,
                                        intrinsicHeight: 800,
                                        intrinsicWidth: 800,
                                        loading: B(
                                          (d?.y || 0) +
                                            0 +
                                            1770.4 +
                                            120 +
                                            0 +
                                            0 +
                                            335.2 +
                                            0 +
                                            0 +
                                            -8
                                        ),
                                        pixelHeight: 1200,
                                        pixelWidth: 1200,
                                        positionX: `left`,
                                        positionY: `top`,
                                        sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) + 15px)`,
                                        src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                        srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                      },
                                      className: `framer-fcygsm`,
                                      "data-framer-name": `BG Pattern`,
                                    }),
                                  }),
                                  h(`div`, {
                                    className: `framer-11i550`,
                                    "data-framer-name": `Text Wrapper`,
                                    children: [
                                      p(R, {
                                        __fromCanvasComponent: !0,
                                        children: p(a, {
                                          children: p(`h3`, {
                                            className: `framer-styles-preset-5rsbti`,
                                            "data-styles-preset": `bFWi8RvY9`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                            },
                                            children: `Tax Compliance`,
                                          }),
                                        }),
                                        className: `framer-1td9qp7`,
                                        "data-framer-name": `Heading`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      p(R, {
                                        __fromCanvasComponent: !0,
                                        children: p(a, {
                                          children: p(`p`, {
                                            className: `framer-styles-preset-z9blpo`,
                                            "data-styles-preset": `DEBNUzKsl`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                            },
                                            children: `Automatic categorization for tax deductions. Export reports with one click.`,
                                          }),
                                        }),
                                        className: `framer-2ryyaj`,
                                        "data-framer-name": `Paragraph`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  h(`div`, {
                                    className: `framer-lzdov`,
                                    "data-framer-name": `Graphic Wrapper`,
                                    children: [
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            background: {
                                              alt: `Tax deductible amount of $8,420, auto-categorized and ready.`,
                                              fit: `fill`,
                                              intrinsicHeight: 447,
                                              intrinsicWidth: 736,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  2079.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  521.29 +
                                                  0 +
                                                  212.4 +
                                                  5.4281
                                              ),
                                              pixelHeight: 447,
                                              pixelWidth: 736,
                                              sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) * 0.27)`,
                                              src: `../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png?width=736&height=447`,
                                              srcSet: `../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png 512w,../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png?width=736&height=447 736w`,
                                            },
                                          },
                                          ywgPVL6oQ: {
                                            background: {
                                              alt: `Tax deductible amount of $8,420, auto-categorized and ready.`,
                                              fit: `fill`,
                                              intrinsicHeight: 447,
                                              intrinsicWidth: 736,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  1448.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  220.4 +
                                                  -16.65
                                              ),
                                              pixelHeight: 447,
                                              pixelWidth: 736,
                                              sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.2801)`,
                                              src: `../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png?width=736&height=447`,
                                              srcSet: `../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png 512w,../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png?width=736&height=447 736w`,
                                            },
                                          },
                                        },
                                        children: p(Io, {
                                          __framer__animate: { transition: vs },
                                          __framer__animateOnce: !0,
                                          __framer__enter: _s,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          background: {
                                            alt: `Tax deductible amount of $8,420, auto-categorized and ready.`,
                                            fit: `fill`,
                                            intrinsicHeight: 447,
                                            intrinsicWidth: 736,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                1770.4 +
                                                120 +
                                                0 +
                                                0 +
                                                335.2 +
                                                0 +
                                                0 +
                                                0 +
                                                236.4 +
                                                12.7519
                                            ),
                                            pixelHeight: 447,
                                            pixelWidth: 736,
                                            sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.2801)`,
                                            src: `../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png?width=736&height=447`,
                                            srcSet: `../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png 512w,../../assets/images/y65cLRRGHJZ4vezmyyyw5CksgE.png?width=736&height=447 736w`,
                                          },
                                          className: `framer-jmei83`,
                                          "data-framer-name": `Widget 1`,
                                          transformTemplate: hs,
                                        }),
                                      }),
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            background: {
                                              alt: `Tax report for 2026 with $8,420 total deductible expenses.`,
                                              fit: `fill`,
                                              intrinsicHeight: 844,
                                              intrinsicWidth: 976,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  2079.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  521.29 +
                                                  0 +
                                                  212.4 +
                                                  -23.7946
                                              ),
                                              pixelHeight: 844,
                                              pixelWidth: 976,
                                              sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) * 0.38)`,
                                              src: `../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png?width=976&height=844`,
                                              srcSet: `../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png 512w,../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png?width=976&height=844 976w`,
                                            },
                                            transformTemplate: hs,
                                          },
                                          ywgPVL6oQ: {
                                            background: {
                                              alt: `Tax report for 2026 with $8,420 total deductible expenses.`,
                                              fit: `fill`,
                                              intrinsicHeight: 844,
                                              intrinsicWidth: 976,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  1448.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  220.4 +
                                                  -63.0818
                                              ),
                                              pixelHeight: 844,
                                              pixelWidth: 976,
                                              sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.39)`,
                                              src: `../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png?width=976&height=844`,
                                              srcSet: `../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png 512w,../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png?width=976&height=844 976w`,
                                            },
                                            transformTemplate: hs,
                                          },
                                        },
                                        children: p(Io, {
                                          __framer__animate: { transition: ds },
                                          __framer__animateOnce: !0,
                                          __framer__enter: ys,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          background: {
                                            alt: `Tax report for 2026 with $8,420 total deductible expenses.`,
                                            fit: `fill`,
                                            intrinsicHeight: 844,
                                            intrinsicWidth: 976,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                1770.4 +
                                                120 +
                                                0 +
                                                0 +
                                                335.2 +
                                                0 +
                                                0 +
                                                0 +
                                                236.4 +
                                                0
                                            ),
                                            pixelHeight: 844,
                                            pixelWidth: 976,
                                            sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.39)`,
                                            src: `../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png?width=976&height=844`,
                                            srcSet: `../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png 512w,../../assets/images/RqWieFwHqlBXiGIfXXmedBGcUG0.png?width=976&height=844 976w`,
                                          },
                                          className: `framer-1aheyyr`,
                                          "data-framer-name": `Widget 2`,
                                          transformTemplate: ms,
                                        }),
                                      }),
                                    ],
                                  }),
                                  p(`div`, {
                                    className: `framer-sq8ppg`,
                                    "data-framer-name": `Overlay`,
                                  }),
                                ],
                              }),
                              h(`div`, {
                                className: `framer-in77hx`,
                                "data-framer-name": `Feature 3`,
                                children: [
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        background: {
                                          alt: `Grid of tiny white squares.`,
                                          backgroundSize: 1.3,
                                          fit: `tile`,
                                          intrinsicHeight: 800,
                                          intrinsicWidth: 800,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              2079.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              834.064 +
                                              -9.5
                                          ),
                                          pixelHeight: 1200,
                                          pixelWidth: 1200,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) + 15px)`,
                                          src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                          srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                        },
                                      },
                                      ywgPVL6oQ: {
                                        background: {
                                          alt: `Grid of tiny white squares.`,
                                          backgroundSize: 1.3,
                                          fit: `tile`,
                                          intrinsicHeight: 800,
                                          intrinsicWidth: 800,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              1448.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              298.8 +
                                              -9.5
                                          ),
                                          pixelHeight: 1200,
                                          pixelWidth: 1200,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) + 15px)`,
                                          src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                          srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                        },
                                      },
                                    },
                                    children: p(q, {
                                      background: {
                                        alt: `Grid of tiny white squares.`,
                                        backgroundSize: 1.3,
                                        fit: `tile`,
                                        intrinsicHeight: 800,
                                        intrinsicWidth: 800,
                                        loading: B(
                                          (d?.y || 0) +
                                            0 +
                                            1770.4 +
                                            120 +
                                            0 +
                                            0 +
                                            335.2 +
                                            0 +
                                            388.8 +
                                            -9.5
                                        ),
                                        pixelHeight: 1200,
                                        pixelWidth: 1200,
                                        positionX: `left`,
                                        positionY: `top`,
                                        sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) + 15px)`,
                                        src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                        srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                      },
                                      className: `framer-1jqq2e1`,
                                      "data-framer-name": `BG Pattern`,
                                    }),
                                  }),
                                  h(`div`, {
                                    className: `framer-8ijjy9`,
                                    "data-framer-name": `Text Wrapper`,
                                    children: [
                                      p(R, {
                                        __fromCanvasComponent: !0,
                                        children: p(a, {
                                          children: p(`h3`, {
                                            className: `framer-styles-preset-5rsbti`,
                                            "data-styles-preset": `bFWi8RvY9`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                            },
                                            children: `Smart Approvals`,
                                          }),
                                        }),
                                        className: `framer-hx0lh5`,
                                        "data-framer-name": `Heading`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      p(R, {
                                        __fromCanvasComponent: !0,
                                        children: p(a, {
                                          children: p(`p`, {
                                            className: `framer-styles-preset-z9blpo`,
                                            "data-styles-preset": `DEBNUzKsl`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                            },
                                            children: `Rules auto-approve below thresholds. Only review what actually needs your attention.`,
                                          }),
                                        }),
                                        className: `framer-ckebqq`,
                                        "data-framer-name": `Paragraph`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  h(`div`, {
                                    className: `framer-751jod`,
                                    "data-framer-name": `Graphic Wrapper`,
                                    children: [
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            background: {
                                              alt: `Sarah Chen, auto-approved $84.`,
                                              fit: `fill`,
                                              intrinsicHeight: 135,
                                              intrinsicWidth: 627,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  2079.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  834.064 +
                                                  0 +
                                                  212.4 +
                                                  0 +
                                                  -57.563
                                              ),
                                              pixelHeight: 135,
                                              pixelWidth: 627,
                                              sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) * 0.47)`,
                                              src: `../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png?width=627&height=135`,
                                              srcSet: `../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png 512w,../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png?width=627&height=135 627w`,
                                            },
                                          },
                                          ywgPVL6oQ: {
                                            background: {
                                              alt: `Sarah Chen, auto-approved $84.`,
                                              fit: `fill`,
                                              intrinsicHeight: 135,
                                              intrinsicWidth: 627,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  1448.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  298.8 +
                                                  0 +
                                                  220.4 +
                                                  0 +
                                                  -68.55
                                              ),
                                              pixelHeight: 135,
                                              pixelWidth: 627,
                                              sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.48)`,
                                              src: `../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png?width=627&height=135`,
                                              srcSet: `../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png 512w,../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png?width=627&height=135 627w`,
                                            },
                                          },
                                        },
                                        children: p(Io, {
                                          __framer__animate: { transition: vs },
                                          __framer__animateOnce: !0,
                                          __framer__enter: _s,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          background: {
                                            alt: `Sarah Chen, auto-approved $84.`,
                                            fit: `fill`,
                                            intrinsicHeight: 135,
                                            intrinsicWidth: 627,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                1770.4 +
                                                120 +
                                                0 +
                                                0 +
                                                335.2 +
                                                0 +
                                                388.8 +
                                                0 +
                                                236.4 +
                                                0 +
                                                -31.55
                                            ),
                                            pixelHeight: 135,
                                            pixelWidth: 627,
                                            sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.48)`,
                                            src: `../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png?width=627&height=135`,
                                            srcSet: `../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png 512w,../../assets/images/BQ9KdfWsFBYyoflMw2zZtpkmgyw.png?width=627&height=135 627w`,
                                          },
                                          className: `framer-ta0ov`,
                                          "data-framer-name": `Widget 1`,
                                        }),
                                      }),
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            background: {
                                              alt: `Alex Martinez expense for $156 for client dinner with Approve/Deny buttons.`,
                                              fit: `fill`,
                                              intrinsicHeight: 273,
                                              intrinsicWidth: 782,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  2079.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  834.064 +
                                                  0 +
                                                  212.4 +
                                                  0 +
                                                  10.437
                                              ),
                                              pixelHeight: 273,
                                              pixelWidth: 782,
                                              sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) * 0.58)`,
                                              src: `../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png?width=782&height=273`,
                                              srcSet: `../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png 512w,../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png?width=782&height=273 782w`,
                                            },
                                          },
                                          ywgPVL6oQ: {
                                            background: {
                                              alt: `Alex Martinez expense for $156 for client dinner with Approve/Deny buttons.`,
                                              fit: `fill`,
                                              intrinsicHeight: 273,
                                              intrinsicWidth: 782,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  1448.4 +
                                                  80 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  298.8 +
                                                  0 +
                                                  220.4 +
                                                  0 +
                                                  -0.55
                                              ),
                                              pixelHeight: 273,
                                              pixelWidth: 782,
                                              sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.57)`,
                                              src: `../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png?width=782&height=273`,
                                              srcSet: `../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png 512w,../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png?width=782&height=273 782w`,
                                            },
                                          },
                                        },
                                        children: p(Io, {
                                          __framer__animate: { transition: ds },
                                          __framer__animateOnce: !0,
                                          __framer__enter: _s,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          background: {
                                            alt: `Alex Martinez expense for $156 for client dinner with Approve/Deny buttons.`,
                                            fit: `fill`,
                                            intrinsicHeight: 273,
                                            intrinsicWidth: 782,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                1770.4 +
                                                120 +
                                                0 +
                                                0 +
                                                335.2 +
                                                0 +
                                                388.8 +
                                                0 +
                                                236.4 +
                                                0 +
                                                36.45
                                            ),
                                            pixelHeight: 273,
                                            pixelWidth: 782,
                                            sizes: `calc(max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 0.57)`,
                                            src: `../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png?width=782&height=273`,
                                            srcSet: `../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png 512w,../../assets/images/8DQiEUcrNJEwtuoLGeNlBf4mPk.png?width=782&height=273 782w`,
                                          },
                                          className: `framer-l73dzc`,
                                          "data-framer-name": `Widget 2`,
                                        }),
                                      }),
                                    ],
                                  }),
                                  p(`div`, {
                                    className: `framer-2nv5mc`,
                                    "data-framer-name": `Overlay`,
                                  }),
                                ],
                              }),
                              h(`div`, {
                                className: `framer-6fe2vq`,
                                "data-framer-name": `Feature 4`,
                                children: [
                                  h(`div`, {
                                    className: `framer-6pfsli`,
                                    "data-framer-name": `Text Wrapper`,
                                    children: [
                                      p(R, {
                                        __fromCanvasComponent: !0,
                                        children: p(a, {
                                          children: p(`h3`, {
                                            className: `framer-styles-preset-5rsbti`,
                                            "data-styles-preset": `bFWi8RvY9`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                            },
                                            children: `Real-time Analytics`,
                                          }),
                                        }),
                                        className: `framer-1oyydj9`,
                                        "data-framer-name": `Heading`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      p(R, {
                                        __fromCanvasComponent: !0,
                                        children: p(a, {
                                          children: p(`p`, {
                                            className: `framer-styles-preset-z9blpo`,
                                            "data-styles-preset": `DEBNUzKsl`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                            },
                                            children: `Live burn rate, budget vs. actual, category breakdowns updated every minute.`,
                                          }),
                                        }),
                                        className: `framer-1xy23q6`,
                                        "data-framer-name": `Paragraph`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        background: {
                                          alt: `Watercolor landscape: calm lake reflecting mountains under a pale sky.`,
                                          fit: `fill`,
                                          intrinsicHeight: 569,
                                          intrinsicWidth: 960,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              2079.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              1146.838 +
                                              8 +
                                              212.4
                                          ),
                                          pixelHeight: 569,
                                          pixelWidth: 960,
                                          sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) - 16px)`,
                                          src: `../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg`,
                                          srcSet: `../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg?scale-down-to=512&width=960&height=569 512w,../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg 960w`,
                                        },
                                      },
                                      ywgPVL6oQ: {
                                        background: {
                                          alt: `Watercolor landscape: calm lake reflecting mountains under a pale sky.`,
                                          fit: `fill`,
                                          intrinsicHeight: 569,
                                          intrinsicWidth: 960,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              1448.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              597.6 +
                                              16
                                          ),
                                          pixelHeight: 569,
                                          pixelWidth: 960,
                                          sizes: `calc((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 2 - 24px) * 0.62)`,
                                          src: `../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg`,
                                          srcSet: `../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg?scale-down-to=512&width=960&height=569 512w,../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg 960w`,
                                        },
                                      },
                                    },
                                    children: h(q, {
                                      background: {
                                        alt: `Watercolor landscape: calm lake reflecting mountains under a pale sky.`,
                                        fit: `fill`,
                                        intrinsicHeight: 569,
                                        intrinsicWidth: 960,
                                        loading: B(
                                          (d?.y || 0) +
                                            0 +
                                            1770.4 +
                                            120 +
                                            0 +
                                            0 +
                                            335.2 +
                                            0 +
                                            777.6 +
                                            16
                                        ),
                                        pixelHeight: 569,
                                        pixelWidth: 960,
                                        sizes: `calc((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 2 - 36px) * 0.62)`,
                                        src: `../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg`,
                                        srcSet: `../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg?scale-down-to=512&width=960&height=569 512w,../../assets/images/VX70ESppP7X8NVel3gq09PoyNiw.jpg 960w`,
                                      },
                                      className: `framer-y1wm5p`,
                                      "data-framer-name": `Visual Wrapper`,
                                      children: [
                                        p(Y, {
                                          breakpoint: x,
                                          overrides: {
                                            fscUm8Rg1: {
                                              background: {
                                                alt: `Analytics dashboard widget showing Budget Velocity metrics of $245 per hour with spending rate bar charts`,
                                                fit: `fill`,
                                                intrinsicHeight: 116,
                                                intrinsicWidth: 676,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    2079.4 +
                                                    80 +
                                                    0 +
                                                    0 +
                                                    307.2 +
                                                    0 +
                                                    1146.838 +
                                                    8 +
                                                    212.4 +
                                                    0 +
                                                    -67.8695
                                                ),
                                                pixelHeight: 116,
                                                pixelWidth: 676,
                                                sizes: `calc((max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) - 16px) * 0.58)`,
                                                src: `../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png?width=676&height=116`,
                                                srcSet: `../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png 512w,../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png?width=676&height=116 676w`,
                                              },
                                            },
                                            ywgPVL6oQ: {
                                              background: {
                                                alt: `Analytics dashboard widget showing Budget Velocity metrics of $245 per hour with spending rate bar charts`,
                                                fit: `fill`,
                                                intrinsicHeight: 116,
                                                intrinsicWidth: 676,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    1448.4 +
                                                    80 +
                                                    0 +
                                                    0 +
                                                    307.2 +
                                                    0 +
                                                    597.6 +
                                                    16 +
                                                    0 +
                                                    -5.05
                                                ),
                                                pixelHeight: 116,
                                                pixelWidth: 676,
                                                sizes: `calc((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 2 - 24px) * 0.3073)`,
                                                src: `../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png?width=676&height=116`,
                                                srcSet: `../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png 512w,../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png?width=676&height=116 676w`,
                                              },
                                            },
                                          },
                                          children: p(Io, {
                                            __framer__animate: { transition: ns },
                                            __framer__animateOnce: !0,
                                            __framer__enter: _s,
                                            __framer__styleAppearEffectEnabled: !0,
                                            __framer__threshold: 0,
                                            __perspectiveFX: !1,
                                            __targetOpacity: 1,
                                            background: {
                                              alt: `Analytics dashboard widget showing Budget Velocity metrics of $245 per hour with spending rate bar charts`,
                                              fit: `fill`,
                                              intrinsicHeight: 116,
                                              intrinsicWidth: 676,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  1770.4 +
                                                  120 +
                                                  0 +
                                                  0 +
                                                  335.2 +
                                                  0 +
                                                  777.6 +
                                                  16 +
                                                  0 +
                                                  54.95
                                              ),
                                              pixelHeight: 116,
                                              pixelWidth: 676,
                                              sizes: `calc((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 2 - 36px) * 0.3073)`,
                                              src: `../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png?width=676&height=116`,
                                              srcSet: `../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png 512w,../../assets/images/GhVgGIzO855dkHWEGtQagY6C4c.png?width=676&height=116 676w`,
                                            },
                                            className: `framer-1x2hnxh`,
                                            "data-framer-name": `Widget 1`,
                                          }),
                                        }),
                                        p(Fo, {
                                          __framer__animate: { transition: vs },
                                          __framer__animateOnce: !0,
                                          __framer__enter: ys,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          className: `framer-tr1eos`,
                                          "data-framer-name": `Widget Wrapper`,
                                          children: p(Y, {
                                            breakpoint: x,
                                            overrides: {
                                              fscUm8Rg1: {
                                                background: {
                                                  alt: `Hourly spending rate chart with 3PM peak activity and category velocities.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 668,
                                                  intrinsicWidth: 1128,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      2079.4 +
                                                      80 +
                                                      0 +
                                                      0 +
                                                      307.2 +
                                                      0 +
                                                      1146.838 +
                                                      8 +
                                                      212.4 +
                                                      0 +
                                                      10.6305 +
                                                      10
                                                  ),
                                                  pixelHeight: 668,
                                                  pixelWidth: 1128,
                                                  sizes: `max((max(min(${d?.width || `100vw`} * 0.9, 1200px), 50px) - 16px) * 0.84 - 20px, 1px)`,
                                                  src: `../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?width=1128&height=668`,
                                                  srcSet: `../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg 512w,../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?scale-down-to=1024&width=1128&height=668 1024w,../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?width=1128&height=668 1128w`,
                                                },
                                              },
                                              ywgPVL6oQ: {
                                                background: {
                                                  alt: `Hourly spending rate chart with 3PM peak activity and category velocities.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 668,
                                                  intrinsicWidth: 1128,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      1448.4 +
                                                      80 +
                                                      0 +
                                                      0 +
                                                      307.2 +
                                                      0 +
                                                      597.6 +
                                                      16 +
                                                      0 +
                                                      73.45 +
                                                      10
                                                  ),
                                                  pixelHeight: 668,
                                                  pixelWidth: 1128,
                                                  sizes: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 2 - 24px) * 0.496 - 20px, 1px)`,
                                                  src: `../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?width=1128&height=668`,
                                                  srcSet: `../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg 512w,../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?scale-down-to=1024&width=1128&height=668 1024w,../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?width=1128&height=668 1128w`,
                                                },
                                              },
                                            },
                                            children: p(q, {
                                              background: {
                                                alt: `Hourly spending rate chart with 3PM peak activity and category velocities.`,
                                                fit: `fill`,
                                                intrinsicHeight: 668,
                                                intrinsicWidth: 1128,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    1770.4 +
                                                    120 +
                                                    0 +
                                                    0 +
                                                    335.2 +
                                                    0 +
                                                    777.6 +
                                                    16 +
                                                    0 +
                                                    133.45 +
                                                    10
                                                ),
                                                pixelHeight: 668,
                                                pixelWidth: 1128,
                                                sizes: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 16px) / 2, 50px) * 2 - 36px) * 0.4402 - 20px, 1px)`,
                                                src: `../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?width=1128&height=668`,
                                                srcSet: `../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg 512w,../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?scale-down-to=1024&width=1128&height=668 1024w,../../assets/images/DnHdVvqxlNDwAbMsCL5JgkcDg.jpg?width=1128&height=668 1128w`,
                                              },
                                              className: `framer-11zrfl1`,
                                              "data-framer-name": `Widget 2`,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        background: {
                                          alt: `Grid of tiny white squares.`,
                                          backgroundSize: 1.3,
                                          fit: `tile`,
                                          intrinsicHeight: 800,
                                          intrinsicWidth: 800,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              2079.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              1146.838 +
                                              -23.4195
                                          ),
                                          pixelHeight: 1200,
                                          pixelWidth: 1200,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `1080px`,
                                          src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                          srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                        },
                                      },
                                      ywgPVL6oQ: {
                                        background: {
                                          alt: `Grid of tiny white squares.`,
                                          backgroundSize: 1.3,
                                          fit: `tile`,
                                          intrinsicHeight: 800,
                                          intrinsicWidth: 800,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              1448.4 +
                                              80 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              597.6 +
                                              -58.8
                                          ),
                                          pixelHeight: 1200,
                                          pixelWidth: 1200,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `1080px`,
                                          src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                          srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                        },
                                      },
                                    },
                                    children: p(q, {
                                      background: {
                                        alt: `Grid of tiny white squares.`,
                                        backgroundSize: 1.3,
                                        fit: `tile`,
                                        intrinsicHeight: 800,
                                        intrinsicWidth: 800,
                                        loading: B(
                                          (d?.y || 0) +
                                            0 +
                                            1770.4 +
                                            120 +
                                            0 +
                                            0 +
                                            335.2 +
                                            0 +
                                            777.6 +
                                            1.2
                                        ),
                                        pixelHeight: 1200,
                                        pixelWidth: 1200,
                                        positionX: `left`,
                                        positionY: `top`,
                                        sizes: `1080px`,
                                        src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                        srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                                      },
                                      className: `framer-wgoqba`,
                                      "data-framer-name": `BG Pattern`,
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-1q2eylt`,
                      "data-framer-name": `How it works`,
                      id: A,
                      layout: E,
                      ref: j,
                      children: h(`div`, {
                        className: `framer-lx5kth`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-ohj2uq`,
                            "data-framer-name": `Title Wrapper`,
                            children: [
                              p(`div`, {
                                className: `framer-fuxpt9`,
                                "data-framer-name": `Label Wrapper`,
                                children: p(Y, {
                                  breakpoint: x,
                                  overrides: {
                                    fscUm8Rg1: {
                                      y: (d?.y || 0) + 0 + 4106.6 + 40 + 0 + 0 + 0 + 0 + 0 + 0 + 0,
                                    },
                                    ywgPVL6oQ: {
                                      y: (d?.y || 0) + 0 + 2855.6 + 40 + 0 + 0 + 0 + 0 + 4 + 0,
                                    },
                                  },
                                  children: p(G, {
                                    height: 18,
                                    y: (d?.y || 0) + 0 + 3625.6 + 120 + 0 + 0 + 0 + 0 + 4 + 0,
                                    children: p(H, {
                                      className: `framer-6qw9o2-container`,
                                      nodeId: `ju0SRCy3R`,
                                      scopeId: `augiA20Il`,
                                      children: p(ft, {
                                        GV8NQS9He: `How it works `,
                                        height: `100%`,
                                        id: `ju0SRCy3R`,
                                        layoutId: `ju0SRCy3R`,
                                        variant: $(`ihR3cfVDT`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                              h(`div`, {
                                className: `framer-iztq14`,
                                "data-framer-name": `Heading & Para`,
                                children: [
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        children: p(a, {
                                          children: p(`h2`, {
                                            className: `framer-styles-preset-dpkcyd`,
                                            "data-styles-preset": `rPFGBCgWm`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `center`,
                                              "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                            },
                                            children: `Three steps to go from messy receipts to clean books.`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(`h2`, {
                                          className: `framer-styles-preset-dpkcyd`,
                                          "data-styles-preset": `rPFGBCgWm`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          },
                                          children: `Three steps to go from messy receipts to clean books.`,
                                        }),
                                      }),
                                      className: `framer-phkvlp`,
                                      "data-framer-name": `Heading`,
                                      effect: gs,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        children: p(a, {
                                          children: p(`p`, {
                                            className: `framer-styles-preset-z9blpo`,
                                            "data-styles-preset": `DEBNUzKsl`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `center`,
                                              "--framer-text-color": `var(--token-b45c8585-96d0-45c7-806f-58e80f7b3bf1, rgba(251, 252, 248, 0.85))`,
                                            },
                                            children: `From receipt scanning to tax-ready reports, PayFlow handles the busy work so you can focus on growing your business.`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: p(Po, {
                                      __framer__animate: { transition: os },
                                      __framer__animateOnce: !0,
                                      __framer__enter: _s,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __fromCanvasComponent: !0,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      children: p(a, {
                                        children: p(`p`, {
                                          className: `framer-styles-preset-z9blpo`,
                                          "data-styles-preset": `DEBNUzKsl`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--token-b45c8585-96d0-45c7-806f-58e80f7b3bf1, rgba(251, 252, 248, 0.85))`,
                                          },
                                          children: `From receipt scanning to tax-ready reports, PayFlow handles the busy work so you can focus on growing your business.`,
                                        }),
                                      }),
                                      className: `framer-16il6d4`,
                                      "data-framer-name": `Paragraph`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          h(`div`, {
                            className: `framer-n957mp`,
                            "data-framer-name": `Content Wrapper`,
                            children: [
                              M() &&
                                p(Y, {
                                  breakpoint: x,
                                  overrides: {
                                    ywgPVL6oQ: {
                                      y: (d?.y || 0) + 0 + 2855.6 + 40 + 0 + 0 + 273.2 + 0,
                                    },
                                  },
                                  children: p(G, {
                                    height: 178,
                                    width: `max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) / 5, 1px)`,
                                    y: (d?.y || 0) + 0 + 3625.6 + 120 + 0 + 0 + 297.2 + 0,
                                    children: p(H, {
                                      className: `framer-xr16tw-container hidden-1j7n6ge`,
                                      nodeId: `efVROS63b`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: p(Ro, {
                                        __framer__animateOnce: !1,
                                        __framer__targets: [
                                          { ref: N, target: `DJVHE2U0l` },
                                          { ref: P, target: `oCd4xWf6y` },
                                        ],
                                        __framer__threshold: 0.5,
                                        __framer__variantAppearEffectEnabled: !0,
                                        height: `100%`,
                                        id: `efVROS63b`,
                                        layoutId: `efVROS63b`,
                                        style: { width: `100%` },
                                        variant: $(`fCkgl_EDR`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              h(`div`, {
                                className: `framer-1h6fu0i`,
                                "data-framer-name": `Steps Wrapper`,
                                children: [
                                  h(`div`, {
                                    className: `framer-15bkncq`,
                                    "data-framer-name": `Step 1`,
                                    children: [
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            height: 465,
                                            width: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px)`,
                                            y:
                                              (d?.y || 0) +
                                              0 +
                                              4106.6 +
                                              40 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              0 +
                                              0 +
                                              8 +
                                              0,
                                          },
                                          ywgPVL6oQ: {
                                            height: 465,
                                            width: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) / 2.2, 1px)`,
                                            y:
                                              (d?.y || 0) +
                                              0 +
                                              2855.6 +
                                              40 +
                                              0 +
                                              0 +
                                              273.2 +
                                              0 +
                                              0 +
                                              0 +
                                              8,
                                          },
                                        },
                                        children: p(G, {
                                          height: 418,
                                          width: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px)`,
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            3625.6 +
                                            120 +
                                            0 +
                                            0 +
                                            297.2 +
                                            0 +
                                            0 +
                                            0 +
                                            8,
                                          children: p(H, {
                                            className: `framer-s39nar-container`,
                                            nodeId: `jCODRKBA0`,
                                            scopeId: `augiA20Il`,
                                            children: p(Y, {
                                              breakpoint: x,
                                              overrides: {
                                                fscUm8Rg1: {
                                                  style: { width: `100%` },
                                                  variant: $(`ktxZo3Ear`),
                                                },
                                                ywgPVL6oQ: {
                                                  style: { width: `100%` },
                                                  variant: $(`fM7ocUK8E`),
                                                },
                                              },
                                              children: p(mo, {
                                                height: `100%`,
                                                id: `jCODRKBA0`,
                                                k8FKRRvxG: `Just forward the receipt. Done.`,
                                                layoutId: `jCODRKBA0`,
                                                MXAw4P5Na: `01`,
                                                style: { height: `100%`, width: `100%` },
                                                variant: $(`p54lF0r5W`),
                                                width: `100%`,
                                                zyaoqsFkD: `Forward receipts to receipts@payflow.io, snap a photo in the app, or connect your card. AI reads everything - vendor, amount, date, category - in under 3 seconds.`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            background: {
                                              alt: `Scenic view of a lush green hillside meadow with a herd of cows grazing under the warm sunlight.`,
                                              fit: `fill`,
                                              intrinsicHeight: 535,
                                              intrinsicWidth: 801,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  4106.6 +
                                                  40 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  8 +
                                                  485
                                              ),
                                              pixelHeight: 535,
                                              pixelWidth: 801,
                                              sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px)`,
                                              src: `../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg?width=801&height=535`,
                                              srcSet: `../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg 512w,../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg?width=801&height=535 801w`,
                                            },
                                          },
                                          ywgPVL6oQ: {
                                            background: {
                                              alt: `Scenic view of a lush green hillside meadow with a herd of cows grazing under the warm sunlight.`,
                                              fit: `fill`,
                                              intrinsicHeight: 535,
                                              intrinsicWidth: 801,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  2855.6 +
                                                  40 +
                                                  0 +
                                                  0 +
                                                  273.2 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  76.5
                                              ),
                                              pixelHeight: 535,
                                              pixelWidth: 801,
                                              sizes: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px)`,
                                              src: `../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg?width=801&height=535`,
                                              srcSet: `../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg 512w,../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg?width=801&height=535 801w`,
                                            },
                                          },
                                        },
                                        children: h(q, {
                                          background: {
                                            alt: `Scenic view of a lush green hillside meadow with a herd of cows grazing under the warm sunlight.`,
                                            fit: `fill`,
                                            intrinsicHeight: 535,
                                            intrinsicWidth: 801,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                3625.6 +
                                                120 +
                                                0 +
                                                0 +
                                                297.2 +
                                                0 +
                                                0 +
                                                0 +
                                                8
                                            ),
                                            pixelHeight: 535,
                                            pixelWidth: 801,
                                            sizes: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px)`,
                                            src: `../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg?width=801&height=535`,
                                            srcSet: `../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg 512w,../../assets/images/dWMeH45lsShx7VbF7dHcZzP9Z0.jpg?width=801&height=535 801w`,
                                          },
                                          className: `framer-1w2h4s7`,
                                          "data-framer-name": `Visual Wrapper`,
                                          children: [
                                            p(Fo, {
                                              __framer__animate: { transition: os },
                                              __framer__animateOnce: !0,
                                              __framer__enter: ys,
                                              __framer__styleAppearEffectEnabled: !0,
                                              __framer__threshold: 0,
                                              __perspectiveFX: !1,
                                              __targetOpacity: 1,
                                              className: `framer-13dnez7`,
                                              "data-framer-name": `Widget Wrapper`,
                                              children: p(Y, {
                                                breakpoint: x,
                                                overrides: {
                                                  fscUm8Rg1: {
                                                    background: {
                                                      alt: `A digital user interface snippet displaying an email forwarding view of an Uber receipt for 28.50 dollars being sent to receipts@payflow.io.`,
                                                      fit: `fill`,
                                                      intrinsicHeight: 703,
                                                      intrinsicWidth: 800,
                                                      loading: B(
                                                        (d?.y || 0) +
                                                          0 +
                                                          4106.6 +
                                                          40 +
                                                          0 +
                                                          0 +
                                                          307.2 +
                                                          0 +
                                                          0 +
                                                          0 +
                                                          8 +
                                                          485 +
                                                          0 +
                                                          52.25 +
                                                          10
                                                      ),
                                                      pixelHeight: 703,
                                                      pixelWidth: 800,
                                                      sizes: `max((max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px) * 0.77 - 20px, 1px)`,
                                                      src: `../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg?width=800&height=703`,
                                                      srcSet: `../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg 512w,../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg?width=800&height=703 800w`,
                                                    },
                                                  },
                                                  ywgPVL6oQ: {
                                                    background: {
                                                      alt: `A digital user interface snippet displaying an email forwarding view of an Uber receipt for 28.50 dollars being sent to receipts@payflow.io.`,
                                                      fit: `fill`,
                                                      intrinsicHeight: 703,
                                                      intrinsicWidth: 800,
                                                      loading: B(
                                                        (d?.y || 0) +
                                                          0 +
                                                          2855.6 +
                                                          40 +
                                                          0 +
                                                          0 +
                                                          273.2 +
                                                          0 +
                                                          0 +
                                                          0 +
                                                          76.5 +
                                                          0 +
                                                          7.25 +
                                                          6
                                                      ),
                                                      pixelHeight: 703,
                                                      pixelWidth: 800,
                                                      sizes: `max(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px) * 0.75 - 12px, 1px)`,
                                                      src: `../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg?width=800&height=703`,
                                                      srcSet: `../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg 512w,../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg?width=800&height=703 800w`,
                                                    },
                                                  },
                                                },
                                                children: p(q, {
                                                  background: {
                                                    alt: `A digital user interface snippet displaying an email forwarding view of an Uber receipt for 28.50 dollars being sent to receipts@payflow.io.`,
                                                    fit: `fill`,
                                                    intrinsicHeight: 703,
                                                    intrinsicWidth: 800,
                                                    loading: B(
                                                      (d?.y || 0) +
                                                        0 +
                                                        3625.6 +
                                                        120 +
                                                        0 +
                                                        0 +
                                                        297.2 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        8 +
                                                        0 +
                                                        52.25 +
                                                        10
                                                    ),
                                                    pixelHeight: 703,
                                                    pixelWidth: 800,
                                                    sizes: `max(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px) * 0.77 - 20px, 1px)`,
                                                    src: `../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg?width=800&height=703`,
                                                    srcSet: `../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg 512w,../../assets/images/SrZ8SPnJjCeYGtsEDu94wEtJYM.jpg?width=800&height=703 800w`,
                                                  },
                                                  className: `framer-dxc6qw`,
                                                  "data-framer-name": `Widget 1`,
                                                }),
                                              }),
                                            }),
                                            p(Y, {
                                              breakpoint: x,
                                              overrides: {
                                                fscUm8Rg1: {
                                                  background: {
                                                    alt: `Modify and update the details button.`,
                                                    fit: `fill`,
                                                    intrinsicHeight: 120,
                                                    intrinsicWidth: 876,
                                                    loading: B(
                                                      (d?.y || 0) +
                                                        0 +
                                                        4106.6 +
                                                        40 +
                                                        0 +
                                                        0 +
                                                        307.2 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        8 +
                                                        485 +
                                                        0 +
                                                        336.75
                                                    ),
                                                    pixelHeight: 120,
                                                    pixelWidth: 876,
                                                    sizes: `calc((max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px) * 0.63)`,
                                                    src: `../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png?width=876&height=120`,
                                                    srcSet: `../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png 512w,../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png?width=876&height=120 876w`,
                                                  },
                                                },
                                                ywgPVL6oQ: {
                                                  background: {
                                                    alt: `Modify and update the details button.`,
                                                    fit: `fill`,
                                                    intrinsicHeight: 120,
                                                    intrinsicWidth: 876,
                                                    loading: B(
                                                      (d?.y || 0) +
                                                        0 +
                                                        2855.6 +
                                                        40 +
                                                        0 +
                                                        0 +
                                                        273.2 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        76.5 +
                                                        0 +
                                                        291.75
                                                    ),
                                                    pixelHeight: 120,
                                                    pixelWidth: 876,
                                                    sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px) * 0.68)`,
                                                    src: `../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png?width=876&height=120`,
                                                    srcSet: `../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png 512w,../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png?width=876&height=120 876w`,
                                                  },
                                                },
                                              },
                                              children: p(Io, {
                                                __framer__animate: { transition: cs },
                                                __framer__animateOnce: !0,
                                                __framer__enter: ys,
                                                __framer__styleAppearEffectEnabled: !0,
                                                __framer__threshold: 0,
                                                __perspectiveFX: !1,
                                                __targetOpacity: 1,
                                                background: {
                                                  alt: `Modify and update the details button.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 120,
                                                  intrinsicWidth: 876,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      3625.6 +
                                                      120 +
                                                      0 +
                                                      0 +
                                                      297.2 +
                                                      0 +
                                                      0 +
                                                      0 +
                                                      8 +
                                                      0 +
                                                      336.75
                                                  ),
                                                  pixelHeight: 120,
                                                  pixelWidth: 876,
                                                  sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px) * 0.63)`,
                                                  src: `../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png?width=876&height=120`,
                                                  srcSet: `../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png 512w,../../assets/images/Y1pg2J8szHjFJCRhUXUyxNteMKA.png?width=876&height=120 876w`,
                                                },
                                                className: `framer-1i7t2j7`,
                                                "data-framer-name": `Widget 2`,
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                    ],
                                  }),
                                  h(`div`, {
                                    className: `framer-1xohlj5`,
                                    "data-framer-name": `Step 2`,
                                    id: F,
                                    ref: N,
                                    children: [
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            height: 465,
                                            width: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px)`,
                                            y:
                                              (d?.y || 0) +
                                              0 +
                                              4106.6 +
                                              40 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              0 +
                                              939 +
                                              8 +
                                              0,
                                          },
                                          ywgPVL6oQ: {
                                            height: 465,
                                            width: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) / 2.2, 1px)`,
                                            y:
                                              (d?.y || 0) +
                                              0 +
                                              2855.6 +
                                              40 +
                                              0 +
                                              0 +
                                              273.2 +
                                              0 +
                                              0 +
                                              521 +
                                              8,
                                          },
                                        },
                                        children: p(G, {
                                          height: 418,
                                          width: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px)`,
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            3625.6 +
                                            120 +
                                            0 +
                                            0 +
                                            297.2 +
                                            0 +
                                            0 +
                                            474 +
                                            8,
                                          children: p(H, {
                                            className: `framer-1jr2lnx-container`,
                                            nodeId: `XstLsT3ZO`,
                                            scopeId: `augiA20Il`,
                                            children: p(Y, {
                                              breakpoint: x,
                                              overrides: {
                                                fscUm8Rg1: {
                                                  style: { width: `100%` },
                                                  variant: $(`ktxZo3Ear`),
                                                },
                                                ywgPVL6oQ: {
                                                  style: { width: `100%` },
                                                  variant: $(`fM7ocUK8E`),
                                                },
                                              },
                                              children: p(mo, {
                                                height: `100%`,
                                                id: `XstLsT3ZO`,
                                                k8FKRRvxG: `Approve in seconds. Or let rules decide.`,
                                                layoutId: `XstLsT3ZO`,
                                                MXAw4P5Na: `02`,
                                                style: { height: `100%`, width: `100%` },
                                                variant: $(`p54lF0r5W`),
                                                width: `100%`,
                                                zyaoqsFkD: `Get push notifications the moment an expense needs approval. Review details, approve or deny with one tap. Auto-approve expenses under your threshold.`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                      h(`div`, {
                                        className: `framer-1qop33x`,
                                        "data-framer-name": `Visual Wrapper`,
                                        children: [
                                          p(Y, {
                                            breakpoint: x,
                                            overrides: {
                                              fscUm8Rg1: {
                                                background: {
                                                  alt: `Expense approval request for Michael Ross's $520 flight.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 442,
                                                  intrinsicWidth: 869,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      4106.6 +
                                                      40 +
                                                      0 +
                                                      0 +
                                                      307.2 +
                                                      0 +
                                                      0 +
                                                      939 +
                                                      8 +
                                                      485 +
                                                      47.4222
                                                  ),
                                                  pixelHeight: 442,
                                                  pixelWidth: 869,
                                                  sizes: `calc((max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px) * 0.75)`,
                                                  src: `../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png?width=869&height=442`,
                                                  srcSet: `../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png 512w,../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png?width=869&height=442 869w`,
                                                },
                                              },
                                              ywgPVL6oQ: {
                                                background: {
                                                  alt: `Expense approval request for Michael Ross's $520 flight.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 442,
                                                  intrinsicWidth: 869,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      2855.6 +
                                                      40 +
                                                      0 +
                                                      0 +
                                                      273.2 +
                                                      0 +
                                                      0 +
                                                      521 +
                                                      76.5 +
                                                      9.6598
                                                  ),
                                                  pixelHeight: 442,
                                                  pixelWidth: 869,
                                                  sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px) * 0.7899)`,
                                                  src: `../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png?width=869&height=442`,
                                                  srcSet: `../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png 512w,../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png?width=869&height=442 869w`,
                                                },
                                              },
                                            },
                                            children: p(Io, {
                                              __framer__animate: { transition: ns },
                                              __framer__animateOnce: !0,
                                              __framer__enter: bs,
                                              __framer__styleAppearEffectEnabled: !0,
                                              __framer__threshold: 0,
                                              __perspectiveFX: !1,
                                              __targetOpacity: 1,
                                              background: {
                                                alt: `Expense approval request for Michael Ross's $520 flight.`,
                                                fit: `fill`,
                                                intrinsicHeight: 442,
                                                intrinsicWidth: 869,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    3625.6 +
                                                    120 +
                                                    0 +
                                                    0 +
                                                    297.2 +
                                                    0 +
                                                    0 +
                                                    474 +
                                                    8 +
                                                    57.6156
                                                ),
                                                pixelHeight: 442,
                                                pixelWidth: 869,
                                                sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px) * 0.75)`,
                                                src: `../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png?width=869&height=442`,
                                                srcSet: `../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png 512w,../../assets/images/jDf6zlLGU8nRewYuvH69cCzlBU.png?width=869&height=442 869w`,
                                              },
                                              className: `framer-288lhj`,
                                              "data-framer-name": `Widget 1`,
                                              transformTemplate: hs,
                                            }),
                                          }),
                                          p(Y, {
                                            breakpoint: x,
                                            overrides: {
                                              fscUm8Rg1: {
                                                background: {
                                                  alt: `Sarah Chen profile, auto-approved transaction of $84.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 187,
                                                  intrinsicWidth: 869,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      4106.6 +
                                                      40 +
                                                      0 +
                                                      0 +
                                                      307.2 +
                                                      0 +
                                                      0 +
                                                      939 +
                                                      8 +
                                                      485 +
                                                      202.5867
                                                  ),
                                                  pixelHeight: 187,
                                                  pixelWidth: 869,
                                                  sizes: `calc((max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px) * 0.7036)`,
                                                  src: `../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png?width=869&height=187`,
                                                  srcSet: `../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png 512w,../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png?width=869&height=187 869w`,
                                                },
                                              },
                                              ywgPVL6oQ: {
                                                background: {
                                                  alt: `Sarah Chen profile, auto-approved transaction of $84.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 187,
                                                  intrinsicWidth: 869,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      2855.6 +
                                                      40 +
                                                      0 +
                                                      0 +
                                                      273.2 +
                                                      0 +
                                                      0 +
                                                      521 +
                                                      76.5 +
                                                      175.9739
                                                  ),
                                                  pixelHeight: 187,
                                                  pixelWidth: 869,
                                                  sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px) * 0.8)`,
                                                  src: `../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png?width=869&height=187`,
                                                  srcSet: `../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png 512w,../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png?width=869&height=187 869w`,
                                                },
                                              },
                                            },
                                            children: p(Io, {
                                              __framer__animate: { transition: ns },
                                              __framer__animateOnce: !0,
                                              __framer__enter: bs,
                                              __framer__styleAppearEffectEnabled: !0,
                                              __framer__threshold: 0,
                                              __perspectiveFX: !1,
                                              __targetOpacity: 1,
                                              background: {
                                                alt: `Sarah Chen profile, auto-approved transaction of $84.`,
                                                fit: `fill`,
                                                intrinsicHeight: 187,
                                                intrinsicWidth: 869,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    3625.6 +
                                                    120 +
                                                    0 +
                                                    0 +
                                                    297.2 +
                                                    0 +
                                                    0 +
                                                    474 +
                                                    8 +
                                                    222.4798
                                                ),
                                                pixelHeight: 187,
                                                pixelWidth: 869,
                                                sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px) * 0.7036)`,
                                                src: `../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png?width=869&height=187`,
                                                srcSet: `../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png 512w,../../assets/images/evrFfRLYyzq10b7rptTGco309ns.png?width=869&height=187 869w`,
                                              },
                                              className: `framer-vd7evp`,
                                              "data-framer-name": `Widget 2`,
                                              transformTemplate: hs,
                                            }),
                                          }),
                                          p(Y, {
                                            breakpoint: x,
                                            overrides: {
                                              fscUm8Rg1: {
                                                background: {
                                                  alt: `Mike Johnson, auto-approved under $100, for $42.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 187,
                                                  intrinsicWidth: 869,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      4106.6 +
                                                      40 +
                                                      0 +
                                                      0 +
                                                      307.2 +
                                                      0 +
                                                      0 +
                                                      939 +
                                                      8 +
                                                      485 +
                                                      278.5
                                                  ),
                                                  pixelHeight: 187,
                                                  pixelWidth: 869,
                                                  sizes: `calc((max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px) * 0.75)`,
                                                  src: `../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png?width=869&height=187`,
                                                  srcSet: `../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png 512w,../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png?width=869&height=187 869w`,
                                                },
                                              },
                                              ywgPVL6oQ: {
                                                background: {
                                                  alt: `Mike Johnson, auto-approved under $100, for $42.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 187,
                                                  intrinsicWidth: 869,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      2855.6 +
                                                      40 +
                                                      0 +
                                                      0 +
                                                      273.2 +
                                                      0 +
                                                      0 +
                                                      521 +
                                                      76.5 +
                                                      234.4133
                                                  ),
                                                  pixelHeight: 187,
                                                  pixelWidth: 869,
                                                  sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px) * 0.8007)`,
                                                  src: `../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png?width=869&height=187`,
                                                  srcSet: `../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png 512w,../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png?width=869&height=187 869w`,
                                                },
                                              },
                                            },
                                            children: p(Io, {
                                              __framer__animate: { transition: os },
                                              __framer__animateOnce: !0,
                                              __framer__enter: bs,
                                              __framer__styleAppearEffectEnabled: !0,
                                              __framer__threshold: 0,
                                              __perspectiveFX: !1,
                                              __targetOpacity: 1,
                                              background: {
                                                alt: `Mike Johnson, auto-approved under $100, for $42.`,
                                                fit: `fill`,
                                                intrinsicHeight: 187,
                                                intrinsicWidth: 869,
                                                loading: B(
                                                  (d?.y || 0) +
                                                    0 +
                                                    3625.6 +
                                                    120 +
                                                    0 +
                                                    0 +
                                                    297.2 +
                                                    0 +
                                                    0 +
                                                    474 +
                                                    8 +
                                                    304.9
                                                ),
                                                pixelHeight: 187,
                                                pixelWidth: 869,
                                                sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px) * 0.75)`,
                                                src: `../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png?width=869&height=187`,
                                                srcSet: `../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png 512w,../../assets/images/tprn5hVvuDUSKG1KpNeGqEgAvU.png?width=869&height=187 869w`,
                                              },
                                              className: `framer-1g4ozts`,
                                              "data-framer-name": `Widget 3`,
                                              transformTemplate: hs,
                                            }),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  h(`div`, {
                                    className: `framer-1wv0pwx`,
                                    "data-framer-name": `Step 3`,
                                    id: ae,
                                    ref: P,
                                    children: [
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            height: 465,
                                            width: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px)`,
                                            y:
                                              (d?.y || 0) +
                                              0 +
                                              4106.6 +
                                              40 +
                                              0 +
                                              0 +
                                              307.2 +
                                              0 +
                                              0 +
                                              1845 +
                                              8 +
                                              0,
                                          },
                                          ywgPVL6oQ: {
                                            height: 465,
                                            width: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) / 2.2, 1px)`,
                                            y:
                                              (d?.y || 0) +
                                              0 +
                                              2855.6 +
                                              40 +
                                              0 +
                                              0 +
                                              273.2 +
                                              0 +
                                              0 +
                                              1042 +
                                              8,
                                          },
                                        },
                                        children: p(G, {
                                          height: 418,
                                          width: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px)`,
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            3625.6 +
                                            120 +
                                            0 +
                                            0 +
                                            297.2 +
                                            0 +
                                            0 +
                                            948 +
                                            8,
                                          children: p(H, {
                                            className: `framer-1d3i1ev-container`,
                                            nodeId: `hFyOhOQ1s`,
                                            scopeId: `augiA20Il`,
                                            children: p(Y, {
                                              breakpoint: x,
                                              overrides: {
                                                fscUm8Rg1: {
                                                  style: { width: `100%` },
                                                  variant: $(`ktxZo3Ear`),
                                                },
                                                ywgPVL6oQ: {
                                                  style: { width: `100%` },
                                                  variant: $(`fM7ocUK8E`),
                                                },
                                              },
                                              children: p(mo, {
                                                height: `100%`,
                                                id: `hFyOhOQ1s`,
                                                k8FKRRvxG: `Everything syncs. Automatically.`,
                                                layoutId: `hFyOhOQ1s`,
                                                MXAw4P5Na: `03`,
                                                style: { height: `100%`, width: `100%` },
                                                variant: $(`p54lF0r5W`),
                                                width: `100%`,
                                                zyaoqsFkD: `Data flows directly into QuickBooks, Xero, or NetSuite in real-time. Export tax reports with one click. Your books stay up-to-date, always.`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                      p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: {
                                            background: {
                                              alt: `Watercolor painting of a rolling green landscape with purple heather, cows, and hills.`,
                                              fit: `fill`,
                                              intrinsicHeight: 522,
                                              intrinsicWidth: 800,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  4106.6 +
                                                  40 +
                                                  0 +
                                                  0 +
                                                  307.2 +
                                                  0 +
                                                  0 +
                                                  1845 +
                                                  8 +
                                                  485
                                              ),
                                              pixelHeight: 522,
                                              pixelWidth: 800,
                                              sizes: `calc(max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px)`,
                                              src: `../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg?width=800&height=522`,
                                              srcSet: `../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg 512w,../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg?width=800&height=522 800w`,
                                            },
                                          },
                                          ywgPVL6oQ: {
                                            background: {
                                              alt: `Watercolor painting of a rolling green landscape with purple heather, cows, and hills.`,
                                              fit: `fill`,
                                              intrinsicHeight: 522,
                                              intrinsicWidth: 800,
                                              loading: B(
                                                (d?.y || 0) +
                                                  0 +
                                                  2855.6 +
                                                  40 +
                                                  0 +
                                                  0 +
                                                  273.2 +
                                                  0 +
                                                  0 +
                                                  1042 +
                                                  77.5
                                              ),
                                              pixelHeight: 522,
                                              pixelWidth: 800,
                                              sizes: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px)`,
                                              src: `../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg?width=800&height=522`,
                                              srcSet: `../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg 512w,../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg?width=800&height=522 800w`,
                                            },
                                          },
                                        },
                                        children: h(q, {
                                          background: {
                                            alt: `Watercolor painting of a rolling green landscape with purple heather, cows, and hills.`,
                                            fit: `fill`,
                                            intrinsicHeight: 522,
                                            intrinsicWidth: 800,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                3625.6 +
                                                120 +
                                                0 +
                                                0 +
                                                297.2 +
                                                0 +
                                                0 +
                                                948 +
                                                8
                                            ),
                                            pixelHeight: 522,
                                            pixelWidth: 800,
                                            sizes: `max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px)`,
                                            src: `../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg?width=800&height=522`,
                                            srcSet: `../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg 512w,../../assets/images/3s6AschH1QcbwiauUAHiGs4KLYY.jpg?width=800&height=522 800w`,
                                          },
                                          className: `framer-1p6fvcl`,
                                          "data-framer-name": `Visual Wapper`,
                                          children: [
                                            p(Fo, {
                                              __framer__animate: { transition: ns },
                                              __framer__animateOnce: !0,
                                              __framer__enter: ys,
                                              __framer__styleAppearEffectEnabled: !0,
                                              __framer__threshold: 0,
                                              __perspectiveFX: !1,
                                              __targetOpacity: 1,
                                              className: `framer-44f6uw`,
                                              "data-framer-name": `Widget Wraper`,
                                              children: p(Y, {
                                                breakpoint: x,
                                                overrides: {
                                                  fscUm8Rg1: {
                                                    background: {
                                                      alt: `An interface widget showing automated cloud data integration sync status with QuickBooks Online and Xero logos.`,
                                                      fit: `fill`,
                                                      intrinsicHeight: 695,
                                                      intrinsicWidth: 784,
                                                      loading: B(
                                                        (d?.y || 0) +
                                                          0 +
                                                          4106.6 +
                                                          40 +
                                                          0 +
                                                          0 +
                                                          307.2 +
                                                          0 +
                                                          0 +
                                                          1845 +
                                                          8 +
                                                          485 +
                                                          20 +
                                                          -50 +
                                                          10
                                                      ),
                                                      pixelHeight: 695,
                                                      pixelWidth: 784,
                                                      sizes: `max((max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px) * 0.77 - 20px, 1px)`,
                                                      src: `../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png?width=784&height=695`,
                                                      srcSet: `../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png 512w,../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png?width=784&height=695 784w`,
                                                    },
                                                  },
                                                  ywgPVL6oQ: {
                                                    background: {
                                                      alt: `An interface widget showing automated cloud data integration sync status with QuickBooks Online and Xero logos.`,
                                                      fit: `fill`,
                                                      intrinsicHeight: 695,
                                                      intrinsicWidth: 784,
                                                      loading: B(
                                                        (d?.y || 0) +
                                                          0 +
                                                          2855.6 +
                                                          40 +
                                                          0 +
                                                          0 +
                                                          273.2 +
                                                          0 +
                                                          0 +
                                                          1042 +
                                                          77.5 +
                                                          20 +
                                                          -35 +
                                                          6
                                                      ),
                                                      pixelHeight: 695,
                                                      pixelWidth: 784,
                                                      sizes: `max(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px) * 0.75 - 12px, 1px)`,
                                                      src: `../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png?width=784&height=695`,
                                                      srcSet: `../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png 512w,../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png?width=784&height=695 784w`,
                                                    },
                                                  },
                                                },
                                                children: p(q, {
                                                  background: {
                                                    alt: `An interface widget showing automated cloud data integration sync status with QuickBooks Online and Xero logos.`,
                                                    fit: `fill`,
                                                    intrinsicHeight: 695,
                                                    intrinsicWidth: 784,
                                                    loading: B(
                                                      (d?.y || 0) +
                                                        0 +
                                                        3625.6 +
                                                        120 +
                                                        0 +
                                                        0 +
                                                        297.2 +
                                                        0 +
                                                        0 +
                                                        948 +
                                                        8 +
                                                        20 +
                                                        11 +
                                                        10
                                                    ),
                                                    pixelHeight: 695,
                                                    pixelWidth: 784,
                                                    sizes: `max(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px) * 0.77 - 20px, 1px)`,
                                                    src: `../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png?width=784&height=695`,
                                                    srcSet: `../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png 512w,../../assets/images/vEgCZxqgoAUWDcBcKDRdmoeJvMk.png?width=784&height=695 784w`,
                                                  },
                                                  className: `framer-4ce8nq`,
                                                  "data-framer-name": `Widget 1`,
                                                }),
                                              }),
                                            }),
                                            p(Y, {
                                              breakpoint: x,
                                              overrides: {
                                                fscUm8Rg1: {
                                                  background: {
                                                    alt: `Highlighted Steem app icon in an iOS app dock.`,
                                                    fit: `fill`,
                                                    intrinsicHeight: 306,
                                                    intrinsicWidth: 1151,
                                                    loading: B(
                                                      (d?.y || 0) +
                                                        0 +
                                                        4106.6 +
                                                        40 +
                                                        0 +
                                                        0 +
                                                        307.2 +
                                                        0 +
                                                        0 +
                                                        1845 +
                                                        8 +
                                                        485 +
                                                        20 +
                                                        247
                                                    ),
                                                    pixelHeight: 306,
                                                    pixelWidth: 1151,
                                                    sizes: `calc((max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px) - 16px) * 0.73)`,
                                                    src: `../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?width=1151&height=306`,
                                                    srcSet: `../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png 512w,../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?scale-down-to=1024&width=1151&height=306 1024w,../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?width=1151&height=306 1151w`,
                                                  },
                                                },
                                                ywgPVL6oQ: {
                                                  background: {
                                                    alt: `Highlighted Steem app icon in an iOS app dock.`,
                                                    fit: `fill`,
                                                    intrinsicHeight: 306,
                                                    intrinsicWidth: 1151,
                                                    loading: B(
                                                      (d?.y || 0) +
                                                        0 +
                                                        2855.6 +
                                                        40 +
                                                        0 +
                                                        0 +
                                                        273.2 +
                                                        0 +
                                                        0 +
                                                        1042 +
                                                        77.5 +
                                                        20 +
                                                        262
                                                    ),
                                                    pixelHeight: 306,
                                                    pixelWidth: 1151,
                                                    sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 56px) * 0.5455, 1px) * 0.68)`,
                                                    src: `../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?width=1151&height=306`,
                                                    srcSet: `../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png 512w,../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?scale-down-to=1024&width=1151&height=306 1024w,../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?width=1151&height=306 1151w`,
                                                  },
                                                },
                                              },
                                              children: p(Io, {
                                                __framer__animate: { transition: os },
                                                __framer__animateOnce: !0,
                                                __framer__enter: ys,
                                                __framer__styleAppearEffectEnabled: !0,
                                                __framer__threshold: 0,
                                                __perspectiveFX: !1,
                                                __targetOpacity: 1,
                                                background: {
                                                  alt: `Highlighted Steem app icon in an iOS app dock.`,
                                                  fit: `fill`,
                                                  intrinsicHeight: 306,
                                                  intrinsicWidth: 1151,
                                                  loading: B(
                                                    (d?.y || 0) +
                                                      0 +
                                                      3625.6 +
                                                      120 +
                                                      0 +
                                                      0 +
                                                      297.2 +
                                                      0 +
                                                      0 +
                                                      948 +
                                                      8 +
                                                      20 +
                                                      308
                                                  ),
                                                  pixelHeight: 306,
                                                  pixelWidth: 1151,
                                                  sizes: `calc(max((max((min(${d?.width || `100vw`} * 0.9, 1200px) - 60px) * 0.8, 1px) - 68px) / 2, 1px) * 0.73)`,
                                                  src: `../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?width=1151&height=306`,
                                                  srcSet: `../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png 512w,../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?scale-down-to=1024&width=1151&height=306 1024w,../../assets/images/9Qdtjx2Net4i7TT3TcJsUxn4rlg.png?width=1151&height=306 1151w`,
                                                },
                                                className: `framer-1pzv2he`,
                                                "data-framer-name": `Widget 2`,
                                              }),
                                            }),
                                          ],
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    h(S.section, {
                      className: `framer-ma9ud3`,
                      "data-framer-name": `Integrations`,
                      id: oe,
                      layout: E,
                      ref: se,
                      children: [
                        p(Y, {
                          breakpoint: x,
                          overrides: {
                            fscUm8Rg1: {
                              background: {
                                alt: `Grid of tiny white squares.`,
                                backgroundSize: 1.3,
                                fit: `tile`,
                                intrinsicHeight: 800,
                                intrinsicWidth: 800,
                                loading: B((d?.y || 0) + 0 + 7175.8 + 0),
                                pixelHeight: 1200,
                                pixelWidth: 1200,
                                positionX: `left`,
                                positionY: `top`,
                                sizes: d?.width || `100vw`,
                                src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                              },
                            },
                            ywgPVL6oQ: {
                              background: {
                                alt: `Grid of tiny white squares.`,
                                backgroundSize: 1.3,
                                fit: `tile`,
                                intrinsicHeight: 800,
                                intrinsicWidth: 800,
                                loading: B((d?.y || 0) + 0 + 4771.8 + 0),
                                pixelHeight: 1200,
                                pixelWidth: 1200,
                                positionX: `left`,
                                positionY: `top`,
                                sizes: d?.width || `100vw`,
                                src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                                srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                              },
                            },
                          },
                          children: p(q, {
                            background: {
                              alt: `Grid of tiny white squares.`,
                              backgroundSize: 1.3,
                              fit: `tile`,
                              intrinsicHeight: 800,
                              intrinsicWidth: 800,
                              loading: B((d?.y || 0) + 0 + 5544.8 + 0),
                              pixelHeight: 1200,
                              pixelWidth: 1200,
                              positionX: `left`,
                              positionY: `top`,
                              sizes: d?.width || `100vw`,
                              src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                              srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                            },
                            className: `framer-1oxt8gy`,
                            "data-framer-name": `BG Pattern`,
                          }),
                        }),
                        h(`div`, {
                          className: `framer-150ins3`,
                          "data-framer-name": `Container`,
                          children: [
                            h(`div`, {
                              className: `framer-1hc03a4`,
                              "data-framer-name": `Title Wrapper`,
                              children: [
                                p(Y, {
                                  breakpoint: x,
                                  overrides: {
                                    fscUm8Rg1: {
                                      y: (d?.y || 0) + 0 + 7175.8 + 80 + 0 + 0 + 0 + 0 + 0,
                                    },
                                    ywgPVL6oQ: {
                                      y: (d?.y || 0) + 0 + 4771.8 + 80 + 0 + 0 + 0 + 0 + 0,
                                    },
                                  },
                                  children: p(G, {
                                    height: 18,
                                    y: (d?.y || 0) + 0 + 5544.8 + 120 + 0 + 0 + 0 + 0 + 0,
                                    children: p(H, {
                                      className: `framer-1wxxy90-container`,
                                      nodeId: `MdtU_vgNe`,
                                      scopeId: `augiA20Il`,
                                      children: p(ft, {
                                        GV8NQS9He: `Integrations`,
                                        height: `100%`,
                                        id: `MdtU_vgNe`,
                                        layoutId: `MdtU_vgNe`,
                                        variant: $(`g_kFTgmFH`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                p(R, {
                                  __fromCanvasComponent: !0,
                                  children: p(a, {
                                    children: h(`h2`, {
                                      className: `framer-styles-preset-dpkcyd`,
                                      "data-styles-preset": `rPFGBCgWm`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                      },
                                      children: [
                                        `Works with the tools `,
                                        p(`br`, {}),
                                        `you already use.`,
                                      ],
                                    }),
                                  }),
                                  className: `framer-1ysanm3`,
                                  "data-framer-name": `Heading`,
                                  effect: gs,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                p(Po, {
                                  __framer__animate: { transition: os },
                                  __framer__animateOnce: !0,
                                  __framer__enter: _s,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 0.8,
                                  children: p(a, {
                                    children: p(`p`, {
                                      className: `framer-styles-preset-z9blpo`,
                                      "data-styles-preset": `DEBNUzKsl`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                      },
                                      children: `Connect Payflow to the tools you already use — expenses sync automatically, your books stay accurate, and nothing falls through the cracks.`,
                                    }),
                                  }),
                                  className: `framer-o0gr0u`,
                                  "data-framer-name": `Paragraph`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            h(`div`, {
                              className: `framer-pgyyu`,
                              "data-framer-name": `Content Wrapper`,
                              children: [
                                p(G, {
                                  children: p(H, {
                                    className: `framer-13i6fuy-container`,
                                    isAuthoredByUser: !0,
                                    isModuleExternal: !0,
                                    nodeId: `l0BTGTVaR`,
                                    scopeId: `augiA20Il`,
                                    children: p(yn, {
                                      alignment: `center`,
                                      direction: `right`,
                                      fadeOptions: {
                                        fadeAlpha: 0,
                                        fadeContent: !0,
                                        fadeInset: 0,
                                        fadeWidth: 25,
                                        overflow: !1,
                                      },
                                      gap: 20,
                                      height: `100%`,
                                      hoverFactor: 1,
                                      id: `l0BTGTVaR`,
                                      layoutId: `l0BTGTVaR`,
                                      padding: 10,
                                      paddingBottom: 10,
                                      paddingLeft: 10,
                                      paddingPerSide: !1,
                                      paddingRight: 10,
                                      paddingTop: 10,
                                      sizingOptions: { heightType: !0, widthType: !0 },
                                      slots: [
                                        p(S.div, {
                                          className: `framer-1p9c0tr`,
                                          "data-framer-name": `Logo 1`,
                                          children: p(S.div, {
                                            className: `framer-1q22gzp`,
                                            children: p(S.div, {
                                              className: `framer-1i8484b`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `Xero logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 1133,
                                                  intrinsicWidth: 1133,
                                                  pixelHeight: 1133,
                                                  pixelWidth: 1133,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `68px`,
                                                  src: `../../assets/images/ye99Yb4mL6Wl8ZSQ3orbQFt4.svg?width=1133&height=1133`,
                                                  srcSet: `../../assets/images/ye99Yb4mL6Wl8ZSQ3orbQFt4.svg 512w,../../assets/images/ye99Yb4mL6Wl8ZSQ3orbQFt4.svg?scale-down-to=1024&width=1133&height=1133 1024w,../../assets/images/ye99Yb4mL6Wl8ZSQ3orbQFt4.svg?width=1133&height=1133 1133w`,
                                                },
                                                className: `framer-1eptyar`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        p(S.div, {
                                          className: `framer-1cu5922`,
                                          "data-framer-name": `Logo 2`,
                                          children: p(S.div, {
                                            className: `framer-n7jnsz`,
                                            children: p(S.div, {
                                              className: `framer-ln7oab`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `FreshBooks logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 2500,
                                                  intrinsicWidth: 2500,
                                                  pixelHeight: 2500,
                                                  pixelWidth: 2500,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `46px`,
                                                  src: `../../assets/images/iU4OqzWZElSZTdvF5zcEzs0EFI.svg?width=2500&height=2500`,
                                                  srcSet: `../../assets/images/iU4OqzWZElSZTdvF5zcEzs0EFI.svg 512w,../../assets/images/iU4OqzWZElSZTdvF5zcEzs0EFI.svg?scale-down-to=1024&width=2500&height=2500 1024w,../../assets/images/iU4OqzWZElSZTdvF5zcEzs0EFI.svg?scale-down-to=2048&width=2500&height=2500 2048w,../../assets/images/iU4OqzWZElSZTdvF5zcEzs0EFI.svg?width=2500&height=2500 2500w`,
                                                },
                                                className: `framer-yo9f3y`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        p(S.div, {
                                          className: `framer-1qjaft5`,
                                          "data-framer-name": `Logo 3`,
                                          children: p(S.div, {
                                            className: `framer-14mkksn`,
                                            children: p(S.div, {
                                              className: `framer-blgnvh`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `Slack logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 3840,
                                                  intrinsicWidth: 3840,
                                                  pixelHeight: 3840,
                                                  pixelWidth: 3840,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `39.05px`,
                                                  src: `../../assets/images/MiLGb0rV3CvSvjt2FW85VjV1zs.png?width=3840&height=3840`,
                                                  srcSet: `../../assets/images/MiLGb0rV3CvSvjt2FW85VjV1zs.png 512w,../../assets/images/MiLGb0rV3CvSvjt2FW85VjV1zs.png?scale-down-to=1024&width=3840&height=3840 1024w,../../assets/images/MiLGb0rV3CvSvjt2FW85VjV1zs.png?scale-down-to=2048&width=3840&height=3840 2048w,../../assets/images/MiLGb0rV3CvSvjt2FW85VjV1zs.png?width=3840&height=3840 3840w`,
                                                },
                                                className: `framer-n4fe61`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        p(S.div, {
                                          className: `framer-1m9iea1`,
                                          "data-framer-name": `Logo 4`,
                                          children: p(S.div, {
                                            className: `framer-xyqfla`,
                                            children: p(S.div, {
                                              className: `framer-1p0gta5`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `NetSuite logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 2497,
                                                  intrinsicWidth: 2500,
                                                  pixelHeight: 2497,
                                                  pixelWidth: 2500,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `45px`,
                                                  src: `../../assets/images/0m7Kj150IYcbJ6XHGu1ADWhTX8.svg?width=2500&height=2497`,
                                                  srcSet: `../../assets/images/0m7Kj150IYcbJ6XHGu1ADWhTX8.svg 512w,../../assets/images/0m7Kj150IYcbJ6XHGu1ADWhTX8.svg?scale-down-to=1024&width=2500&height=2497 1024w,../../assets/images/0m7Kj150IYcbJ6XHGu1ADWhTX8.svg?scale-down-to=2048&width=2500&height=2497 2048w,../../assets/images/0m7Kj150IYcbJ6XHGu1ADWhTX8.svg?width=2500&height=2497 2500w`,
                                                },
                                                className: `framer-3txscq`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        p(S.div, {
                                          className: `framer-1migilo`,
                                          "data-framer-name": `Logo 5`,
                                          children: p(S.div, {
                                            className: `framer-1j3iuvx`,
                                            children: p(S.div, {
                                              className: `framer-1f8lplk`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `Microsoft Teams logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 4054,
                                                  intrinsicWidth: 3840,
                                                  pixelHeight: 4054,
                                                  pixelWidth: 3840,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `45px`,
                                                  src: `../../assets/images/VDeLOkHeBgf0fbElXVfB9KVhQsw.png?width=3840&height=4054`,
                                                  srcSet: `../../assets/images/VDeLOkHeBgf0fbElXVfB9KVhQsw.png 969w,../../assets/images/VDeLOkHeBgf0fbElXVfB9KVhQsw.png?scale-down-to=2048&width=3840&height=4054 1939w,../../assets/images/VDeLOkHeBgf0fbElXVfB9KVhQsw.png?width=3840&height=4054 3840w`,
                                                },
                                                className: `framer-185784n`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      ],
                                      speed: 50,
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                p(`div`, {
                                  className: `framer-qk8y7n`,
                                  "data-framer-name": `Main Logo`,
                                  children: p(`div`, {
                                    className: `framer-qjaa9g`,
                                    "data-border": !0,
                                    "data-framer-name": `Logo Outline`,
                                    children: p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          background: {
                                            alt: `Payflow favicon`,
                                            fit: `fit`,
                                            intrinsicHeight: 663,
                                            intrinsicWidth: 663,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                7175.8 +
                                                80 +
                                                0 +
                                                0 +
                                                287.2 +
                                                0 +
                                                8 +
                                                14.3
                                            ),
                                            pixelHeight: 663,
                                            pixelWidth: 663,
                                            positionX: `center`,
                                            positionY: `center`,
                                            sizes: `58.1053px`,
                                            src: `../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png?width=663&height=663`,
                                            srcSet: `../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png 512w,../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png?width=663&height=663 663w`,
                                          },
                                        },
                                        ywgPVL6oQ: {
                                          background: {
                                            alt: `Payflow favicon`,
                                            fit: `fit`,
                                            intrinsicHeight: 663,
                                            intrinsicWidth: 663,
                                            loading: B(
                                              (d?.y || 0) +
                                                0 +
                                                4771.8 +
                                                80 +
                                                0 +
                                                0 +
                                                287.2 +
                                                0 +
                                                12 +
                                                49.3
                                            ),
                                            pixelHeight: 663,
                                            pixelWidth: 663,
                                            positionX: `center`,
                                            positionY: `center`,
                                            sizes: `92px`,
                                            src: `../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png?width=663&height=663`,
                                            srcSet: `../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png 512w,../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png?width=663&height=663 663w`,
                                          },
                                        },
                                      },
                                      children: p(q, {
                                        background: {
                                          alt: `Payflow favicon`,
                                          fit: `fit`,
                                          intrinsicHeight: 663,
                                          intrinsicWidth: 663,
                                          loading: B(
                                            (d?.y || 0) +
                                              0 +
                                              5544.8 +
                                              120 +
                                              0 +
                                              0 +
                                              315.2 +
                                              0 +
                                              12 +
                                              49.3
                                          ),
                                          pixelHeight: 663,
                                          pixelWidth: 663,
                                          positionX: `center`,
                                          positionY: `center`,
                                          sizes: `92px`,
                                          src: `../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png?width=663&height=663`,
                                          srcSet: `../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png 512w,../../assets/images/1b5rnlve7xTDzgSl5XW3FgRqNyg.png?width=663&height=663 663w`,
                                        },
                                        className: `framer-1a6pqpx`,
                                        "data-framer-name": `Logo Image`,
                                      }),
                                    }),
                                  }),
                                }),
                                p(G, {
                                  children: p(H, {
                                    className: `framer-5o9elh-container`,
                                    isAuthoredByUser: !0,
                                    isModuleExternal: !0,
                                    nodeId: `o4LtLNOgX`,
                                    scopeId: `augiA20Il`,
                                    children: p(yn, {
                                      alignment: `center`,
                                      direction: `left`,
                                      fadeOptions: {
                                        fadeAlpha: 0,
                                        fadeContent: !0,
                                        fadeInset: 0,
                                        fadeWidth: 25,
                                        overflow: !1,
                                      },
                                      gap: 20,
                                      height: `100%`,
                                      hoverFactor: 1,
                                      id: `o4LtLNOgX`,
                                      layoutId: `o4LtLNOgX`,
                                      padding: 10,
                                      paddingBottom: 10,
                                      paddingLeft: 10,
                                      paddingPerSide: !1,
                                      paddingRight: 10,
                                      paddingTop: 10,
                                      sizingOptions: { heightType: !0, widthType: !0 },
                                      slots: [
                                        p(S.div, {
                                          className: `framer-1ljj26p`,
                                          "data-framer-name": `Logo 6`,
                                          children: p(S.div, {
                                            className: `framer-gkzvwq`,
                                            children: p(S.div, {
                                              className: `framer-qycc7v`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `Intuit QuickBooks logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 2500,
                                                  intrinsicWidth: 2500,
                                                  pixelHeight: 2500,
                                                  pixelWidth: 2500,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `46px`,
                                                  src: `../../assets/images/moy0pVRQJkSrV9JyWLeB3jjJJPA.svg?width=2500&height=2500`,
                                                  srcSet: `../../assets/images/moy0pVRQJkSrV9JyWLeB3jjJJPA.svg 512w,../../assets/images/moy0pVRQJkSrV9JyWLeB3jjJJPA.svg?scale-down-to=1024&width=2500&height=2500 1024w,../../assets/images/moy0pVRQJkSrV9JyWLeB3jjJJPA.svg?scale-down-to=2048&width=2500&height=2500 2048w,../../assets/images/moy0pVRQJkSrV9JyWLeB3jjJJPA.svg?width=2500&height=2500 2500w`,
                                                },
                                                className: `framer-9u16l1`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        p(S.div, {
                                          className: `framer-1h0ym2a`,
                                          "data-framer-name": `Logo 8`,
                                          children: p(S.div, {
                                            className: `framer-r651b8`,
                                            children: p(S.div, {
                                              className: `framer-1izldim`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `Stripe logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 225,
                                                  intrinsicWidth: 225,
                                                  pixelHeight: 225,
                                                  pixelWidth: 225,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `39.05px`,
                                                  src: `../../assets/images/xSSeIZoEckZBfWvATYFSfSbcM.png`,
                                                },
                                                className: `framer-i896q9`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        p(S.div, {
                                          className: `framer-6n1p58`,
                                          "data-framer-name": `Logo 9`,
                                          children: p(S.div, {
                                            className: `framer-xc8k8e`,
                                            children: p(S.div, {
                                              className: `framer-1jjvrtd`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `Gmail logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 2880,
                                                  intrinsicWidth: 3840,
                                                  pixelHeight: 2880,
                                                  pixelWidth: 3840,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `45px`,
                                                  src: `../../assets/images/WG7v8Oq1fikOcxL7F6zU2iYuS8.png?width=3840&height=2880`,
                                                  srcSet: `../../assets/images/WG7v8Oq1fikOcxL7F6zU2iYuS8.png 512w,../../assets/images/WG7v8Oq1fikOcxL7F6zU2iYuS8.png?scale-down-to=1024&width=3840&height=2880 1024w,../../assets/images/WG7v8Oq1fikOcxL7F6zU2iYuS8.png?scale-down-to=2048&width=3840&height=2880 2048w,../../assets/images/WG7v8Oq1fikOcxL7F6zU2iYuS8.png?width=3840&height=2880 3840w`,
                                                },
                                                className: `framer-1xfe3te`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        p(S.div, {
                                          className: `framer-1mo5jl1`,
                                          "data-framer-name": `Logo 10`,
                                          children: p(S.div, {
                                            className: `framer-1ekxhj8`,
                                            children: p(S.div, {
                                              className: `framer-r0jqcf`,
                                              "data-border": !0,
                                              children: p(q, {
                                                background: {
                                                  alt: `Plaid logo`,
                                                  fit: `fit`,
                                                  intrinsicHeight: 438,
                                                  intrinsicWidth: 434,
                                                  pixelHeight: 438,
                                                  pixelWidth: 434,
                                                  positionX: `center`,
                                                  positionY: `center`,
                                                  sizes: `45px`,
                                                  src: `../../assets/images/gpXZdodMzCPysYRWPsg0AVmzgw.png`,
                                                },
                                                className: `framer-fdljce`,
                                                "data-framer-name": `image`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      ],
                                      speed: 50,
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    p(S.section, {
                      className: `framer-1asye11`,
                      "data-framer-name": `Built for `,
                      id: z,
                      layout: E,
                      ref: V,
                      children: h(`div`, {
                        className: `framer-sknzw`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-q4ufwa`,
                            "data-framer-name": `Title Wrapper`,
                            children: [
                              h(`div`, {
                                className: `framer-12nmtfe`,
                                "data-framer-name": `Label & Heading`,
                                children: [
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        y: (d?.y || 0) + 0 + 7740 + 40 + 0 + 0 + 0 + 0 + 0 + 0 + 0,
                                      },
                                      ywgPVL6oQ: {
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          5454 +
                                          40 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          28.8 +
                                          0 +
                                          0,
                                      },
                                    },
                                    children: p(G, {
                                      height: 18,
                                      y: (d?.y || 0) + 0 + 6375 + 60 + 0 + 0 + 0 + 0 + 24.8 + 0 + 0,
                                      children: p(H, {
                                        className: `framer-142qtay-container`,
                                        nodeId: `CzWYRZL2f`,
                                        scopeId: `augiA20Il`,
                                        children: p(ft, {
                                          GV8NQS9He: `Built for every stage`,
                                          height: `100%`,
                                          id: `CzWYRZL2f`,
                                          layoutId: `CzWYRZL2f`,
                                          variant: $(`g_kFTgmFH`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        children: p(a, {
                                          children: p(`h2`, {
                                            className: `framer-styles-preset-dpkcyd`,
                                            "data-styles-preset": `rPFGBCgWm`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `center`,
                                              "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                            },
                                            children: `Grows with you, from day one to scale.`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(`h2`, {
                                          className: `framer-styles-preset-dpkcyd`,
                                          "data-styles-preset": `rPFGBCgWm`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                          },
                                          children: `Grows with you, from day one to scale.`,
                                        }),
                                      }),
                                      className: `framer-mhn129`,
                                      "data-framer-name": `Heading`,
                                      effect: gs,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    children: p(a, {
                                      children: p(`p`, {
                                        className: `framer-styles-preset-z9blpo`,
                                        "data-styles-preset": `DEBNUzKsl`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                        },
                                        children: `Whether you're a solo founder getting organized, a scaling team tightening controls, or an enterprise closing the books at speed — Payflow fits.`,
                                      }),
                                    }),
                                  },
                                },
                                children: p(Po, {
                                  __framer__animate: { transition: os },
                                  __framer__animateOnce: !0,
                                  __framer__enter: _s,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  children: p(a, {
                                    children: p(`p`, {
                                      className: `framer-styles-preset-z9blpo`,
                                      "data-styles-preset": `DEBNUzKsl`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `left`,
                                        "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                      },
                                      children: `Whether you're a solo founder getting organized, a scaling team tightening controls, or an enterprise closing the books at speed — Payflow fits.`,
                                    }),
                                  }),
                                  className: `framer-124lka2`,
                                  "data-framer-name": `Paragraph`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          p(Y, {
                            breakpoint: x,
                            overrides: {
                              fscUm8Rg1: { y: (d?.y || 0) + 0 + 7740 + 40 + 0 + 0 + 287.2 },
                              ywgPVL6oQ: { y: (d?.y || 0) + 0 + 5454 + 40 + 0 + 0 + 170 },
                            },
                            children: p(G, {
                              height: 557,
                              width: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                              y: (d?.y || 0) + 0 + 6375 + 60 + 0 + 0 + 190,
                              children: p(H, {
                                className: `framer-1odcdxm-container`,
                                nodeId: `SWA37NFyc`,
                                scopeId: `augiA20Il`,
                                children: p(Y, {
                                  breakpoint: x,
                                  overrides: { fscUm8Rg1: { variant: $(`VT1b3DzpA`) } },
                                  children: p(oi, {
                                    height: `100%`,
                                    id: `SWA37NFyc`,
                                    layoutId: `SWA37NFyc`,
                                    style: { width: `100%` },
                                    variant: $(`x5oOyG0kV`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-1op4a3q`,
                      "data-framer-name": `Testimonials`,
                      id: le,
                      layout: E,
                      ref: fe,
                      children: h(`div`, {
                        className: `framer-az7oa2`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-1yr1hav`,
                            "data-framer-name": `Title Wrapper`,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    y: (d?.y || 0) + 0 + 8664.2 + 40 + 0 + 0 + 0 + 0 + 0,
                                  },
                                  ywgPVL6oQ: { y: (d?.y || 0) + 0 + 6261 + 40 + 0 + 0 + 0 + 0 + 0 },
                                },
                                children: p(G, {
                                  height: 18,
                                  y: (d?.y || 0) + 0 + 7242 + 60 + 0 + 0 + 0 + 0 + 0,
                                  children: p(H, {
                                    className: `framer-10jegbn-container`,
                                    nodeId: `eIClEdtFr`,
                                    scopeId: `augiA20Il`,
                                    children: p(ft, {
                                      GV8NQS9He: `Testimonials`,
                                      height: `100%`,
                                      id: `eIClEdtFr`,
                                      layoutId: `eIClEdtFr`,
                                      variant: $(`g_kFTgmFH`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: h(`h2`, {
                                    className: `framer-styles-preset-dpkcyd`,
                                    "data-styles-preset": `rPFGBCgWm`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                    children: [`Some love from`, p(`br`, {}), `our customers`],
                                  }),
                                }),
                                className: `framer-qqb139`,
                                "data-framer-name": `Heading`,
                                effect: gs,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(Po, {
                                __framer__animate: { transition: os },
                                __framer__animateOnce: !0,
                                __framer__enter: _s,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0.5,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 0.8,
                                children: p(a, {
                                  children: p(`p`, {
                                    className: `framer-styles-preset-z9blpo`,
                                    "data-styles-preset": `DEBNUzKsl`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                    children: `Trusted by 12,000+ businesses worldwide`,
                                  }),
                                }),
                                className: `framer-1hegdo9`,
                                "data-framer-name": `Paragraph`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          h(`div`, {
                            className: `framer-vy750w`,
                            "data-framer-name": `Content Wrapper`,
                            children: [
                              p(G, {
                                children: p(H, {
                                  className: `framer-w5pyk0-container`,
                                  isAuthoredByUser: !0,
                                  isModuleExternal: !0,
                                  nodeId: `avfgV542w`,
                                  scopeId: `augiA20Il`,
                                  children: p(yn, {
                                    alignment: `center`,
                                    direction: `right`,
                                    fadeOptions: {
                                      fadeAlpha: 0,
                                      fadeContent: !0,
                                      fadeInset: 0,
                                      fadeWidth: 0,
                                      overflow: !1,
                                    },
                                    gap: 8,
                                    height: `100%`,
                                    hoverFactor: 0,
                                    id: `avfgV542w`,
                                    layoutId: `avfgV542w`,
                                    padding: 0,
                                    paddingBottom: 0,
                                    paddingLeft: 0,
                                    paddingPerSide: !1,
                                    paddingRight: 0,
                                    paddingTop: 0,
                                    sizingOptions: { heightType: !0, widthType: !0 },
                                    slots: [
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-1i2s57r-container`,
                                          "data-framer-name": `Testimonial Card 4`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 4`,
                                          nodeId: `IbxDS8HqP`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 271,
                                                pixelWidth: 271,
                                                src: `../../assets/images/2mfcxFDDCihs8qMyJ6EGSuK5ic.png`,
                                              },
                                              `Circular profile photo of James Gutierrez, COO of Forma Health, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `IbxDS8HqP`,
                                            k85eYuHEz: `James Gutierrez`,
                                            layoutId: `IbxDS8HqP`,
                                            name: `Testimonial Card 4`,
                                            sOAcreWjM: `COO, Forma Health`,
                                            W9SRTu3D9: `"I evaluated six expense tools over two weeks. PayFlow was the only one that didn't feel like it was designed in 2012. Clean interface, fast, and the AI tagging is genuinely impressive — I've maybe corrected it twice in three months."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-16i6ut-container`,
                                          "data-framer-name": `Testimonial Card 3`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 3`,
                                          nodeId: `mlTfApJho`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 270,
                                                pixelWidth: 270,
                                                src: `../../assets/images/pYtkUV6ylecSqUTD6mjXWg6GJw.png`,
                                              },
                                              `Circular profile photo of Pedro Gutierrez, COO of Forma Health, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `mlTfApJho`,
                                            k85eYuHEz: `Pedro Gutierrez`,
                                            layoutId: `mlTfApJho`,
                                            name: `Testimonial Card 3`,
                                            sOAcreWjM: `COO, Forma Health`,
                                            W9SRTu3D9: `"I evaluated six expense tools over two weeks. PayFlow was the only one that didn't feel like it was designed in 2012. Clean interface, fast, and the AI tagging is genuinely impressive — I've maybe corrected it twice in three months."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-e35mfc-container`,
                                          "data-framer-name": `Testimonial Card 2`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 2`,
                                          nodeId: `MXjXimxWh`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 270,
                                                pixelWidth: 270,
                                                src: `../../assets/images/ORZ2OZUEQ2as3jEkHNgezn4rYM.png`,
                                              },
                                              `Circular profile photo of Anika Patel, CEO of Foundry Studio, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `MXjXimxWh`,
                                            k85eYuHEz: `Anika Patel`,
                                            layoutId: `MXjXimxWh`,
                                            name: `Testimonial Card 2`,
                                            sOAcreWjM: `CEO, Foundry Studio`,
                                            W9SRTu3D9: `"The approval workflows changed everything. I set a $500 auto-approve rule and now only review what actually needs my attention."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-1frjm4h-container`,
                                          "data-framer-name": `Testimonial Card 1`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 1`,
                                          nodeId: `AvqSMGNsS`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 270,
                                                pixelWidth: 270,
                                                src: `../../assets/images/9recIF4fkRJ9pFlPX74y7IHnRd4.png`,
                                              },
                                              `Circular profile photo of Sofia Reyes, Head of Ops at Stackly, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `AvqSMGNsS`,
                                            k85eYuHEz: `Sofia Reyes`,
                                            layoutId: `AvqSMGNsS`,
                                            name: `Testimonial Card 1`,
                                            sOAcreWjM: `Head of Ops, Stackly`,
                                            W9SRTu3D9: `"My team used to dread submitting expenses. Now they don't think about it — snap and move on. Adoption was immediate and I didn't have to chase a single person."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    ],
                                    speed: 50,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                              p(G, {
                                children: p(H, {
                                  className: `framer-171k5td-container`,
                                  isAuthoredByUser: !0,
                                  isModuleExternal: !0,
                                  nodeId: `izaX2ZKCt`,
                                  scopeId: `augiA20Il`,
                                  children: p(yn, {
                                    alignment: `center`,
                                    direction: `left`,
                                    fadeOptions: {
                                      fadeAlpha: 0,
                                      fadeContent: !0,
                                      fadeInset: 0,
                                      fadeWidth: 0,
                                      overflow: !1,
                                    },
                                    gap: 8,
                                    height: `100%`,
                                    hoverFactor: 0,
                                    id: `izaX2ZKCt`,
                                    layoutId: `izaX2ZKCt`,
                                    padding: 0,
                                    paddingBottom: 0,
                                    paddingLeft: 0,
                                    paddingPerSide: !1,
                                    paddingRight: 0,
                                    paddingTop: 0,
                                    sizingOptions: { heightType: !0, widthType: !0 },
                                    slots: [
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-s93kw8-container`,
                                          "data-framer-name": `Testimonial Card 5`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 5`,
                                          nodeId: `f5KMSOzgW`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 270,
                                                pixelWidth: 270,
                                                src: `../../assets/images/30CFXUnCk8STcw46pYUO2uxJ0.png`,
                                              },
                                              `Circular profile photo of Alex Patel, CEO of Foundry Studio, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `f5KMSOzgW`,
                                            k85eYuHEz: `Alex Patel`,
                                            layoutId: `f5KMSOzgW`,
                                            name: `Testimonial Card 5`,
                                            sOAcreWjM: `CEO, Foundry Studio`,
                                            W9SRTu3D9: `"The approval workflows changed everything for me. I set a $500 auto-approve rule and now only see what actually needs my attention — maybe 3 or 4 items a week."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-kxv7qe-container`,
                                          "data-framer-name": `Testimonial Card 6`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 6`,
                                          nodeId: `npKS3gLrM`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 270,
                                                pixelWidth: 270,
                                                src: `../../assets/images/8d05ZYSGzRhylsMyJawQcE6Sw2o.png`,
                                              },
                                              `Circular profile photo of Tom Nakamura, Founder of Pulse Analytics, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `npKS3gLrM`,
                                            k85eYuHEz: `Tom Nakamura`,
                                            layoutId: `npKS3gLrM`,
                                            name: `Testimonial Card 6`,
                                            sOAcreWjM: `Founder, Pulse Analytics`,
                                            W9SRTu3D9: `"As a solo founder doing everything manually, the free tier alone saved me 6 hours a month. I upgraded after two weeks."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-x5k326-container`,
                                          "data-framer-name": `Testimonial Card 7`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 7`,
                                          nodeId: `Fc2FqoR_o`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 791,
                                                pixelWidth: 783,
                                                src: `../../assets/images/2ANM3E8gLWnuM9ksYJkwGuFH0s.jpg`,
                                                srcSet: `../../assets/images/2ANM3E8gLWnuM9ksYJkwGuFH0s.jpg 783w`,
                                              },
                                              `Circular profile photo of Lisa Liu, CFO of Meridian Labs, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `Fc2FqoR_o`,
                                            k85eYuHEz: `Lisa Liu`,
                                            layoutId: `Fc2FqoR_o`,
                                            name: `Testimonial Card 7`,
                                            sOAcreWjM: `CFO, Meridian Labs`,
                                            W9SRTu3D9: `"As a solo consultant, tax season used to be a nightmare. PayFlow's automatic categorization saved me 20+ hours this year. Worth every penny."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-jlq06y-container`,
                                          "data-framer-name": `Testimonial Card 8`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 8`,
                                          nodeId: `U0vo2gcDN`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 271,
                                                pixelWidth: 271,
                                                src: `../../assets/images/wnEMLIn6ABgtAMHCO0AOYDc90.png`,
                                              },
                                              `Circular profile photo of Yuki Sato, Finance Lead at Orbit, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `U0vo2gcDN`,
                                            k85eYuHEz: `Yuki Sato`,
                                            layoutId: `U0vo2gcDN`,
                                            name: `Testimonial Card 8`,
                                            sOAcreWjM: `Finance Lead, Orbit`,
                                            W9SRTu3D9: `"We cut our month-end close from 3 days to under 4 hours. The AI categorization is worth every penny on its own — I've tested it across five different currencies and it just works."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      p(G, {
                                        height: 275,
                                        width: `335px`,
                                        children: p(H, {
                                          className: `framer-1bayoj-container`,
                                          "data-framer-name": `Testimonial Card 9`,
                                          inComponentSlot: !0,
                                          name: `Testimonial Card 9`,
                                          nodeId: `N0KDckwBh`,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: p(wo, {
                                            heejnWipa: xs(
                                              {
                                                pixelHeight: 271,
                                                pixelWidth: 271,
                                                src: `../../assets/images/gQ1NaBKbsRn3UTtYc81AcZxRuo.png`,
                                              },
                                              `Circular profile photo of James Liu, CFO of Meridian Labs, smiling.`
                                            ),
                                            height: `100%`,
                                            id: `N0KDckwBh`,
                                            k85eYuHEz: `James Liu`,
                                            layoutId: `N0KDckwBh`,
                                            name: `Testimonial Card 9`,
                                            sOAcreWjM: `CFO, Meridian Labs`,
                                            W9SRTu3D9: `"Honestly surprised it's this affordable. We benchmarked it against Ramp and the feature gap doesn't justify the price difference at all."`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    ],
                                    speed: 50,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-sttaa4`,
                      "data-framer-name": `Customer Stories`,
                      id: me,
                      layout: E,
                      ref: he,
                      children: h(`div`, {
                        className: `framer-1doe8wo`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-vxyly5`,
                            "data-framer-name": `Title Wrapper`,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    y: (d?.y || 0) + 0 + 9589.4 + 40 + 0 + 0 + 0 + 0 + 0,
                                  },
                                  ywgPVL6oQ: {
                                    y: (d?.y || 0) + 0 + 7186.2 + 40 + 0 + 0 + 0 + 0 + 0,
                                  },
                                },
                                children: p(G, {
                                  height: 18,
                                  y: (d?.y || 0) + 0 + 8235.2 + 60 + 0 + 0 + 0 + 0 + 0,
                                  children: p(H, {
                                    className: `framer-to0q0p-container`,
                                    nodeId: `rPY0d_MIw`,
                                    scopeId: `augiA20Il`,
                                    children: p(ft, {
                                      GV8NQS9He: `Customer Stories`,
                                      height: `100%`,
                                      id: `rPY0d_MIw`,
                                      layoutId: `rPY0d_MIw`,
                                      variant: $(`g_kFTgmFH`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: h(`h2`, {
                                    className: `framer-styles-preset-dpkcyd`,
                                    "data-styles-preset": `rPFGBCgWm`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                    children: [`Real results from`, p(`br`, {}), `real customers`],
                                  }),
                                }),
                                className: `framer-1askn20`,
                                "data-framer-name": `Heading`,
                                effect: gs,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(Po, {
                                __framer__animate: { transition: os },
                                __framer__animateOnce: !0,
                                __framer__enter: _s,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0.5,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 0.8,
                                children: p(a, {
                                  children: h(`p`, {
                                    className: `framer-styles-preset-z9blpo`,
                                    "data-styles-preset": `DEBNUzKsl`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                    children: [
                                      `From solo founders to enterprise finance teams, `,
                                      p(`br`, {}),
                                      `here's what the people who use Payflow every day have to say.`,
                                    ],
                                  }),
                                }),
                                className: `framer-1mir2f6`,
                                "data-framer-name": `Paragraph`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(be, {
                                links: [
                                  {
                                    href: { webPageId: `wDMacMFis` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `wDMacMFis` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `wDMacMFis` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        y: (d?.y || 0) + 0 + 9589.4 + 40 + 0 + 0 + 0 + 0 + 263.2,
                                      },
                                      ywgPVL6oQ: {
                                        y: (d?.y || 0) + 0 + 7186.2 + 40 + 0 + 0 + 0 + 0 + 263.2,
                                      },
                                    },
                                    children: p(G, {
                                      height: 49,
                                      y: (d?.y || 0) + 0 + 8235.2 + 60 + 0 + 0 + 0 + 0 + 275.2,
                                      children: p(Uo, {
                                        __framer__animate: { transition: vs },
                                        __framer__animateOnce: !0,
                                        __framer__enter: _s,
                                        __framer__styleAppearEffectEnabled: !0,
                                        __framer__threshold: 0.5,
                                        __perspectiveFX: !1,
                                        __targetOpacity: 1,
                                        className: `framer-1tzkp4k-container`,
                                        nodeId: `NNkdtI7nd`,
                                        rendersWithMotion: !0,
                                        scopeId: `augiA20Il`,
                                        children: p(Y, {
                                          breakpoint: x,
                                          overrides: {
                                            fscUm8Rg1: { p2PAKPGEq: e[2] },
                                            ywgPVL6oQ: { p2PAKPGEq: e[1] },
                                          },
                                          children: p(Ge, {
                                            height: `100%`,
                                            id: `NNkdtI7nd`,
                                            layoutId: `NNkdtI7nd`,
                                            Nf07IDQiu: `View all stories`,
                                            p2PAKPGEq: e[0],
                                            variant: $(`NDUgktqea`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            ],
                          }),
                          p(`div`, {
                            className: `framer-1ygwi5m`,
                            "data-framer-name": `Content Wrapper`,
                            children: p(`div`, {
                              className: `framer-a7ozlr`,
                              children: p(ge, {
                                children: p(ws, {
                                  query: Cs(),
                                  children: (e, t, n) =>
                                    p(_, {
                                      children: e?.map(
                                        (
                                          {
                                            bL6XD4LNH: e,
                                            ckuWZInTp: t,
                                            f780Wcxq_: n,
                                            FTSaqilky: r,
                                            HmJWS1T2O: i,
                                            id: a,
                                            KPFoISTRs: o,
                                            q_BQooKOL: s,
                                            v_Trdbbjp: c,
                                            vZcUYUmCT: l,
                                            wN6a8mOze: u,
                                            xUGa43xaA: f,
                                          },
                                          m
                                        ) => (
                                          (f ??= ``),
                                          (l ??= ``),
                                          (r ??= ``),
                                          (c ??= ``),
                                          (s ??= ``),
                                          (o ??= ``),
                                          (n ??= `#09F`),
                                          (e ??= ``),
                                          p(
                                            ne,
                                            {
                                              id: `I2DMtwfCR-${a}`,
                                              children: p(ue.Provider, {
                                                value: { bL6XD4LNH: e },
                                                children: p(be, {
                                                  links: [
                                                    {
                                                      href: {
                                                        pathVariables: { bL6XD4LNH: e },
                                                        webPageId: `nf88AIcvu`,
                                                      },
                                                      implicitPathVariables: void 0,
                                                    },
                                                    {
                                                      href: {
                                                        pathVariables: { bL6XD4LNH: e },
                                                        webPageId: `nf88AIcvu`,
                                                      },
                                                      implicitPathVariables: void 0,
                                                    },
                                                    {
                                                      href: {
                                                        pathVariables: { bL6XD4LNH: e },
                                                        webPageId: `nf88AIcvu`,
                                                      },
                                                      implicitPathVariables: void 0,
                                                    },
                                                  ],
                                                  children: (e) =>
                                                    p(Y, {
                                                      breakpoint: x,
                                                      overrides: {
                                                        fscUm8Rg1: {
                                                          y:
                                                            (d?.y || 0) +
                                                            0 +
                                                            9589.4 +
                                                            40 +
                                                            0 +
                                                            0 +
                                                            352.2 +
                                                            0 +
                                                            0 +
                                                            1503,
                                                        },
                                                        ywgPVL6oQ: {
                                                          height: 400,
                                                          width: `min(max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px), 800px)`,
                                                          y:
                                                            (d?.y || 0) +
                                                            0 +
                                                            7186.2 +
                                                            40 +
                                                            0 +
                                                            0 +
                                                            352.2 +
                                                            0 +
                                                            0 +
                                                            1248,
                                                        },
                                                      },
                                                      children: p(G, {
                                                        height: 485,
                                                        width: `max(min(${d?.width || `100vw`} * 0.9, 1200px), 1px)`,
                                                        y:
                                                          (d?.y || 0) +
                                                          0 +
                                                          8235.2 +
                                                          60 +
                                                          0 +
                                                          0 +
                                                          384.2 +
                                                          0 +
                                                          0 +
                                                          1503,
                                                        children: p(Uo, {
                                                          __perspectiveFX: !1,
                                                          __targetOpacity: 1,
                                                          className: `framer-whgdbr-container`,
                                                          nodeId: `mX_HizUfO`,
                                                          rendersWithMotion: !0,
                                                          scopeId: `augiA20Il`,
                                                          children: p(Y, {
                                                            breakpoint: x,
                                                            overrides: {
                                                              fscUm8Rg1: {
                                                                REHxOoLlu: e[2],
                                                                style: { width: `100%` },
                                                                variant: $(`zvsq_DzbS`),
                                                              },
                                                              ywgPVL6oQ: {
                                                                REHxOoLlu: e[1],
                                                                style: {
                                                                  height: `100%`,
                                                                  maxHeight: `100%`,
                                                                  maxWidth: `100%`,
                                                                  width: `100%`,
                                                                },
                                                                variant: $(`a1Hx5fdt4`),
                                                              },
                                                            },
                                                            children: p(sr, {
                                                              AMuaoN0Mm: n,
                                                              fou2NNgbI: f,
                                                              height: `100%`,
                                                              id: `mX_HizUfO`,
                                                              JtzM6ZMB8: Ss(t),
                                                              layoutId: `mX_HizUfO`,
                                                              lKwlq4oDD: s,
                                                              mUqlQK2sG: Ss(u),
                                                              REFGRacY6: l,
                                                              REHxOoLlu: e[0],
                                                              style: {
                                                                height: `100%`,
                                                                width: `100%`,
                                                              },
                                                              T5IwIZRb1: o,
                                                              ThDDH73ZY: c,
                                                              thUXQnDFf: r,
                                                              V0agMQmRI: Ss(i),
                                                              variant: $(`PgV0OFk21`),
                                                              width: `100%`,
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                }),
                                              }),
                                            },
                                            a
                                          )
                                        )
                                      ),
                                    }),
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-9lx4ra`,
                      "data-framer-name": `Pricing`,
                      id: K,
                      layout: E,
                      ref: J,
                      children: h(`div`, {
                        className: `framer-71va1r`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-got95d`,
                            "data-framer-name": `Title Wraper`,
                            children: [
                              h(`div`, {
                                className: `framer-1kfi2l1`,
                                "data-framer-name": `Label & Heading`,
                                children: [
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          12009.6 +
                                          40 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                      ywgPVL6oQ: {
                                        y:
                                          (d?.y || 0) + 0 + 9266.4 + 40 + 0 + 0 + 0 + 0 + 0 + 0 + 0,
                                      },
                                    },
                                    children: p(G, {
                                      height: 18,
                                      y: (d?.y || 0) + 0 + 10727.4 + 60 + 0 + 0 + 0 + 0 + 0 + 0 + 0,
                                      children: p(H, {
                                        className: `framer-12p87vb-container`,
                                        nodeId: `Xv2SqvMRn`,
                                        scopeId: `augiA20Il`,
                                        children: p(ft, {
                                          GV8NQS9He: `Pricing`,
                                          height: `100%`,
                                          id: `Xv2SqvMRn`,
                                          layoutId: `Xv2SqvMRn`,
                                          variant: $(`g_kFTgmFH`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        children: p(a, {
                                          children: p(`h2`, {
                                            className: `framer-styles-preset-dpkcyd`,
                                            "data-styles-preset": `rPFGBCgWm`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                            },
                                            children: `Simple, transparent pricing`,
                                          }),
                                        }),
                                      },
                                      ywgPVL6oQ: {
                                        children: p(a, {
                                          children: p(`h2`, {
                                            className: `framer-styles-preset-dpkcyd`,
                                            "data-styles-preset": `rPFGBCgWm`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                            },
                                            children: `Simple, transparent pricing`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: p(R, {
                                      __fromCanvasComponent: !0,
                                      children: p(a, {
                                        children: p(`h2`, {
                                          className: `framer-styles-preset-dpkcyd`,
                                          "data-styles-preset": `rPFGBCgWm`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `center`,
                                            "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                          },
                                          children: `Simple, transparent pricing`,
                                        }),
                                      }),
                                      className: `framer-180oijl`,
                                      "data-framer-name": `Heading`,
                                      effect: gs,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    children: p(a, {
                                      children: p(`p`, {
                                        className: `framer-styles-preset-z9blpo`,
                                        "data-styles-preset": `DEBNUzKsl`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                        },
                                        children: `No hidden fees. No surprises. Cancel anytime.`,
                                      }),
                                    }),
                                  },
                                  ywgPVL6oQ: {
                                    children: p(a, {
                                      children: p(`p`, {
                                        className: `framer-styles-preset-z9blpo`,
                                        "data-styles-preset": `DEBNUzKsl`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                        },
                                        children: `No hidden fees. No surprises. Cancel anytime.`,
                                      }),
                                    }),
                                  },
                                },
                                children: p(Po, {
                                  __framer__animate: { transition: os },
                                  __framer__animateOnce: !0,
                                  __framer__enter: _s,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 0.8,
                                  children: p(a, {
                                    children: p(`p`, {
                                      className: `framer-styles-preset-z9blpo`,
                                      "data-styles-preset": `DEBNUzKsl`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                      },
                                      children: `No hidden fees. No surprises. Cancel anytime.`,
                                    }),
                                  }),
                                  className: `framer-ujmt13`,
                                  "data-framer-name": `Paragraph`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          p(`div`, {
                            className: `framer-5n2al4`,
                            "data-framer-name": `Pricing Grid Wrapper`,
                            children: p(Y, {
                              breakpoint: x,
                              overrides: {
                                fscUm8Rg1: {
                                  width: `920px`,
                                  y: (d?.y || 0) + 0 + 12009.6 + 40 + 0 + 0 + 287.2 + 0,
                                },
                                ywgPVL6oQ: { y: (d?.y || 0) + 0 + 9266.4 + 40 + 0 + 0 + 287.2 + 0 },
                              },
                              children: p(G, {
                                height: 802,
                                width: `1060px`,
                                y: (d?.y || 0) + 0 + 10727.4 + 60 + 0 + 0 + 315.2 + 0,
                                children: p(H, {
                                  className: `framer-1ls5tn9-container`,
                                  nodeId: `m_uh5_07o`,
                                  scopeId: `augiA20Il`,
                                  children: p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: { obfsmpzmx: `flex-start` },
                                      ywgPVL6oQ: { obfsmpzmx: `flex-start` },
                                    },
                                    children: p(_a, {
                                      height: `100%`,
                                      id: `m_uh5_07o`,
                                      layoutId: `m_uh5_07o`,
                                      obfsmpzmx: `center`,
                                      style: { width: `100%` },
                                      variant: $(`qAy1hx_l0`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-1ozqfwl`,
                      "data-framer-name": `Security`,
                      id: _e,
                      layout: E,
                      ref: xe,
                      children: h(`div`, {
                        className: `framer-2y6961`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-ig4dh4`,
                            "data-framer-name": `Title Wrapper`,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    y: (d?.y || 0) + 0 + 13178.8 + 40 + 0 + 0 + 0 + 0 + 0,
                                  },
                                  ywgPVL6oQ: {
                                    y: (d?.y || 0) + 0 + 10435.6 + 40 + 0 + 0 + 0 + 0 + 0,
                                  },
                                },
                                children: p(G, {
                                  height: 18,
                                  y: (d?.y || 0) + 0 + 11964.6 + 60 + 0 + 0 + 0 + 0 + 0,
                                  children: p(H, {
                                    className: `framer-ip8h9o-container`,
                                    nodeId: `yvGm9ARrN`,
                                    scopeId: `augiA20Il`,
                                    children: p(ft, {
                                      GV8NQS9He: `Security`,
                                      height: `100%`,
                                      id: `yvGm9ARrN`,
                                      layoutId: `yvGm9ARrN`,
                                      variant: $(`g_kFTgmFH`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: h(`h2`, {
                                    className: `framer-styles-preset-dpkcyd`,
                                    "data-styles-preset": `rPFGBCgWm`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                    children: [
                                      `Certified secure,`,
                                      p(`br`, {}),
                                      `compliant by design`,
                                    ],
                                  }),
                                }),
                                className: `framer-dubkzw`,
                                "data-framer-name": `Heading`,
                                effect: gs,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              p(Po, {
                                __framer__animate: { transition: os },
                                __framer__animateOnce: !0,
                                __framer__enter: _s,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0.5,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 0.8,
                                children: p(a, {
                                  children: p(`p`, {
                                    className: `framer-styles-preset-z9blpo`,
                                    "data-styles-preset": `DEBNUzKsl`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    },
                                    children: `Independently audited to SOC 2 Type II, ISO 27001, and GDPR — with encryption, granular access controls, and continuous monitoring built into every layer of Payflow.`,
                                  }),
                                }),
                                className: `framer-18kqkie`,
                                "data-framer-name": `Paragraph`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          h(`div`, {
                            className: `framer-zggooi`,
                            "data-framer-name": `Content Wrapper`,
                            children: [
                              h(`div`, {
                                className: `framer-1xm71tc`,
                                "data-framer-name": `Card Container`,
                                children: [
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        height: 320,
                                        width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          13178.8 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                      ywgPVL6oQ: {
                                        height: 321,
                                        width: `max((min(min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px), 800px) - 8px) / 2, 50px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          10435.6 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    children: p(G, {
                                      height: 333,
                                      width: `max((min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px) - 24px) / 4, 1px)`,
                                      y: (d?.y || 0) + 0 + 11964.6 + 60 + 0 + 0 + 315.2 + 0 + 0 + 0,
                                      children: p(H, {
                                        className: `framer-13t83ur-container`,
                                        nodeId: `TZfszekfb`,
                                        scopeId: `augiA20Il`,
                                        children: p(Kn, {
                                          cxyhdyKMU: `Independently audited controls for security, availability, and confidentiality.`,
                                          height: `100%`,
                                          id: `TZfszekfb`,
                                          layoutId: `TZfszekfb`,
                                          QyzIdyESw: xs(
                                            {
                                              pixelHeight: 64,
                                              pixelWidth: 64,
                                              src: `../../assets/images/xkYpV98WWniejL3UVXpMPZlXo.svg`,
                                            },
                                            ``
                                          ),
                                          style: { height: `100%`, width: `100%` },
                                          tWOkxlOVe: `SOC 2 Type II`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        height: 320,
                                        width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          13178.8 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          328,
                                      },
                                      ywgPVL6oQ: {
                                        height: 321,
                                        width: `max((min(min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px), 800px) - 8px) / 2, 50px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          10435.6 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    children: p(G, {
                                      height: 333,
                                      width: `max((min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px) - 24px) / 4, 1px)`,
                                      y: (d?.y || 0) + 0 + 11964.6 + 60 + 0 + 0 + 315.2 + 0 + 0 + 0,
                                      children: p(H, {
                                        className: `framer-xoma93-container`,
                                        nodeId: `LSqoZRDkR`,
                                        scopeId: `augiA20Il`,
                                        children: p(Kn, {
                                          cxyhdyKMU: `Enterprise-grade reliability, backed by a 99.9% uptime service agreement.`,
                                          height: `100%`,
                                          id: `LSqoZRDkR`,
                                          layoutId: `LSqoZRDkR`,
                                          QyzIdyESw: xs(
                                            {
                                              pixelHeight: 64,
                                              pixelWidth: 64,
                                              src: `../../assets/images/AxRl37zVWRgc5u2LvOQmm2w8Y4.svg`,
                                            },
                                            ``
                                          ),
                                          style: { height: `100%`, width: `100%` },
                                          tWOkxlOVe: `99.9% Uptime SLA`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        height: 320,
                                        width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          13178.8 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          656,
                                      },
                                      ywgPVL6oQ: {
                                        height: 321,
                                        width: `max((min(min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px), 800px) - 8px) / 2, 50px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          10435.6 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          329,
                                      },
                                    },
                                    children: p(G, {
                                      height: 333,
                                      width: `max((min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px) - 24px) / 4, 1px)`,
                                      y: (d?.y || 0) + 0 + 11964.6 + 60 + 0 + 0 + 315.2 + 0 + 0 + 0,
                                      children: p(H, {
                                        className: `framer-t7pf4b-container`,
                                        nodeId: `bAD9nuaHg`,
                                        scopeId: `augiA20Il`,
                                        children: p(Kn, {
                                          cxyhdyKMU: `Information security managed to the recognized ISO/IEC 27001 standard, yearly.`,
                                          height: `100%`,
                                          id: `bAD9nuaHg`,
                                          layoutId: `bAD9nuaHg`,
                                          QyzIdyESw: xs(
                                            {
                                              pixelHeight: 64,
                                              pixelWidth: 64,
                                              src: `../../assets/images/ft8nMCt6A0x2ZgSm6UJY2FtOvc.svg`,
                                            },
                                            ``
                                          ),
                                          style: { height: `100%`, width: `100%` },
                                          tWOkxlOVe: `ISO 27001`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(Y, {
                                    breakpoint: x,
                                    overrides: {
                                      fscUm8Rg1: {
                                        height: 320,
                                        width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          13178.8 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          984,
                                      },
                                      ywgPVL6oQ: {
                                        height: 321,
                                        width: `max((min(min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px), 800px) - 8px) / 2, 50px)`,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          10435.6 +
                                          40 +
                                          0 +
                                          0 +
                                          287.2 +
                                          0 +
                                          0 +
                                          0 +
                                          329,
                                      },
                                    },
                                    children: p(G, {
                                      height: 333,
                                      width: `max((min(min(${d?.width || `100vw`} * 0.9, 1200px), 1280px) - 24px) / 4, 1px)`,
                                      y: (d?.y || 0) + 0 + 11964.6 + 60 + 0 + 0 + 315.2 + 0 + 0 + 0,
                                      children: p(H, {
                                        className: `framer-ox1b1t-container`,
                                        nodeId: `iK13z_8mZ`,
                                        scopeId: `augiA20Il`,
                                        children: p(Kn, {
                                          cxyhdyKMU: `Privacy by design and full GDPR protection — your data always stays yours.`,
                                          height: `100%`,
                                          id: `iK13z_8mZ`,
                                          layoutId: `iK13z_8mZ`,
                                          QyzIdyESw: xs(
                                            {
                                              pixelHeight: 64,
                                              pixelWidth: 64,
                                              src: `../../assets/images/DEUAbPOnYvcpeBjExgGPpuBzCk.svg`,
                                            },
                                            ``
                                          ),
                                          style: { height: `100%`, width: `100%` },
                                          tWOkxlOVe: `GDPR Compliant`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              h(Jo, {
                                className: `framer-1w1pylb`,
                                tickerEffectAlign: `center`,
                                tickerEffectDirectionModifier: `default`,
                                tickerEffectDraggable: !1,
                                tickerEffectEnabled: !0,
                                tickerEffectGap: `24px`,
                                tickerEffectHoverModifier: 100,
                                tickerEffectOverflow: `clip`,
                                tickerEffectPosition: `relative`,
                                tickerEffectStackDirection: `row`,
                                tickerEffectVelocity: 30,
                                children: [
                                  p(L, {
                                    children: p(`div`, {
                                      className: `framer-jqz2n1`,
                                      "data-framer-name": `Line`,
                                    }),
                                  }),
                                  p(L, {
                                    children: p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            13178.8 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            1344 +
                                            3.5,
                                        },
                                        ywgPVL6oQ: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            10435.6 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            690 +
                                            3.5,
                                        },
                                      },
                                      children: p(G, {
                                        height: 27,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          11964.6 +
                                          60 +
                                          0 +
                                          0 +
                                          315.2 +
                                          0 +
                                          373 +
                                          3.5,
                                        children: p(H, {
                                          className: `framer-xu44tt-container`,
                                          nodeId: `B78Q8VgGa`,
                                          scopeId: `augiA20Il`,
                                          children: p(Q, {
                                            height: `100%`,
                                            id: `B78Q8VgGa`,
                                            layoutId: `B78Q8VgGa`,
                                            SCg_sM5EL: `PCI DSS compliant`,
                                            variant: $(`ybVla_wQQ`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(L, {
                                    children: p(`div`, {
                                      className: `framer-1uw65dm`,
                                      "data-framer-name": `Line`,
                                    }),
                                  }),
                                  p(L, {
                                    children: p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            13178.8 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            1344 +
                                            3.5,
                                        },
                                        ywgPVL6oQ: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            10435.6 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            690 +
                                            3.5,
                                        },
                                      },
                                      children: p(G, {
                                        height: 27,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          11964.6 +
                                          60 +
                                          0 +
                                          0 +
                                          315.2 +
                                          0 +
                                          373 +
                                          3.5,
                                        children: p(H, {
                                          className: `framer-1q297ax-container`,
                                          nodeId: `tkEfEdDjH`,
                                          scopeId: `augiA20Il`,
                                          children: p(Q, {
                                            height: `100%`,
                                            id: `tkEfEdDjH`,
                                            layoutId: `tkEfEdDjH`,
                                            SCg_sM5EL: `AES-256 encryption`,
                                            variant: $(`ybVla_wQQ`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(L, {
                                    children: p(`div`, {
                                      className: `framer-9mjqm9`,
                                      "data-framer-name": `Line`,
                                    }),
                                  }),
                                  p(L, {
                                    children: p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            13178.8 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            1344 +
                                            3.5,
                                        },
                                        ywgPVL6oQ: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            10435.6 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            690 +
                                            3.5,
                                        },
                                      },
                                      children: p(G, {
                                        height: 27,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          11964.6 +
                                          60 +
                                          0 +
                                          0 +
                                          315.2 +
                                          0 +
                                          373 +
                                          3.5,
                                        children: p(H, {
                                          className: `framer-1g3cmfu-container`,
                                          nodeId: `MmSYLXv9O`,
                                          scopeId: `augiA20Il`,
                                          children: p(Q, {
                                            height: `100%`,
                                            id: `MmSYLXv9O`,
                                            layoutId: `MmSYLXv9O`,
                                            SCg_sM5EL: `SSO & SAML`,
                                            variant: $(`ybVla_wQQ`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(L, {
                                    children: p(`div`, {
                                      className: `framer-t4vnt9`,
                                      "data-framer-name": `Line`,
                                    }),
                                  }),
                                  p(L, {
                                    children: p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            13178.8 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            1344 +
                                            3.5,
                                        },
                                        ywgPVL6oQ: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            10435.6 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            690 +
                                            3.5,
                                        },
                                      },
                                      children: p(G, {
                                        height: 27,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          11964.6 +
                                          60 +
                                          0 +
                                          0 +
                                          315.2 +
                                          0 +
                                          373 +
                                          3.5,
                                        children: p(H, {
                                          className: `framer-g5e34r-container`,
                                          nodeId: `ai3gN_DvM`,
                                          scopeId: `augiA20Il`,
                                          children: p(Q, {
                                            height: `100%`,
                                            id: `ai3gN_DvM`,
                                            layoutId: `ai3gN_DvM`,
                                            SCg_sM5EL: `Role-based access`,
                                            variant: $(`ybVla_wQQ`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                  p(L, {
                                    children: p(`div`, {
                                      className: `framer-11ip093`,
                                      "data-framer-name": `Line`,
                                    }),
                                  }),
                                  p(L, {
                                    children: p(Y, {
                                      breakpoint: x,
                                      overrides: {
                                        fscUm8Rg1: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            13178.8 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            1344 +
                                            3.5,
                                        },
                                        ywgPVL6oQ: {
                                          y:
                                            (d?.y || 0) +
                                            0 +
                                            10435.6 +
                                            40 +
                                            0 +
                                            0 +
                                            287.2 +
                                            0 +
                                            690 +
                                            3.5,
                                        },
                                      },
                                      children: p(G, {
                                        height: 27,
                                        y:
                                          (d?.y || 0) +
                                          0 +
                                          11964.6 +
                                          60 +
                                          0 +
                                          0 +
                                          315.2 +
                                          0 +
                                          373 +
                                          3.5,
                                        children: p(H, {
                                          className: `framer-i8evvu-container`,
                                          nodeId: `xw7uMSA5h`,
                                          scopeId: `augiA20Il`,
                                          children: p(Q, {
                                            height: `100%`,
                                            id: `xw7uMSA5h`,
                                            layoutId: `xw7uMSA5h`,
                                            SCg_sM5EL: `CCPA compliant`,
                                            variant: $(`ybVla_wQQ`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-rc2t31`,
                      "data-framer-name": `FAQ Sections`,
                      id: Ce,
                      layout: E,
                      ref: we,
                      children: h(`div`, {
                        className: `framer-r21v93`,
                        "data-framer-name": `Container`,
                        children: [
                          h(`div`, {
                            className: `framer-k3o6gf`,
                            "data-framer-name": `Title Wrapper`,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: { y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 0 + 0 + 0 },
                                  ywgPVL6oQ: { y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 0 + 0 + 0 },
                                },
                                children: p(G, {
                                  height: 18,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 0 + 0 + 0,
                                  children: p(H, {
                                    className: `framer-1mwpppt-container`,
                                    nodeId: `voS87nKnt`,
                                    scopeId: `augiA20Il`,
                                    children: p(ft, {
                                      GV8NQS9He: `FAQs`,
                                      height: `100%`,
                                      id: `voS87nKnt`,
                                      layoutId: `voS87nKnt`,
                                      variant: $(`g_kFTgmFH`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(R, {
                                __fromCanvasComponent: !0,
                                children: p(a, {
                                  children: h(`h2`, {
                                    className: `framer-styles-preset-dpkcyd`,
                                    "data-styles-preset": `rPFGBCgWm`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `center` },
                                    children: [`Have questions?`, p(`br`, {}), `Find answers.`],
                                  }),
                                }),
                                className: `framer-5pczoa`,
                                "data-framer-name": `Heading`,
                                effect: gs,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          h(`div`, {
                            className: `framer-33x9rm`,
                            "data-framer-name": `FAQ List`,
                            children: [
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 0,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 0,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 0,
                                  children: p(H, {
                                    className: `framer-1qlxnfd-container`,
                                    nodeId: `XH3mXReLC`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `XH3mXReLC`,
                                      layoutId: `XH3mXReLC`,
                                      nQlyVetl3: `Yes — every Professional plan comes with a 14-day free trial, no credit card required. You get full access to every feature so you can see exactly what Payflow delivers before you commit. After the trial, plans start at $16 per user per month.`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `Is there a free trial?`,
                                      variant: $(`zn8RcOP46`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 72,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 72,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 72,
                                  children: p(H, {
                                    className: `framer-5brhu2-container`,
                                    nodeId: `nd9xDWQjf`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `nd9xDWQjf`,
                                      layoutId: `nd9xDWQjf`,
                                      nQlyVetl3: `Our AI correctly extracts vendor, amount, date, and category on over 97% of receipts — paper, PDF, or forwarded email. For the small percentage it's unsure about, it flags for your review rather than guessing. Most users report correcting it fewer than twice a month.`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `How accurate is the AI receipt scanning?`,
                                      variant: $(`y7eYKcZ_b`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 144,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 144,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 144,
                                  children: p(H, {
                                    className: `framer-az1r6d-container`,
                                    nodeId: `L8mr5XfYc`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `L8mr5XfYc`,
                                      layoutId: `L8mr5XfYc`,
                                      nQlyVetl3: `Most teams are fully up and running in under 10 minutes. Connect your bank or card, invite your team, and set your first approval policy — that's it. Integrations with QuickBooks or Xero take another 2–3 minutes and are fully automatic from there.`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `How long does setup actually take?`,
                                      variant: $(`y7eYKcZ_b`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 216,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 216,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 216,
                                  children: p(H, {
                                    className: `framer-opydfu-container`,
                                    nodeId: `Z3iFaKqPA`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `Z3iFaKqPA`,
                                      layoutId: `Z3iFaKqPA`,
                                      nQlyVetl3: `Yes, and it's straightforward. We support CSV import from all major expense platforms, and your historical data comes with you. Most teams complete a full migration in an afternoon. We also offer white-glove migration support on the Pro and Enterprise plans.`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `Can I switch from Expensify or Ramp?`,
                                      variant: $(`y7eYKcZ_b`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 288,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 288,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 288,
                                  children: p(H, {
                                    className: `framer-11hjixk-container`,
                                    nodeId: `t49XZwGjX`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `t49XZwGjX`,
                                      layoutId: `t49XZwGjX`,
                                      nQlyVetl3: `We have native two-way sync with QuickBooks, Xero, and NetSuite. We also connect to Sage, FreshBooks, and Wave via our API. Data flows in real time — no manual exports, no CSV uploads, no end-of-month data entry. Your accountant will notice the difference immediately.`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `What accounting tools does PayFlow connect to?`,
                                      variant: $(`y7eYKcZ_b`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 360,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 360,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 360,
                                  children: p(H, {
                                    className: `framer-xs5ile-container`,
                                    nodeId: `tAraTfGwk`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `tAraTfGwk`,
                                      layoutId: `tAraTfGwk`,
                                      nQlyVetl3: `PayFlow is SOC 2 Type II certified, GDPR compliant, and PCI DSS Level 1 certified. All data is encrypted with AES-256 at rest and in transit. We maintain full audit logs on every action, and we never sell or share your data.\\`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `Is my financial data secure?`,
                                      variant: $(`y7eYKcZ_b`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 432,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 432,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 432,
                                  children: p(H, {
                                    className: `framer-11h2qs8-container`,
                                    nodeId: `QmHAymZ2E`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `QmHAymZ2E`,
                                      layoutId: `QmHAymZ2E`,
                                      nQlyVetl3: `We'll notify you before you hit the limit — never after. You can upgrade to Pro at any time, and your existing data carries over seamlessly. There's no penalty for staying on the free plan, and no features get removed unless they were Pro-only to begin with.`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `What happens when I hit the free plan limit?`,
                                      variant: $(`y7eYKcZ_b`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              p(Y, {
                                breakpoint: x,
                                overrides: {
                                  fscUm8Rg1: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 14924 + 40 + 0 + 141.2 + 0 + 504,
                                  },
                                  ywgPVL6oQ: {
                                    width: `min(min(${d?.width || `100vw`} * 0.9, 1200px), 800px)`,
                                    y: (d?.y || 0) + 0 + 11526.8 + 40 + 0 + 141.2 + 0 + 504,
                                  },
                                },
                                children: p(G, {
                                  height: 40,
                                  width: `min(min(${d?.width || `100vw`} * 0.9, 1200px) * 0.7, 800px)`,
                                  y: (d?.y || 0) + 0 + 12806.8 + 60 + 0 + 165.2 + 0 + 504,
                                  children: p(H, {
                                    className: `framer-p2zi6y-container`,
                                    nodeId: `YYzDwxvaG`,
                                    scopeId: `augiA20Il`,
                                    children: p(to, {
                                      height: `100%`,
                                      id: `YYzDwxvaG`,
                                      layoutId: `YYzDwxvaG`,
                                      nQlyVetl3: `Enterprise plans include a dedicated Customer Success Manager, onboarding assistance, custom SLA agreements, and a private Slack channel with our team. We also offer security reviews, custom contract terms, and SSO configuration for larger organizations.`,
                                      style: { width: `100%` },
                                      TfXyuMbLT: `Do you offer support for Enterprise customers?`,
                                      variant: $(`y7eYKcZ_b`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    p(S.section, {
                      className: `framer-63k8if`,
                      "data-framer-name": `CTA`,
                      id: Te,
                      layout: E,
                      ref: Ee,
                      children: p(Y, {
                        breakpoint: x,
                        overrides: {
                          fscUm8Rg1: {
                            background: {
                              alt: `A peaceful watercolor painting of misty hills and green pine trees under a cloudy sky, representing organic business growth.`,
                              fit: `fill`,
                              intrinsicHeight: 3159,
                              intrinsicWidth: 4297,
                              loading: B((d?.y || 0) + 0 + 15689.2 + 40),
                              pixelHeight: 3159,
                              pixelWidth: 4297,
                              positionX: `center`,
                              positionY: `bottom`,
                              sizes: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                              src: `../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?width=4297&height=3159`,
                              srcSet: `../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=512&width=4297&height=3159 512w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=1024&width=4297&height=3159 1024w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg 2048w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=4096&width=4297&height=3159 4096w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?width=4297&height=3159 4297w`,
                            },
                          },
                          ywgPVL6oQ: {
                            background: {
                              alt: `A peaceful watercolor painting of misty hills and green pine trees under a cloudy sky, representing organic business growth.`,
                              fit: `fill`,
                              intrinsicHeight: 3159,
                              intrinsicWidth: 4297,
                              loading: B((d?.y || 0) + 0 + 12292 + 40),
                              pixelHeight: 3159,
                              pixelWidth: 4297,
                              positionX: `center`,
                              positionY: `bottom`,
                              sizes: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                              src: `../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?width=4297&height=3159`,
                              srcSet: `../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=512&width=4297&height=3159 512w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=1024&width=4297&height=3159 1024w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg 2048w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=4096&width=4297&height=3159 4096w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?width=4297&height=3159 4297w`,
                            },
                          },
                        },
                        children: h(q, {
                          background: {
                            alt: `A peaceful watercolor painting of misty hills and green pine trees under a cloudy sky, representing organic business growth.`,
                            fit: `fill`,
                            intrinsicHeight: 3159,
                            intrinsicWidth: 4297,
                            loading: B((d?.y || 0) + 0 + 13636 + 60),
                            pixelHeight: 3159,
                            pixelWidth: 4297,
                            positionX: `center`,
                            positionY: `bottom`,
                            sizes: `min(${d?.width || `100vw`} * 0.9, 1200px)`,
                            src: `../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?width=4297&height=3159`,
                            srcSet: `../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=512&width=4297&height=3159 512w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=1024&width=4297&height=3159 1024w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg 2048w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?scale-down-to=4096&width=4297&height=3159 4096w,../../assets/images/AeRcUuogo8PqQ4xMEzB8fSQo3c.jpg?width=4297&height=3159 4297w`,
                          },
                          className: `framer-1iwq6tz`,
                          "data-framer-name": `Container`,
                          children: [
                            p(`div`, {
                              className: `framer-13djaat`,
                              "data-framer-name": `Overlay`,
                            }),
                            p(R, {
                              __fromCanvasComponent: !0,
                              children: p(a, {
                                children: h(`h2`, {
                                  className: `framer-styles-preset-dpkcyd`,
                                  "data-styles-preset": `rPFGBCgWm`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `center`,
                                    "--framer-text-color": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                  },
                                  children: [`Ready to take `, p(`br`, {}), `back your time?`],
                                }),
                              }),
                              className: `framer-w1xsuv`,
                              "data-framer-name": `Heading`,
                              effect: gs,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            p(be, {
                              links: [
                                { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                p(Y, {
                                  breakpoint: x,
                                  overrides: {
                                    fscUm8Rg1: { y: (d?.y || 0) + 0 + 15689.2 + 40 + 120 + 83.2 },
                                    ywgPVL6oQ: { y: (d?.y || 0) + 0 + 12292 + 40 + 120 + 87.2 },
                                  },
                                  children: p(G, {
                                    height: 49,
                                    y: (d?.y || 0) + 0 + 13636 + 60 + 120 + 87.2,
                                    children: p(Uo, {
                                      __framer__animate: { transition: ns },
                                      __framer__animateOnce: !0,
                                      __framer__enter: _s,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-1plbug1-container`,
                                      nodeId: `IlKDFXIAL`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: p(Y, {
                                        breakpoint: x,
                                        overrides: {
                                          fscUm8Rg1: { p2PAKPGEq: e[2] },
                                          ywgPVL6oQ: { p2PAKPGEq: e[1] },
                                        },
                                        children: p(Ge, {
                                          height: `100%`,
                                          id: `IlKDFXIAL`,
                                          layoutId: `IlKDFXIAL`,
                                          Nf07IDQiu: `Get a free demo`,
                                          p2PAKPGEq: e[0],
                                          variant: $(`fDVZcanAq`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
                p(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-2eVyK.framer-lux5qc, .framer-2eVyK .framer-lux5qc { display: block; }`,
        `.framer-2eVyK.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-2eVyK .framer-1ifdq1e-container, .framer-2eVyK .framer-1cpnpul-container, .framer-2eVyK .framer-6qw9o2-container, .framer-2eVyK .framer-1wxxy90-container, .framer-2eVyK .framer-142qtay-container, .framer-2eVyK .framer-10jegbn-container, .framer-2eVyK .framer-to0q0p-container, .framer-2eVyK .framer-1tzkp4k-container, .framer-2eVyK .framer-12p87vb-container, .framer-2eVyK .framer-ip8h9o-container, .framer-2eVyK .framer-xu44tt-container, .framer-2eVyK .framer-1q297ax-container, .framer-2eVyK .framer-1g3cmfu-container, .framer-2eVyK .framer-g5e34r-container, .framer-2eVyK .framer-i8evvu-container, .framer-2eVyK .framer-1mwpppt-container, .framer-2eVyK .framer-1plbug1-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-2eVyK .framer-lpd668 { flex: none; height: 1px; left: calc(50.00000000000002% - 100% / 2); overflow: hidden; position: absolute; top: 4px; width: 100%; z-index: 0; }`,
        `.framer-2eVyK .framer-14ez6co { align-content: center; align-items: center; background-color: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, #fbfcf8); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 160px 0px 120px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-14vtwwh, .framer-2eVyK .framer-az7oa2, .framer-2eVyK .framer-2y6961 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; max-width: 1200px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 90%; }`,
        `.framer-2eVyK .framer-syvxx9, .framer-2eVyK .framer-18eappw, .framer-2eVyK .framer-1yr1hav, .framer-2eVyK .framer-vxyly5, .framer-2eVyK .framer-got95d, .framer-2eVyK .framer-1kfi2l1, .framer-2eVyK .framer-ig4dh4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1b0ixyi { --border-bottom-width: 1px; --border-color: var(--token-c4764dd8-3845-4ee7-824c-3e01149901e6, rgba(26, 26, 26, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, #f1f2ed); border-bottom-left-radius: 1000px; border-bottom-right-radius: 1000px; border-top-left-radius: 1000px; border-top-right-radius: 1000px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 4px 12px 4px 4px; position: relative; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-2eVyK .framer-110q9az { aspect-ratio: 1 / 1; border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 28px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-18jlper { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-2eVyK .framer-17ti3na, .framer-2eVyK .framer-1eswliq, .framer-2eVyK .framer-1ysanm3, .framer-2eVyK .framer-qqb139, .framer-2eVyK .framer-1askn20, .framer-2eVyK .framer-180oijl, .framer-2eVyK .framer-dubkzw, .framer-2eVyK .framer-w1xsuv { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 850px; position: relative; white-space: pre-wrap; width: 80%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-1ogwfqd { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 650px; position: relative; white-space: pre-wrap; width: 60%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-xxmzwn-container { flex: none; height: auto; position: relative; width: auto; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-2eVyK .framer-rosd92 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-2eVyK .framer-lp2he7 { align-content: center; align-items: center; aspect-ratio: 0.7642857142857142 / 1; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 12px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-1i0hv0r { --border-bottom-width: 1px; --border-color: var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, #ffffff); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; -webkit-mask: linear-gradient(0deg, #000000 0%, rgba(0,0,0,0) 97%) add; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; flex: 1 0 0px; gap: 0px; height: 100%; mask: linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 97%) add; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-17tri62 { -webkit-backdrop-filter: blur(5px); aspect-ratio: 1.6968641114982579 / 1; backdrop-filter: blur(5px); background-color: var(--token-b45c8585-96d0-45c7-806f-58e80f7b3bf1, rgba(251, 252, 248, 0.85)); border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; bottom: 94px; flex: none; height: auto; left: 50%; overflow: visible; position: absolute; transform: translateX(-50%); width: 60%; z-index: 1; }`,
        `.framer-2eVyK .framer-ajpihx { aspect-ratio: 1.6968641114982579 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; bottom: 42px; flex: none; height: auto; left: 50%; overflow: visible; position: absolute; transform: translateX(-50%); width: 72%; z-index: 1; }`,
        `.framer-2eVyK .framer-r8zwga { align-self: stretch; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; flex: 2 0 0px; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-tb13ul { -webkit-backdrop-filter: blur(5px); align-content: center; align-items: center; aspect-ratio: 1.3071808510638299 / 1; backdrop-filter: blur(5px); background-color: var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(248, 248, 246, 0.3)); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: center; left: 60px; overflow: visible; padding: 16px; position: absolute; top: 60px; width: 100%; }`,
        `.framer-2eVyK .framer-5nro3c { border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; flex: 1 0 0px; height: 100%; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-1t7pfdo-container, .framer-2eVyK .framer-1odcdxm-container, .framer-2eVyK .framer-1qlxnfd-container, .framer-2eVyK .framer-5brhu2-container, .framer-2eVyK .framer-az1r6d-container, .framer-2eVyK .framer-opydfu-container, .framer-2eVyK .framer-11hjixk-container, .framer-2eVyK .framer-xs5ile-container, .framer-2eVyK .framer-11h2qs8-container, .framer-2eVyK .framer-p2zi6y-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1ra2xy9-container { flex: none; height: 165px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-oaz764 { align-content: center; align-items: center; background-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #1a1a1a); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 120px 0px 120px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-hu0qi8, .framer-2eVyK .framer-lx5kth { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: center; max-width: 1200px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 90%; }`,
        `.framer-2eVyK .framer-yunshi, .framer-2eVyK .framer-o0gr0u, .framer-2eVyK .framer-1hegdo9, .framer-2eVyK .framer-1mir2f6, .framer-2eVyK .framer-ujmt13 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 650px; opacity: 0.8; position: relative; white-space: pre-wrap; width: 60%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-28b0cn { aspect-ratio: 0.84375 / 1; display: grid; flex: none; gap: 16px 16px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(10, minmax(0, 1fr)); height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-17ej8su { align-content: center; align-items: center; align-self: center; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; grid-row: span 6; height: 100%; justify-content: flex-start; justify-self: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-10345v4 { background: linear-gradient(180deg, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #1a1a1a) -30%, var(--token-4bab0ed5-fca6-40d6-b63b-70fca4c4fede, rgba(26, 26, 26, 0)) 100%); flex: none; height: 100%; left: calc(50.00000000000002% - 100% / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 100%; z-index: 0; }`,
        `.framer-2eVyK .framer-zut9jk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 36px 36px 20px 36px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1ohlkjf, .framer-2eVyK .framer-1ssz2vz, .framer-2eVyK .framer-1td9qp7, .framer-2eVyK .framer-2ryyaj, .framer-2eVyK .framer-hx0lh5, .framer-2eVyK .framer-ckebqq { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 460px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 1; }`,
        `.framer-2eVyK .framer-1mi8teo { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1g1gafq { -webkit-backdrop-filter: blur(5px); align-content: center; align-items: center; aspect-ratio: 0.6220614828209765 / 1; backdrop-filter: blur(5px); background-color: var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(248, 248, 246, 0.3)); border-top-left-radius: 36px; border-top-right-radius: 36px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 96%; justify-content: center; max-height: 555px; overflow: visible; padding: 12px 12px 0px 12px; position: relative; width: auto; z-index: 1; }`,
        `.framer-2eVyK .framer-9v5ept { border-top-left-radius: 32px; border-top-right-radius: 32px; flex: 1 0 0px; height: 100%; overflow: visible; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-1cbktk3, .framer-2eVyK .framer-in77hx { align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-67705400-96cd-485b-8d4a-cc57cbce56f0, #222222); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; grid-row: span 3; height: 100%; justify-content: flex-start; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-fcygsm { -webkit-mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%) add; bottom: -9px; flex: none; left: -7px; mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%) add; opacity: 0.13; overflow: visible; position: absolute; right: -8px; top: -8px; z-index: 0; }`,
        `.framer-2eVyK .framer-11i550, .framer-2eVyK .framer-8ijjy9 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 36px 36px 20px 36px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-lzdov { flex: 1 0 0px; gap: 36px; height: 1px; overflow: visible; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-jmei83 { aspect-ratio: 1.6538461538461537 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; left: 26%; overflow: visible; position: absolute; top: 43%; transform: translate(-50%, -50%); width: 28%; z-index: 1; }`,
        `.framer-2eVyK .framer-1aheyyr { aspect-ratio: 1.1479591836734695 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; left: 67%; overflow: visible; position: absolute; top: 0px; transform: translateX(-50%); width: 39%; z-index: 1; }`,
        `.framer-2eVyK .framer-sq8ppg { background: linear-gradient(180deg, var(--token-4bab0ed5-fca6-40d6-b63b-70fca4c4fede, rgba(26, 26, 26, 0)) 0%, var(--token-67705400-96cd-485b-8d4a-cc57cbce56f0, rgb(36, 36, 36)) 100%); bottom: 0px; flex: none; height: 72px; left: calc(50.00000000000002% - 100% / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; width: 100%; z-index: 2; }`,
        `.framer-2eVyK .framer-1jqq2e1 { -webkit-mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%) add; bottom: -9px; flex: none; left: -7px; mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%) add; opacity: 0.13; overflow: visible; position: absolute; right: -7px; top: -9px; z-index: 0; }`,
        `.framer-2eVyK .framer-751jod { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: 1px; justify-content: center; overflow: visible; padding: 0px 0px 20px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-ta0ov { aspect-ratio: 4.651785714285714 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; overflow: visible; position: relative; width: 48%; z-index: 1; }`,
        `.framer-2eVyK .framer-l73dzc { aspect-ratio: 2.8609865470852016 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; overflow: visible; position: relative; width: 57%; z-index: 1; }`,
        `.framer-2eVyK .framer-2nv5mc { background: linear-gradient(180deg, var(--token-4bab0ed5-fca6-40d6-b63b-70fca4c4fede, rgba(26, 26, 26, 0)) 0%, var(--token-67705400-96cd-485b-8d4a-cc57cbce56f0, rgb(36, 36, 36)) 100%); bottom: 0px; flex: none; height: 86px; left: calc(50.00000000000002% - 100% / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; width: 100%; z-index: 2; }`,
        `.framer-2eVyK .framer-6fe2vq { align-content: center; align-items: center; align-self: start; background-color: var(--token-67705400-96cd-485b-8d4a-cc57cbce56f0, #222222); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; grid-column: span 2; grid-row: span 4; height: 100%; justify-content: center; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 16px 16px 16px 36px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-6pfsli { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; max-width: 460px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; z-index: 1; }`,
        `.framer-2eVyK .framer-1oyydj9, .framer-2eVyK .framer-1xy23q6 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 1; }`,
        `.framer-2eVyK .framer-y1wm5p { align-content: center; align-items: center; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: 100%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 62%; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
        `.framer-2eVyK .framer-1x2hnxh { aspect-ratio: 5.798165137614679 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; overflow: visible; position: relative; width: 50%; }`,
        `.framer-2eVyK .framer-tr1eos { -webkit-backdrop-filter: blur(3px); align-content: center; align-items: center; aspect-ratio: 1.6400709219858156 / 1; backdrop-filter: blur(3px); background-color: var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(248, 248, 246, 0.3)); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: center; overflow: visible; padding: 10px; position: relative; width: 71%; }`,
        `.framer-2eVyK .framer-11zrfl1 { border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; flex: 1 0 0px; height: 100%; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-wgoqba { -webkit-mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 28.086289414414416%, rgba(0, 0, 0, 0) 100%) add; flex: none; height: 500px; left: calc(50.00000000000002% - 1080px / 2); mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 28.086289414414416%, rgba(0, 0, 0, 0) 100%) add; opacity: 0.13; overflow: visible; position: absolute; top: calc(50.00000000000002% - 500px / 2); width: 1080px; z-index: 0; }`,
        `.framer-2eVyK .framer-1q2eylt { align-content: center; align-items: center; background-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #1a1a1a); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 100px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 120px 0px 120px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-ohj2uq { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-fuxpt9 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 4px 0px 0px 0px; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-iztq14 { align-content: flex-start; align-items: flex-start; display: flex; flex: 4 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-phkvlp { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 850px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-16il6d4 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 650px; position: relative; white-space: pre-wrap; width: 60%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-n957mp { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-xr16tw-container { flex: 1 0 0px; height: auto; position: sticky; top: 140px; width: 1px; z-index: 1; }`,
        `.framer-2eVyK .framer-1h6fu0i { align-content: center; align-items: center; display: flex; flex: 4 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-15bkncq, .framer-2eVyK .framer-1xohlj5, .framer-2eVyK .framer-1wv0pwx { align-content: center; align-items: center; background-color: var(--token-67705400-96cd-485b-8d4a-cc57cbce56f0); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 8px 8px 8px 36px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-s39nar-container, .framer-2eVyK .framer-1jr2lnx-container, .framer-2eVyK .framer-1d3i1ev-container, .framer-2eVyK .framer-13i6fuy-container, .framer-2eVyK .framer-5o9elh-container { align-self: stretch; flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-1w2h4s7 { align-content: center; align-items: center; aspect-ratio: 0.8851674641148325 / 1; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-13dnez7 { -webkit-backdrop-filter: blur(3px); align-content: center; align-items: center; aspect-ratio: 1.128598848368522 / 1; backdrop-filter: blur(3px); background-color: var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(248, 248, 246, 0.3)); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: center; overflow: visible; padding: 10px; position: relative; width: 77%; }`,
        `.framer-2eVyK .framer-dxc6qw, .framer-2eVyK .framer-4ce8nq { border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; flex: 1 0 0px; height: 100%; overflow: visible; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-1i7t2j7 { aspect-ratio: 7.310344827586207 / 1; border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; flex: none; height: auto; overflow: visible; position: relative; width: 63%; }`,
        `.framer-2eVyK .framer-1qop33x { align-content: center; align-items: center; aspect-ratio: 0.8851674641148325 / 1; background-color: var(--token-5341978f-47a7-401c-9a0f-605b3f6d5e46, rgba(251, 252, 248, 0.05)); border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: auto; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 40px 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-288lhj { aspect-ratio: 1.9580419580419581 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; left: 50%; overflow: visible; position: absolute; top: 31%; transform: translate(-50%, -50%); width: 75%; z-index: 1; }`,
        `.framer-2eVyK .framer-vd7evp { aspect-ratio: 4.627118644067797 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; left: 69%; overflow: visible; position: absolute; top: 60%; transform: translate(-50%, -50%); width: 70%; z-index: 1; }`,
        `.framer-2eVyK .framer-1g4ozts { aspect-ratio: 4.627118644067797 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; left: 50%; overflow: visible; position: absolute; top: 80%; transform: translate(-50%, -50%); width: 75%; z-index: 1; }`,
        `.framer-2eVyK .framer-1p6fvcl { align-content: center; align-items: center; aspect-ratio: 0.8851674641148325 / 1; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 20px 0px 0px 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-2eVyK .framer-44f6uw { -webkit-backdrop-filter: blur(3px); align-content: center; align-items: center; aspect-ratio: 1.164835164835165 / 1; backdrop-filter: blur(3px); background-color: var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(248, 248, 246, 0.3)); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: center; overflow: visible; padding: 10px; position: relative; width: 77%; }`,
        `.framer-2eVyK .framer-1pzv2he { aspect-ratio: 3.6307053941908713 / 1; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: none; height: auto; overflow: visible; position: relative; width: 73%; }`,
        `.framer-2eVyK .framer-ma9ud3 { align-content: center; align-items: center; background-color: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, #fbfcf8); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 120px 0px 120px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1oxt8gy { -webkit-mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%) add; flex: none; height: 100%; left: 0px; mask: radial-gradient(60% 60% at 50% 50%, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%) add; overflow: visible; position: absolute; top: 0px; width: 100%; z-index: 0; }`,
        `.framer-2eVyK .framer-150ins3 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; max-width: 1200px; overflow: visible; padding: 0px 0px 60px 0px; position: relative; width: 90%; }`,
        `.framer-2eVyK .framer-1hc03a4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-2eVyK .framer-pgyyu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-2eVyK .framer-1p9c0tr, .framer-2eVyK .framer-1cu5922, .framer-2eVyK .framer-1qjaft5, .framer-2eVyK .framer-1m9iea1, .framer-2eVyK .framer-1migilo, .framer-2eVyK .framer-1ljj26p, .framer-2eVyK .framer-1h0ym2a, .framer-2eVyK .framer-6n1p58, .framer-2eVyK .framer-1mo5jl1 { align-content: center; align-items: center; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-2eVyK .framer-1q22gzp, .framer-2eVyK .framer-n7jnsz, .framer-2eVyK .framer-14mkksn, .framer-2eVyK .framer-xyqfla, .framer-2eVyK .framer-1j3iuvx, .framer-2eVyK .framer-gkzvwq, .framer-2eVyK .framer-r651b8, .framer-2eVyK .framer-xc8k8e, .framer-2eVyK .framer-1ekxhj8 { -webkit-backdrop-filter: blur(7px); align-content: center; align-items: center; backdrop-filter: blur(7px); background-color: var(--token-add4f7fc-c673-43bd-a005-c38b4e0437f5, rgba(251, 252, 248, 0.5)); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; box-shadow: 0px 0.98px 3px 0px rgba(0, 0, 0, 0.1), 0px 5.89px 6px 0px rgba(0, 0, 0, 0.09), 0px 12.75px 8px 0px rgba(0, 0, 0, 0.05), 0px 21.59px 9px 0px rgba(0, 0, 0, 0.01), 0px 34.35px 10px 0px rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 6px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); z-index: 2; }`,
        `.framer-2eVyK .framer-1i8484b, .framer-2eVyK .framer-ln7oab, .framer-2eVyK .framer-blgnvh, .framer-2eVyK .framer-1p0gta5, .framer-2eVyK .framer-1f8lplk, .framer-2eVyK .framer-qycc7v, .framer-2eVyK .framer-1izldim, .framer-2eVyK .framer-1jjvrtd, .framer-2eVyK .framer-r0jqcf { --border-bottom-width: 1.1px; --border-color: var(--token-c4764dd8-3845-4ee7-824c-3e01149901e6, rgba(26, 26, 26, 0.05)); --border-left-width: 1.1px; --border-right-width: 1.1px; --border-style: solid; --border-top-width: 1.1px; -webkit-backdrop-filter: blur(7px); align-content: center; align-items: center; aspect-ratio: 1 / 1; backdrop-filter: blur(7px); background-color: var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, #ffffff); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: auto; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 81px; z-index: 1; }`,
        `.framer-2eVyK .framer-1eptyar { aspect-ratio: 1 / 1; flex: none; height: auto; overflow: visible; position: relative; width: 68px; z-index: 1; }`,
        `.framer-2eVyK .framer-yo9f3y, .framer-2eVyK .framer-9u16l1 { aspect-ratio: 1 / 1; flex: none; height: auto; overflow: visible; position: relative; width: 46px; z-index: 1; }`,
        `.framer-2eVyK .framer-n4fe61, .framer-2eVyK .framer-i896q9 { aspect-ratio: 1 / 1; flex: none; height: auto; overflow: visible; position: relative; width: 39px; z-index: 1; }`,
        `.framer-2eVyK .framer-3txscq, .framer-2eVyK .framer-185784n, .framer-2eVyK .framer-1xfe3te, .framer-2eVyK .framer-fdljce { aspect-ratio: 1 / 1; flex: none; height: auto; overflow: visible; position: relative; width: 45px; z-index: 1; }`,
        `.framer-2eVyK .framer-qk8y7n { -webkit-backdrop-filter: blur(7px); align-content: center; align-items: center; backdrop-filter: blur(7px); background-color: var(--token-add4f7fc-c673-43bd-a005-c38b4e0437f5, rgba(248, 248, 246, 0.5)); border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; box-shadow: 0px 2.32px 3px 0px rgba(0, 0, 0, 0.1), 0px 13.94px 6px 0px rgba(0, 0, 0, 0.09), 0px 30.18px 8px 0px rgba(0, 0, 0, 0.05), 0px 51.1px 9px 0px rgba(0, 0, 0, 0.01); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 12px; position: relative; width: min-content; z-index: 1; }`,
        `.framer-2eVyK .framer-qjaa9g { --border-bottom-width: 1px; --border-color: var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; -webkit-backdrop-filter: blur(9px); align-content: center; align-items: center; aspect-ratio: 1 / 1; backdrop-filter: blur(9px); background-color: var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, #ffffff); border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 190px; z-index: 1; }`,
        `.framer-2eVyK .framer-1a6pqpx { aspect-ratio: 1 / 1; flex: none; height: auto; overflow: visible; position: relative; width: 48%; z-index: 1; }`,
        `.framer-2eVyK .framer-1asye11 { align-content: center; align-items: center; background-color: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, #fbfcf8); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 60px 0px 60px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-sknzw { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; max-width: 1200px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 90%; }`,
        `.framer-2eVyK .framer-q4ufwa { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-12nmtfe { align-content: flex-start; align-items: flex-start; display: flex; flex: 3 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-mhn129 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 600px; position: relative; white-space: pre-wrap; width: 90%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-124lka2 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: 2 0 0px; height: auto; max-width: 500px; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-1op4a3q, .framer-2eVyK .framer-sttaa4, .framer-2eVyK .framer-9lx4ra, .framer-2eVyK .framer-1ozqfwl { align-content: center; align-items: center; background-color: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, #fbfcf8); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 60px 0px 60px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-vy750w { -webkit-mask: linear-gradient(90deg, rgba(0, 0, 0, 0) 2.7871621621621623%, rgb(0, 0, 0) 26%, rgba(0,0,0,1) 51.30736204954955%, rgb(0, 0, 0) 74%, rgba(0, 0, 0, 0) 94.93067286036036%) add; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; mask: linear-gradient(90deg, rgba(0, 0, 0, 0) 2.7871621621621623%, rgb(0, 0, 0) 26%, rgba(0,0,0,1) 51.30736204954955%, rgb(0, 0, 0) 74%, rgba(0, 0, 0, 0) 94.93067286036036%) add; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-w5pyk0-container, .framer-2eVyK .framer-171k5td-container { flex: none; height: 275px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1i2s57r-container, .framer-2eVyK .framer-16i6ut-container, .framer-2eVyK .framer-e35mfc-container, .framer-2eVyK .framer-1frjm4h-container, .framer-2eVyK .framer-s93kw8-container, .framer-2eVyK .framer-kxv7qe-container, .framer-2eVyK .framer-x5k326-container, .framer-2eVyK .framer-jlq06y-container, .framer-2eVyK .framer-1bayoj-container { height: auto; position: relative; width: auto; }`,
        `.framer-2eVyK .framer-1doe8wo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 90%; }`,
        `.framer-2eVyK .framer-1ygwi5m { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-a7ozlr { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; padding: 0px; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-whgdbr-container { flex: none; height: 485px; position: sticky; top: 140px; width: 100%; z-index: 1; }`,
        `.framer-2eVyK .framer-71va1r { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; max-width: 1200px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 90%; z-index: 1; }`,
        `.framer-2eVyK .framer-5n2al4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1ls5tn9-container { flex: none; height: auto; position: relative; width: 1060px; }`,
        `.framer-2eVyK .framer-18kqkie { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 670px; opacity: 0.8; position: relative; white-space: pre-wrap; width: 62%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-zggooi { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; max-width: 1280px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1xm71tc { align-content: flex-start; align-items: flex-start; aspect-ratio: 3.2432432432432434 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-13t83ur-container, .framer-2eVyK .framer-xoma93-container, .framer-2eVyK .framer-t7pf4b-container, .framer-2eVyK .framer-ox1b1t-container { flex: 1 0 0px; height: 100%; position: relative; width: 1px; }`,
        `.framer-2eVyK .framer-1w1pylb { -webkit-mask: linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 6.3256615990990985%, rgba(0,0,0,1) 53.0053490990991%, rgba(0, 0, 0, 0.8) 91.26548423423422%, rgba(0, 0, 0, 0) 100%) add; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; mask: linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0, 0, 0, 0.8) 6.3256615990990985%, rgba(0,0,0,1) 53.0053490990991%, rgba(0, 0, 0, 0.8) 91.26548423423422%, rgba(0, 0, 0, 0) 100%) add; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-jqz2n1, .framer-2eVyK .framer-1uw65dm, .framer-2eVyK .framer-9mjqm9, .framer-2eVyK .framer-t4vnt9, .framer-2eVyK .framer-11ip093 { background-color: var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1)); flex: none; height: 34px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 2px; }`,
        `.framer-2eVyK .framer-rc2t31 { align-content: center; align-items: center; background-color: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, #fbfcf8); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 60px 0px 60px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-r21v93 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 90%; }`,
        `.framer-2eVyK .framer-k3o6gf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-2eVyK .framer-5pczoa { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 850px; position: relative; white-space: pre-wrap; width: 80%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-2eVyK .framer-33x9rm { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; max-width: 800px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 70%; }`,
        `.framer-2eVyK .framer-63k8if { align-content: center; align-items: center; background-color: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, #fbfcf8); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 60px 0px 60px 0px; position: relative; width: 100%; }`,
        `.framer-2eVyK .framer-1iwq6tz { align-content: center; align-items: center; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; max-width: 1200px; overflow: var(--overflow-clip-fallback, clip); padding: 120px 0px 120px 0px; position: relative; width: 90%; will-change: var(--framer-will-change-override, transform); z-index: 2; }`,
        `.framer-2eVyK .framer-13djaat { background: linear-gradient(180deg, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #1a1a1a) -30%, rgba(24, 24, 24, 0) 61%); flex: none; height: 160%; left: -1px; opacity: 0.5; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 100%; z-index: 0; }`,
        ...Je,
        ...St,
        ...mt,
        ...Et,
        ...ct,
        `.framer-2eVyK[data-border="true"]::after, .framer-2eVyK [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `.framer-2eVyK[data-hide-scrollbars="true"]::-webkit-scrollbar, .framer-2eVyK [data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`,
        `.framer-2eVyK[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb, .framer-2eVyK [data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`,
        `.framer-2eVyK[data-hide-scrollbars="true"], .framer-2eVyK [data-hide-scrollbars="true"] { scrollbar-width: none; }`,
        `@media (min-width: 744px) and (max-width: 1199.98px) { .framer-2eVyK.framer-72rtr7 { width: 744px; } .framer-2eVyK .framer-14ez6co { padding: 120px 0px 80px 0px; } .framer-2eVyK .framer-14vtwwh, .framer-2eVyK .framer-150ins3, .framer-2eVyK .framer-sknzw, .framer-2eVyK .framer-q4ufwa, .framer-2eVyK .framer-1doe8wo, .framer-2eVyK .framer-71va1r, .framer-2eVyK .framer-2y6961, .framer-2eVyK .framer-r21v93 { gap: 40px; } .framer-2eVyK .framer-syvxx9, .framer-2eVyK .framer-18eappw, .framer-2eVyK .framer-iztq14, .framer-2eVyK .framer-1hc03a4, .framer-2eVyK .framer-12nmtfe, .framer-2eVyK .framer-1yr1hav, .framer-2eVyK .framer-vxyly5, .framer-2eVyK .framer-ig4dh4, .framer-2eVyK .framer-k3o6gf { gap: 16px; } .framer-2eVyK .framer-17ti3na, .framer-2eVyK .framer-33x9rm { width: 100%; } .framer-2eVyK .framer-1ogwfqd, .framer-2eVyK .framer-yunshi, .framer-2eVyK .framer-tr1eos, .framer-2eVyK .framer-1hegdo9, .framer-2eVyK .framer-1mir2f6 { width: 80%; } .framer-2eVyK .framer-lp2he7 { aspect-ratio: 0.7265625 / 1; } .framer-2eVyK .framer-17tri62 { bottom: 75px; left: 50%; } .framer-2eVyK .framer-ajpihx { bottom: 35px; left: 50%; width: 78%; } .framer-2eVyK .framer-tb13ul { left: 40px; padding: 12px; top: 40px; } .framer-2eVyK .framer-oaz764, .framer-2eVyK .framer-ma9ud3 { padding: 80px 0px 40px 0px; } .framer-2eVyK .framer-hu0qi8, .framer-2eVyK .framer-lx5kth { gap: 60px; } .framer-2eVyK .framer-1eswliq, .framer-2eVyK .framer-16il6d4, .framer-2eVyK .framer-1ysanm3, .framer-2eVyK .framer-qqb139, .framer-2eVyK .framer-1askn20, .framer-2eVyK .framer-180oijl, .framer-2eVyK .framer-dubkzw, .framer-2eVyK .framer-5pczoa, .framer-2eVyK .framer-w1xsuv { width: 90%; } .framer-2eVyK .framer-28b0cn { aspect-ratio: 0.6836734693877551 / 1; max-height: 1280px; } .framer-2eVyK .framer-10345v4 { bottom: 0px; height: unset; } .framer-2eVyK .framer-zut9jk { align-content: flex-start; align-items: flex-start; padding: 24px 24px 16px 24px; } .framer-2eVyK .framer-1g1gafq { border-top-left-radius: 32px; border-top-right-radius: 32px; height: 100%; } .framer-2eVyK .framer-9v5ept { border-top-left-radius: 24px; border-top-right-radius: 24px; } .framer-2eVyK .framer-11i550, .framer-2eVyK .framer-8ijjy9 { padding: 24px 24px 16px 24px; } .framer-2eVyK .framer-jmei83 { left: 25%; top: 46%; } .framer-2eVyK .framer-1aheyyr { left: 70%; top: 44%; transform: translate(-50%, -50%); } .framer-2eVyK .framer-sq8ppg { height: 52px; left: calc(49.847094801223264% - 100% / 2); } .framer-2eVyK .framer-2nv5mc { height: 23%; left: calc(49.85888993414866% - 100.09407337723424% / 2); width: 100%; } .framer-2eVyK .framer-6fe2vq { gap: 16px; padding: 16px 16px 16px 24px; } .framer-2eVyK .framer-1q2eylt { padding: 40px 0px 80px 0px; } .framer-2eVyK .framer-phkvlp { max-width: 600px; width: 90%; } .framer-2eVyK .framer-15bkncq, .framer-2eVyK .framer-1xohlj5, .framer-2eVyK .framer-1wv0pwx { padding: 8px 8px 8px 24px; } .framer-2eVyK .framer-s39nar-container, .framer-2eVyK .framer-1jr2lnx-container, .framer-2eVyK .framer-1d3i1ev-container { align-self: unset; } .framer-2eVyK .framer-1w2h4s7, .framer-2eVyK .framer-1qop33x { aspect-ratio: 0.6625 / 1; flex: 1.2 0 0px; max-height: 422.5px; } .framer-2eVyK .framer-13dnez7, .framer-2eVyK .framer-44f6uw { padding: 6px; width: 75%; } .framer-2eVyK .framer-1i7t2j7, .framer-2eVyK .framer-1pzv2he { width: 68%; } .framer-2eVyK .framer-288lhj { top: 28%; width: 79%; } .framer-2eVyK .framer-vd7evp { left: 73%; top: 60%; width: 80%; } .framer-2eVyK .framer-1g4ozts { top: 82%; width: 80%; } .framer-2eVyK .framer-1p6fvcl { aspect-ratio: 0.6625766871165644 / 1; flex: 1.2 0 0px; max-height: 422.5px; } .framer-2eVyK .framer-o0gr0u { width: 85%; } .framer-2eVyK .framer-1asye11, .framer-2eVyK .framer-1op4a3q, .framer-2eVyK .framer-sttaa4, .framer-2eVyK .framer-9lx4ra, .framer-2eVyK .framer-1ozqfwl, .framer-2eVyK .framer-rc2t31, .framer-2eVyK .framer-63k8if { padding: 40px 0px 40px 0px; } .framer-2eVyK .framer-az7oa2 { gap: 40px; overflow: visible; } .framer-2eVyK .framer-a7ozlr { align-content: center; align-items: center; } .framer-2eVyK .framer-whgdbr-container { aspect-ratio: 1.675 / 1; height: auto; max-height: 450px; max-width: 800px; } .framer-2eVyK .framer-got95d { align-content: flex-start; align-items: flex-start; gap: 16px; } .framer-2eVyK .framer-1kfi2l1 { align-content: flex-start; align-items: flex-start; gap: 16px; order: 0; } .framer-2eVyK .framer-ujmt13 { order: 1; width: 80%; } .framer-2eVyK .framer-5n2al4 { align-content: flex-start; align-items: flex-start; justify-content: flex-start; overflow: auto; } .framer-2eVyK .framer-1xm71tc { align-content: unset; align-items: unset; aspect-ratio: unset; display: grid; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); height: 650px; max-width: 800px; } .framer-2eVyK .framer-13t83ur-container, .framer-2eVyK .framer-xoma93-container, .framer-2eVyK .framer-t7pf4b-container, .framer-2eVyK .framer-ox1b1t-container { align-self: start; flex: none; justify-self: start; width: 100%; } .framer-2eVyK .framer-1w1pylb { max-width: 800px; }}`,
        `@media (max-width: 743.98px) { .framer-2eVyK.framer-72rtr7 { width: 375px; } .framer-2eVyK .framer-14ez6co { padding: 100px 0px 80px 0px; } .framer-2eVyK .framer-14vtwwh, .framer-2eVyK .framer-sknzw, .framer-2eVyK .framer-az7oa2, .framer-2eVyK .framer-1doe8wo, .framer-2eVyK .framer-71va1r, .framer-2eVyK .framer-2y6961, .framer-2eVyK .framer-r21v93 { gap: 40px; } .framer-2eVyK .framer-syvxx9, .framer-2eVyK .framer-18eappw, .framer-2eVyK .framer-1hc03a4, .framer-2eVyK .framer-1yr1hav, .framer-2eVyK .framer-vxyly5, .framer-2eVyK .framer-ig4dh4, .framer-2eVyK .framer-k3o6gf, .framer-2eVyK .framer-1iwq6tz { gap: 16px; } .framer-2eVyK .framer-17ti3na, .framer-2eVyK .framer-1eswliq, .framer-2eVyK .framer-1ysanm3, .framer-2eVyK .framer-mhn129, .framer-2eVyK .framer-qqb139, .framer-2eVyK .framer-1askn20, .framer-2eVyK .framer-dubkzw, .framer-2eVyK .framer-5pczoa { max-width: 650px; width: 100%; } .framer-2eVyK .framer-1ogwfqd, .framer-2eVyK .framer-yunshi, .framer-2eVyK .framer-16il6d4, .framer-2eVyK .framer-o0gr0u, .framer-2eVyK .framer-1hegdo9 { max-width: 550px; width: 80%; } .framer-2eVyK .framer-rosd92 { flex-direction: column; } .framer-2eVyK .framer-lp2he7 { aspect-ratio: 0.84375 / 1; flex: none; max-height: 590px; width: 100%; } .framer-2eVyK .framer-17tri62 { bottom: unset; left: 50%; max-width: 285px; top: 66%; transform: translate(-50%, -50%); } .framer-2eVyK .framer-ajpihx { bottom: unset; left: 50%; max-width: 362px; top: 75%; transform: translate(-50%, -50%); } .framer-2eVyK .framer-r8zwga { align-self: unset; aspect-ratio: 0.84375 / 1; flex: none; max-height: 590px; width: 100%; } .framer-2eVyK .framer-tb13ul { aspect-ratio: 1.305263157894737 / 1; left: 44px; max-width: 660px; padding: 12px; top: 44px; width: 147%; } .framer-2eVyK .framer-1ra2xy9-container { height: 320px; } .framer-2eVyK .framer-oaz764 { padding: 80px 0px 40px 0px; } .framer-2eVyK .framer-hu0qi8, .framer-2eVyK .framer-lx5kth { gap: 60px; } .framer-2eVyK .framer-28b0cn { aspect-ratio: 0.2109375 / 1; grid-template-columns: repeat(1, minmax(50px, 1fr)); max-height: 2000px; } .framer-2eVyK .framer-17ej8su { align-content: flex-start; align-items: flex-start; grid-row: span 10; } .framer-2eVyK .framer-10345v4 { left: unset; right: 0px; } .framer-2eVyK .framer-zut9jk { align-content: flex-start; align-items: flex-start; padding: 20px 20px 12px 20px; } .framer-2eVyK .framer-1g1gafq { aspect-ratio: 0.7031700288184438 / 1; border-top-left-radius: 28px; border-top-right-radius: 28px; height: 100%; max-height: 500px; } .framer-2eVyK .framer-9v5ept { border-top-left-radius: 24px; border-top-right-radius: 24px; } .framer-2eVyK .framer-1cbktk3, .framer-2eVyK .framer-in77hx { grid-row: span 6; } .framer-2eVyK .framer-11i550, .framer-2eVyK .framer-8ijjy9 { padding: 20px 20px 12px 20px; } .framer-2eVyK .framer-jmei83 { border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; left: 22%; top: 48%; width: 27%; } .framer-2eVyK .framer-1aheyyr { aspect-ratio: 1.1496062992125984 / 1; left: 71%; top: 47%; transform: translate(-50%, -50%); width: 38%; } .framer-2eVyK .framer-sq8ppg { height: 32px; left: calc(50.07407407407409% - 100.14814814814814% / 2); width: 100%; } .framer-2eVyK .framer-ta0ov { border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; width: 47%; } .framer-2eVyK .framer-l73dzc { width: 58%; } .framer-2eVyK .framer-2nv5mc { height: 44px; left: calc(50.07407407407409% - 100.14814814814814% / 2); width: 100%; } .framer-2eVyK .framer-6fe2vq { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 0px; grid-column: span 1; grid-row: span 9; padding: 8px; } .framer-2eVyK .framer-6pfsli { flex: none; padding: 12px 12px 20px 12px; width: 100%; } .framer-2eVyK .framer-y1wm5p { border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; flex: 1 0 0px; height: 1px; width: 100%; } .framer-2eVyK .framer-1x2hnxh { border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; width: 58%; } .framer-2eVyK .framer-tr1eos { border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; width: 84%; } .framer-2eVyK .framer-11zrfl1 { border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; border-top-left-radius: 6px; border-top-right-radius: 6px; } .framer-2eVyK .framer-1q2eylt { padding: 40px 0px 80px 0px; } .framer-2eVyK .framer-ohj2uq { flex-direction: column; gap: 16px; } .framer-2eVyK .framer-fuxpt9 { align-content: center; align-items: center; flex: none; padding: 0px; width: 100%; } .framer-2eVyK .framer-iztq14, .framer-2eVyK .framer-12nmtfe { align-content: center; align-items: center; flex: none; gap: 16px; width: 100%; } .framer-2eVyK .framer-phkvlp { max-width: 650px; } .framer-2eVyK .framer-1h6fu0i { flex: 1 0 0px; gap: 20px; } .framer-2eVyK .framer-15bkncq, .framer-2eVyK .framer-1xohlj5, .framer-2eVyK .framer-1wv0pwx { flex-direction: column; gap: 20px; padding: 8px; } .framer-2eVyK .framer-s39nar-container, .framer-2eVyK .framer-1jr2lnx-container, .framer-2eVyK .framer-1d3i1ev-container { align-self: unset; flex: none; width: 100%; } .framer-2eVyK .framer-1w2h4s7, .framer-2eVyK .framer-1qop33x, .framer-2eVyK .framer-1p6fvcl { flex: none; width: 100%; } .framer-2eVyK .framer-ma9ud3 { padding: 80px 0px 60px 0px; } .framer-2eVyK .framer-150ins3 { gap: 40px; padding: 0px; } .framer-2eVyK .framer-qk8y7n { border-bottom-left-radius: 18px; border-bottom-right-radius: 18px; border-top-left-radius: 18px; border-top-right-radius: 18px; padding: 8px; } .framer-2eVyK .framer-qjaa9g { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; width: 120px; } .framer-2eVyK .framer-1asye11, .framer-2eVyK .framer-9lx4ra, .framer-2eVyK .framer-1ozqfwl, .framer-2eVyK .framer-rc2t31, .framer-2eVyK .framer-63k8if { padding: 40px 0px 40px 0px; } .framer-2eVyK .framer-q4ufwa { align-content: center; align-items: center; flex-direction: column; gap: 16px; } .framer-2eVyK .framer-124lka2 { flex: none; max-width: 550px; width: 80%; } .framer-2eVyK .framer-1op4a3q, .framer-2eVyK .framer-sttaa4 { gap: 40px; padding: 40px 0px 40px 0px; } .framer-2eVyK .framer-1mir2f6, .framer-2eVyK .framer-ujmt13 { max-width: 550px; width: 90%; } .framer-2eVyK .framer-whgdbr-container { height: auto; position: relative; top: unset; } .framer-2eVyK .framer-got95d { align-content: flex-start; align-items: flex-start; gap: 16px; } .framer-2eVyK .framer-1kfi2l1 { align-content: flex-start; align-items: flex-start; gap: 16px; justify-content: flex-start; } .framer-2eVyK .framer-180oijl, .framer-2eVyK .framer-w1xsuv { max-width: 650px; width: 90%; } .framer-2eVyK .framer-5n2al4 { justify-content: flex-start; overflow: auto; } .framer-2eVyK .framer-1ls5tn9-container { width: 920px; } .framer-2eVyK .framer-18kqkie { max-width: 550px; width: 92%; } .framer-2eVyK .framer-1xm71tc { aspect-ratio: unset; flex-direction: column; height: min-content; } .framer-2eVyK .framer-13t83ur-container, .framer-2eVyK .framer-xoma93-container, .framer-2eVyK .framer-t7pf4b-container, .framer-2eVyK .framer-ox1b1t-container { flex: none; height: 320px; width: 100%; } .framer-2eVyK .framer-33x9rm { width: 100%; }}`,
      ],
      `framer-2eVyK`
    )),
    (Os.displayName = `Home`),
    (Os.defaultProps = { height: 14574.5, width: 1200 }),
    K(
      Os,
      [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
              weight: `400`,
            },
          ],
        },
        ...Eo,
        ...ko,
        ...jo,
        ...Mo,
        ...No,
        ...Lo,
        ...zo,
        ...Bo,
        ...Vo,
        ...Ho,
        ...Wo,
        ...Go,
        ...Ko,
        ...qo,
        ...Yo,
        ...P(Qe),
        ...P(Ct),
        ...P(ht),
        ...P(Dt),
        ...P(st),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    (Os.loader = {
      load: (e, t) => {
        let n = t.locale,
          r = fe.get(Cs(), n);
        return Promise.allSettled([
          r.preload(),
          N(Ge, {}, t),
          N(bt, {}, t),
          N(_t, {}, t),
          N(ft, {}, t),
          N(Ua, {}, t),
          N(mo, {}, t),
          N(oi, {}, t),
          N(wo, {}, t),
          N(_a, {}, t),
          N(Kn, {}, t),
          N(Q, {}, t),
          N(to, {}, t),
          (async () => {
            let e = (await r.readMaybeAsync()) ?? [];
            return Promise.allSettled(e.flatMap((e) => N(sr, {}, t)));
          })(),
        ]);
      },
    }),
    (ks = {
      exports: {
        default: {
          type: `reactComponent`,
          name: `FrameraugiA20Il`,
          slots: [],
          annotations: {
            framerDisplayContentsDiv: `false`,
            framerContractVersion: `1`,
            framerAutoSizeImages: `true`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"ywgPVL6oQ":{"layout":["fixed","auto"]},"fscUm8Rg1":{"layout":["fixed","auto"]}}}`,
            framerColorSyntax: `true`,
            framerImmutableVariables: `true`,
            framerScrollSections: `{"w2JfRe5lA":{"pattern":":w2JfRe5lA","name":"nav-trigger"},"ggGjVz6C8":{"pattern":":ggGjVz6C8","name":"features"},"NvhOEX5h1":{"pattern":":NvhOEX5h1","name":"How it works"},"XG4SURnCu":{"pattern":":XG4SURnCu","name":"section-2"},"rWREsUhNA":{"pattern":":rWREsUhNA","name":"section-3"},"GNNptgRy9":{"pattern":":GNNptgRy9","name":"Integrations"},"AtG4OBXlC":{"pattern":":AtG4OBXlC","name":"who-we-serve"},"WVroLLywQ":{"pattern":":WVroLLywQ","name":"testimonials"},"HoJdTjuSE":{"pattern":":HoJdTjuSE","name":"Customer Stories"},"ipxKm8DJI":{"pattern":":ipxKm8DJI","name":"Pricing"},"dS8SKToWP":{"pattern":":dS8SKToWP","name":"Security"},"NwlB0OStt":{"pattern":":NwlB0OStt","name":"faqs"},"GJBPQfno_":{"pattern":":GJBPQfno_","name":"contact"}}`,
            framerIntrinsicHeight: `14574.5`,
            framerComponentViewportWidth: `true`,
            framerIntrinsicWidth: `1200`,
            framerResponsiveScreen: `true`,
            framerAcceptsLayoutTemplate: `true`,
            framerLayoutTemplateFlowEffect: `true`,
          },
        },
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { ks as __FramerMetadata__, Os as default, Qo as queryParamNames };
//# sourceMappingURL=GgOH7MvrLcmg6aghwwshnMILpGKUM2zvTbpDsSbsW40.BRC7PLEe.mjs.map
