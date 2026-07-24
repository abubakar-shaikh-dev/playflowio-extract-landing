import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  B as n,
  E as r,
  F as i,
  I as a,
  L as o,
  M as s,
  N as c,
  P as l,
  V as u,
  _ as d,
  a as f,
  b as p,
  c as m,
  g as h,
  i as g,
  l as _,
  m as v,
  n as ee,
  o as y,
  p as b,
  r as x,
  s as te,
  t as ne,
  u as S,
  v as C,
  w,
  z as T,
} from "./react.C9ZRtJmI.mjs";
import { C as E, a as D, r as re, t as O } from "./motion.CahoPNCh.mjs";
import {
  $ as ie,
  A as k,
  C as ae,
  Ct as oe,
  D as A,
  Dt as se,
  F as j,
  H as M,
  J as N,
  K as ce,
  Mt as le,
  N as P,
  P as ue,
  T as F,
  Tt as de,
  U as I,
  V as L,
  Y as R,
  Z as fe,
  a as pe,
  at as me,
  c as he,
  dt as ge,
  f as _e,
  ft as ve,
  g as ye,
  gt as z,
  h as be,
  i as B,
  it as xe,
  jt as Se,
  k as V,
  kt as Ce,
  l as we,
  lt as Te,
  m as Ee,
  nt as De,
  o as H,
  p as Oe,
  q as ke,
  s as Ae,
  st as je,
  tt as Me,
  u as Ne,
  ut as Pe,
  v as Fe,
  w as U,
  wt as Ie,
  x as Le,
  xt as Re,
  y as ze,
} from "./framer.BNS-BwaK.mjs";
import {
  a as Be,
  c as Ve,
  i as He,
  n as Ue,
  o as We,
  r as Ge,
  s as Ke,
  t as qe,
} from "./ujTJFhzuR.BhCzKjvX.mjs";
import { n as Je, t as Ye } from "./HUe8bh8x_.BZOYSu9W.mjs";
import { i as Xe, n as Ze, r as Qe, t as $e } from "./bXyfTwhS_.XJOBBNHj.mjs";
import {
  a as et,
  c as tt,
  i as nt,
  n as rt,
  o as it,
  r as at,
  s as ot,
  t as st,
} from "./rJOQ0M57v.DyavTRVU.mjs";
import { n as ct, t as lt } from "./DaOhErtKh.BApJfwgd.mjs";
import { c as ut, d as dt, l as ft, u as pt } from "./shared-lib.DyvHcO0e.mjs";
import {
  a as mt,
  c as ht,
  i as gt,
  n as _t,
  o as vt,
  r as yt,
  s as bt,
  t as xt,
} from "./sw2wCU1Cv.DGdTy34C.mjs";
function St(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  W,
  Nt = e(() => {
    (y(),
      N(),
      O(),
      r(),
      Xe(),
      Ve(),
      tt(),
      (Ct = { hNTETNxqu: { hover: !0 }, moZo34HpF: { hover: !0 }, W2298b8ux: { hover: !0 } }),
      (wt = [`moZo34HpF`, `hNTETNxqu`, `vjsYsjsZe`, `W2298b8ux`]),
      (Tt = `framer-IbwMA`),
      (Et = {
        hNTETNxqu: `framer-v-1ds2jga`,
        moZo34HpF: `framer-v-116cinl`,
        vjsYsjsZe: `framer-v-gdz0b4`,
        W2298b8ux: `framer-v-zcq8fp`,
      }),
      (Dt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ot = ({ value: e, children: t }) => {
        let n = s(D),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return m(D.Provider, { value: i, children: t });
      }),
      (kt = {
        "Footer Link": `hNTETNxqu`,
        "Legal ": `W2298b8ux`,
        "Nav Link": `moZo34HpF`,
        "Nav Menu Link ": `vjsYsjsZe`,
      }),
      (At = E.create(a)),
      (jt = ({
        height: e,
        id: t,
        link: n,
        newTab: r,
        smoothScroll: i,
        text: a,
        textColor: o,
        width: s,
        ...c
      }) => ({
        ...c,
        a5Btnncwg: i ?? c.a5Btnncwg ?? !0,
        JNq8Lz89A:
          o ?? c.JNq8Lz89A ?? `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24))`,
        jX05T5GOW: n ?? c.jX05T5GOW,
        s1fOEiD73: a ?? c.s1fOEiD73 ?? `Link`,
        TKjnkSuto: r ?? c.TKjnkSuto ?? !0,
        variant: kt[c.variant] ?? c.variant ?? `moZo34HpF`,
      })),
      (Mt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (W = de(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = p(),
            { activeLocale: s, setLocale: c } = z();
          je();
          let {
              style: l,
              className: u,
              layoutId: d,
              variant: f,
              s1fOEiD73: h,
              JNq8Lz89A: g,
              jX05T5GOW: _,
              TKjnkSuto: v,
              a5Btnncwg: ee,
              ...y
            } = jt(e),
            {
              baseVariant: b,
              classNames: x,
              clearLoadingGesture: te,
              gestureHandlers: ne,
              gestureVariant: S,
              isLoading: C,
              setGestureState: w,
              setVariant: T,
              variants: D,
            } = Ie({
              cycleOrder: wt,
              defaultVariant: `moZo34HpF`,
              enabledGestures: Ct,
              ref: i,
              variant: f,
              variantClassNames: Et,
            }),
            O = Mt(e, D),
            ie = P(Tt, et, Be, $e);
          return m(re, {
            id: d ?? o,
            children: m(At, {
              animate: D,
              initial: !1,
              children: m(Ot, {
                value: Dt,
                children: m(ye, {
                  href: _,
                  motionChild: !0,
                  nodeId: `moZo34HpF`,
                  openInNewTab: v,
                  scopeId: `AijfKzbOD`,
                  smoothScroll: ee,
                  children: m(E.a, {
                    ...y,
                    ...ne,
                    className: `${P(ie, `framer-116cinl`, u, x)} framer-ui4i99`,
                    "data-framer-name": `Nav Link`,
                    layoutDependency: O,
                    layoutId: `moZo34HpF`,
                    ref: i,
                    style: { opacity: 1, ...l },
                    variants: {
                      "hNTETNxqu-hover": { opacity: 1 },
                      "moZo34HpF-hover": { opacity: 0.5 },
                      "W2298b8ux-hover": { opacity: 1 },
                    },
                    ...St(
                      {
                        "hNTETNxqu-hover": { "data-framer-name": void 0 },
                        "moZo34HpF-hover": { "data-framer-name": void 0 },
                        "W2298b8ux-hover": { "data-framer-name": void 0 },
                        hNTETNxqu: { "data-framer-name": `Footer Link` },
                        vjsYsjsZe: { "data-framer-name": `Nav Menu Link ` },
                        W2298b8ux: { "data-framer-name": `Legal ` },
                      },
                      b,
                      S
                    ),
                    children: m(F, {
                      __fromCanvasComponent: !0,
                      children: m(a, {
                        children: m(E.p, {
                          className: `framer-styles-preset-lrgpxh`,
                          "data-styles-preset": `YYZDoACtF`,
                          dir: `auto`,
                          style: {
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-JNq8Lz89A-AijfKzbOD))`,
                          },
                          children: `Link`,
                        }),
                      }),
                      className: `framer-19s9l4d`,
                      fonts: [`Inter`],
                      layoutDependency: O,
                      layoutId: `lFTcsfHF7`,
                      style: {
                        "--extracted-r6o4lv": `var(--variable-reference-JNq8Lz89A-AijfKzbOD)`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                        "--variable-reference-JNq8Lz89A-AijfKzbOD": g,
                        opacity: 1,
                      },
                      text: h,
                      variants: {
                        "hNTETNxqu-hover": { opacity: 0.5 },
                        "W2298b8ux-hover": { opacity: 0.5 },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...St(
                        {
                          hNTETNxqu: {
                            children: m(a, {
                              children: m(E.p, {
                                className: `framer-styles-preset-168zpc5`,
                                "data-styles-preset": `lPhOoTWAs`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `left`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-JNq8Lz89A-AijfKzbOD))`,
                                },
                                children: `Link`,
                              }),
                            }),
                          },
                          vjsYsjsZe: {
                            children: m(a, {
                              children: m(E.p, {
                                className: `framer-styles-preset-dw8sdx`,
                                "data-styles-preset": `bXyfTwhS_`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-JNq8Lz89A-AijfKzbOD))`,
                                },
                                children: `Link`,
                              }),
                            }),
                          },
                          W2298b8ux: {
                            children: m(a, {
                              children: m(E.p, {
                                className: `framer-styles-preset-lrgpxh`,
                                "data-styles-preset": `YYZDoACtF`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `left`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-JNq8Lz89A-AijfKzbOD))`,
                                },
                                children: `Link`,
                              }),
                            }),
                          },
                        },
                        b,
                        S
                      ),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-IbwMA.framer-ui4i99, .framer-IbwMA .framer-ui4i99 { display: block; }`,
          `.framer-IbwMA.framer-116cinl { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-IbwMA .framer-19s9l4d { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-IbwMA.framer-v-gdz0b4.framer-116cinl { cursor: unset; overflow: visible; }`,
          `.framer-IbwMA.framer-v-116cinl.hover .framer-19s9l4d { z-index: 1; }`,
          ...it,
          ...We,
          ...Ze,
        ],
        `framer-IbwMA`
      )),
      (W.displayName = `Link (Nav and Footer)`),
      (W.defaultProps = { height: 21, width: 29 }),
      k(W, {
        variant: {
          options: [`moZo34HpF`, `hNTETNxqu`, `vjsYsjsZe`, `W2298b8ux`],
          optionTitles: [`Nav Link`, `Footer Link`, `Nav Menu Link `, `Legal `],
          title: `Variant`,
          type: H.Enum,
        },
        s1fOEiD73: { defaultValue: `Link`, displayTextArea: !1, title: `Text`, type: H.String },
        ons1fOEiD73Change: { changes: `s1fOEiD73`, type: H.ChangeHandler },
        JNq8Lz89A: {
          defaultValue: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24)) /* {"name":"Black 100%"} */`,
          title: `Text Color`,
          type: H.Color,
        },
        jX05T5GOW: { title: `Link`, type: H.Link },
        TKjnkSuto: { defaultValue: !0, title: `New Tab`, type: H.Boolean },
        onTKjnkSutoChange: { changes: `TKjnkSuto`, type: H.ChangeHandler },
        a5Btnncwg: { defaultValue: !0, title: `Smooth Scroll`, type: H.Boolean },
        ona5BtnncwgChange: { changes: `a5Btnncwg`, type: H.ChangeHandler },
      }),
      V(
        W,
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
          ...M(ot),
          ...M(Ke),
          ...M(Qe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Pt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  G,
  Wt = e(() => {
    (y(),
      N(),
      O(),
      r(),
      (Ft = [`RnWmWSsBP`, `lQL8ZP0_C`]),
      (It = `framer-gACzk`),
      (Lt = { lQL8ZP0_C: `framer-v-1yasiqs`, RnWmWSsBP: `framer-v-1hik60y` }),
      (Rt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (zt = ({ value: e, children: t }) => {
        let n = s(D),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return m(D.Provider, { value: i, children: t });
      }),
      (Bt = { Clicked: `lQL8ZP0_C`, Default: `RnWmWSsBP` }),
      (Vt = E.create(a)),
      (Ht = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Bt[r.variant] ?? r.variant ?? `RnWmWSsBP`,
      })),
      (Ut = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (G = de(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            a = p(),
            { activeLocale: o, setLocale: s } = z();
          je();
          let { style: c, className: l, layoutId: u, variant: d, ...f } = Ht(e),
            {
              baseVariant: h,
              classNames: g,
              clearLoadingGesture: v,
              gestureHandlers: ee,
              gestureVariant: y,
              isLoading: b,
              setGestureState: x,
              setVariant: te,
              variants: ne,
            } = Ie({
              cycleOrder: Ft,
              defaultVariant: `RnWmWSsBP`,
              ref: i,
              variant: d,
              variantClassNames: Lt,
            }),
            S = Ut(e, ne),
            C = P(It);
          return m(re, {
            id: u ?? a,
            children: m(Vt, {
              animate: ne,
              initial: !1,
              children: m(zt, {
                value: Rt,
                children: _(E.div, {
                  ...f,
                  ...ee,
                  className: P(C, `framer-1hik60y`, l, g),
                  "data-framer-name": `Default`,
                  layoutDependency: S,
                  layoutId: `RnWmWSsBP`,
                  ref: i,
                  style: {
                    borderBottomLeftRadius: 1.1,
                    borderBottomRightRadius: 1.1,
                    borderTopLeftRadius: 1.1,
                    borderTopRightRadius: 1.1,
                    ...c,
                  },
                  ...Pt({ lQL8ZP0_C: { "data-framer-name": `Clicked` } }, h, y),
                  children: [
                    m(E.div, {
                      className: `framer-owotwy`,
                      "data-framer-name": `Line 2`,
                      layoutDependency: S,
                      layoutId: `FaE4Eg13L`,
                      style: {
                        backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        borderBottomLeftRadius: 100,
                        borderBottomRightRadius: 100,
                        borderTopLeftRadius: 100,
                        borderTopRightRadius: 100,
                        rotate: 0,
                      },
                      variants: { lQL8ZP0_C: { rotate: -45 } },
                    }),
                    m(E.div, {
                      className: `framer-1t2oirm`,
                      "data-framer-name": `Line 1`,
                      layoutDependency: S,
                      layoutId: `HrWsq39PY`,
                      style: {
                        backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        borderBottomLeftRadius: 100,
                        borderBottomRightRadius: 100,
                        borderTopLeftRadius: 100,
                        borderTopRightRadius: 100,
                        rotate: 0,
                      },
                      variants: { lQL8ZP0_C: { rotate: 45 } },
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-gACzk.framer-4kw43h, .framer-gACzk .framer-4kw43h { display: block; }`,
          `.framer-gACzk.framer-1hik60y { height: 39px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 39px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-gACzk .framer-owotwy { bottom: 12px; flex: none; height: 2px; left: calc(51.428571428571445% - 19.8px / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-gACzk .framer-1t2oirm { flex: none; height: 2px; left: calc(51.2820512820513% - 20px / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 13px; width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-gACzk.framer-v-1yasiqs .framer-owotwy { bottom: unset; top: calc(51.428571428571445% - 2.2px / 2); }`,
          `.framer-gACzk.framer-v-1yasiqs .framer-1t2oirm { top: calc(51.428571428571445% - 2px / 2); }`,
        ],
        `framer-gACzk`
      )),
      (G.displayName = `Menu Icon`),
      (G.defaultProps = { height: 39, width: 39 }),
      k(G, {
        variant: {
          options: [`RnWmWSsBP`, `lQL8ZP0_C`],
          optionTitles: [`Default`, `Clicked`],
          title: `Variant`,
          type: H.Enum,
        },
      }),
      V(G, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function K(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  q,
  Qt,
  $t,
  en,
  tn,
  nn,
  J,
  rn = e(() => {
    (y(),
      N(),
      O(),
      r(),
      Nt(),
      ct(),
      Wt(),
      (Gt = L(G)),
      (Kt = L(W)),
      (qt = L(lt)),
      (Jt = [`WZhVBFd7y`, `NLLit03yz`, `EHbBFzbCd`, `hvUJCcGIf`, `lVzoifcOr`]),
      (Yt = `framer-bI510`),
      (Xt = {
        EHbBFzbCd: `framer-v-1b21qi5`,
        hvUJCcGIf: `framer-v-1pa1d45`,
        lVzoifcOr: `framer-v-ebhbm7`,
        NLLit03yz: `framer-v-fh31z9`,
        WZhVBFd7y: `framer-v-1jyb1ry`,
      }),
      (Zt = { delay: 0, duration: 0.4, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (q = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Qt = ({ value: e, children: t }) => {
        let n = s(D),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return m(D.Provider, { value: i, children: t });
      }),
      ($t = {
        "Small Open": `hvUJCcGIf`,
        "Small Scroll": `lVzoifcOr`,
        Large: `WZhVBFd7y`,
        Scroll: `EHbBFzbCd`,
        Small: `NLLit03yz`,
      }),
      (en = E.create(a)),
      (tn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: $t[r.variant] ?? r.variant ?? `WZhVBFd7y`,
      })),
      (nn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = de(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            a = p(),
            { activeLocale: o, setLocale: s } = z(),
            c = je(),
            { style: l, className: u, layoutId: d, variant: f, ...h } = tn(e),
            {
              baseVariant: g,
              classNames: v,
              clearLoadingGesture: ee,
              gestureHandlers: y,
              gestureVariant: b,
              isLoading: x,
              setGestureState: te,
              setVariant: ne,
              variants: S,
            } = Ie({
              cycleOrder: Jt,
              defaultVariant: `WZhVBFd7y`,
              ref: i,
              variant: f,
              variantClassNames: Xt,
            }),
            C = nn(e, S),
            { activeVariantCallback: w, delay: T } = me(g),
            D = w(async (...e) => {
              (te({ isPressed: !1 }), ne(`hvUJCcGIf`));
            }),
            O = w(async (...e) => {
              (te({ isPressed: !1 }), ne(`NLLit03yz`));
            }),
            ie = P(Yt),
            k = () => !![`NLLit03yz`, `hvUJCcGIf`, `lVzoifcOr`].includes(g),
            ae = () => ![`NLLit03yz`, `lVzoifcOr`].includes(g);
          return (
            Re(),
            m(re, {
              id: d ?? a,
              children: m(en, {
                animate: S,
                initial: !1,
                children: m(Qt, {
                  value: Zt,
                  children: m(E.header, {
                    ...h,
                    ...y,
                    className: P(ie, `framer-1jyb1ry`, u, v),
                    "data-framer-name": `Large`,
                    layoutDependency: C,
                    layoutId: `WZhVBFd7y`,
                    ref: i,
                    style: { backgroundColor: `rgba(0, 0, 0, 0)`, boxShadow: `none`, ...l },
                    variants: {
                      EHbBFzbCd: { backgroundColor: `rgba(0, 0, 0, 0)` },
                      hvUJCcGIf: {
                        backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                        boxShadow: `1px 12px 20px 0px rgba(0, 0, 0, 0.15)`,
                      },
                      lVzoifcOr: {
                        backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                        boxShadow: `1px 1px 20px 0px rgba(0, 0, 0, 0.08)`,
                      },
                      NLLit03yz: {
                        backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(255, 255, 255))`,
                      },
                    },
                    ...K(
                      {
                        EHbBFzbCd: { "data-framer-name": `Scroll` },
                        hvUJCcGIf: {
                          "data-framer-name": `Small Open`,
                          "data-highlight": !0,
                          onTap: O,
                        },
                        lVzoifcOr: {
                          "data-framer-name": `Small Scroll`,
                          "data-highlight": !0,
                          onTap: D,
                        },
                        NLLit03yz: { "data-framer-name": `Small`, "data-highlight": !0, onTap: D },
                      },
                      g,
                      b
                    ),
                    children: _(E.div, {
                      className: `framer-1if3hoz`,
                      "data-framer-name": `Container`,
                      layoutDependency: C,
                      layoutId: `GJezMuSRl`,
                      style: {
                        "--border-bottom-width": `0px`,
                        "--border-color": `rgba(0, 0, 0, 0)`,
                        "--border-left-width": `0px`,
                        "--border-right-width": `0px`,
                        "--border-style": `solid`,
                        "--border-top-width": `0px`,
                        backgroundColor: `rgba(0, 0, 0, 0)`,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        borderTopLeftRadius: 0,
                        borderTopRightRadius: 0,
                      },
                      variants: {
                        EHbBFzbCd: {
                          "--border-bottom-width": `1px`,
                          "--border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                          "--border-left-width": `1px`,
                          "--border-right-width": `1px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1px`,
                          backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(241, 242, 237))`,
                          borderBottomLeftRadius: 100,
                          borderBottomRightRadius: 100,
                          borderTopLeftRadius: 100,
                          borderTopRightRadius: 100,
                        },
                        hvUJCcGIf: {
                          "--border-bottom-width": `0px`,
                          "--border-left-width": `0px`,
                          "--border-right-width": `0px`,
                          "--border-top-width": `0px`,
                          backgroundColor: `rgba(0, 0, 0, 0)`,
                          borderBottomLeftRadius: 0,
                          borderBottomRightRadius: 0,
                          borderTopLeftRadius: 0,
                          borderTopRightRadius: 0,
                        },
                        lVzoifcOr: {
                          "--border-bottom-width": `0px`,
                          "--border-left-width": `0px`,
                          "--border-right-width": `0px`,
                          "--border-top-width": `0px`,
                          backgroundColor: `rgba(0, 0, 0, 0)`,
                          borderBottomLeftRadius: 0,
                          borderBottomRightRadius: 0,
                          borderTopLeftRadius: 0,
                          borderTopRightRadius: 0,
                        },
                      },
                      ...K({ EHbBFzbCd: { "data-border": !0 } }, g, b),
                      children: [
                        _(E.div, {
                          className: `framer-1kfr50`,
                          "data-framer-name": `Logo Wrapper`,
                          layoutDependency: C,
                          layoutId: `R14vuFd55`,
                          children: [
                            m(ye, {
                              href: { webPageId: `augiA20Il` },
                              motionChild: !0,
                              nodeId: `LLxs42DvC`,
                              openInNewTab: !1,
                              scopeId: `OEAiGPE3S`,
                              children: m(Ee, {
                                as: `a`,
                                background: {
                                  alt: `Payflow company logo`,
                                  fit: `fill`,
                                  intrinsicHeight: 60,
                                  intrinsicWidth: 283,
                                  loading: I(
                                    (c?.y || 0) + (0 + ((c?.height || 49) - 0 - 49) / 2) + 14.5 + 0
                                  ),
                                  pixelHeight: 60,
                                  pixelWidth: 283,
                                  sizes: `94.3333px`,
                                  src: `../../assets/images/soehJmyyzY8MbBv9kacmo7sbEo.png`,
                                },
                                className: `framer-jzxlp framer-bfz4hx`,
                                "data-framer-name": `logo`,
                                fitImageDimension: `width`,
                                layoutDependency: C,
                                layoutId: `LLxs42DvC`,
                                ...K(
                                  {
                                    EHbBFzbCd: {
                                      background: {
                                        alt: `Payflow logo with three diagonal, upward-sweeping lines.`,
                                        fit: `fill`,
                                        intrinsicHeight: 60,
                                        intrinsicWidth: 283,
                                        loading: I(
                                          (c?.y || 0) +
                                            (0 + ((c?.height || 57) - 0 - 57) / 2) +
                                            18.5 +
                                            0
                                        ),
                                        pixelHeight: 60,
                                        pixelWidth: 283,
                                        sizes: `94.3333px`,
                                        src: `../../assets/images/soehJmyyzY8MbBv9kacmo7sbEo.png`,
                                      },
                                    },
                                    hvUJCcGIf: {
                                      background: {
                                        alt: `Payflow logo with three diagonal, upward-sweeping lines.`,
                                        fit: `fill`,
                                        intrinsicHeight: 60,
                                        intrinsicWidth: 283,
                                        loading: I(
                                          (c?.y || 0) +
                                            (0 + ((c?.height || 200) - 0 - 391) / 2) +
                                            0 +
                                            0 +
                                            21.5
                                        ),
                                        pixelHeight: 60,
                                        pixelWidth: 283,
                                        sizes: `94.3333px`,
                                        src: `../../assets/images/soehJmyyzY8MbBv9kacmo7sbEo.png`,
                                      },
                                    },
                                    lVzoifcOr: {
                                      background: {
                                        alt: `Payflow logo with three diagonal, upward-sweeping lines.`,
                                        fit: `fill`,
                                        intrinsicHeight: 60,
                                        intrinsicWidth: 283,
                                        loading: I(
                                          (c?.y || 0) +
                                            (0 + ((c?.height || 63) - 0 - 63) / 2) +
                                            0 +
                                            21.5
                                        ),
                                        pixelHeight: 60,
                                        pixelWidth: 283,
                                        sizes: `94.3333px`,
                                        src: `../../assets/images/soehJmyyzY8MbBv9kacmo7sbEo.png`,
                                      },
                                    },
                                    NLLit03yz: {
                                      background: {
                                        alt: `Payflow logo with three diagonal, upward-sweeping lines.`,
                                        fit: `fill`,
                                        intrinsicHeight: 60,
                                        intrinsicWidth: 283,
                                        loading: I(
                                          (c?.y || 0) +
                                            (0 + ((c?.height || 63) - 0 - 63) / 2) +
                                            0 +
                                            21.5
                                        ),
                                        pixelHeight: 60,
                                        pixelWidth: 283,
                                        sizes: `94.3333px`,
                                        src: `../../assets/images/soehJmyyzY8MbBv9kacmo7sbEo.png`,
                                      },
                                    },
                                  },
                                  g,
                                  b
                                ),
                              }),
                            }),
                            k() &&
                              m(B, {
                                ...K(
                                  {
                                    hvUJCcGIf: {
                                      height: 39,
                                      width: `35px`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 200) - 0 - 391) / 2) +
                                        0 +
                                        0 +
                                        12,
                                    },
                                    lVzoifcOr: {
                                      height: 39,
                                      width: `35px`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 63) - 0 - 63) / 2) +
                                        0 +
                                        12,
                                    },
                                    NLLit03yz: {
                                      height: 39,
                                      width: `35px`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 63) - 0 - 63) / 2) +
                                        0 +
                                        12,
                                    },
                                  },
                                  g,
                                  b
                                ),
                                children: m(A, {
                                  className: `framer-6u2q0n-container`,
                                  layoutDependency: C,
                                  layoutId: `rDfmo2AbX-container`,
                                  nodeId: `rDfmo2AbX`,
                                  rendersWithMotion: !0,
                                  scopeId: `OEAiGPE3S`,
                                  children: m(G, {
                                    height: `100%`,
                                    id: `rDfmo2AbX`,
                                    layoutId: `rDfmo2AbX`,
                                    style: { height: `100%`, width: `100%` },
                                    variant: q(`RnWmWSsBP`),
                                    width: `100%`,
                                    ...K(
                                      {
                                        hvUJCcGIf: {
                                          style: { width: `100%` },
                                          variant: q(`lQL8ZP0_C`),
                                        },
                                        lVzoifcOr: { style: { width: `100%` } },
                                        NLLit03yz: { style: { width: `100%` } },
                                      },
                                      g,
                                      b
                                    ),
                                  }),
                                }),
                              }),
                          ],
                        }),
                        ae() &&
                          _(E.nav, {
                            className: `framer-1i421ew`,
                            "data-framer-name": `Nav Links`,
                            layoutDependency: C,
                            layoutId: `JaccgRazS`,
                            children: [
                              m(U, {
                                links: [
                                  {
                                    href: { hash: `:ggGjVz6C8`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:ggGjVz6C8`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:ggGjVz6C8`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  m(B, {
                                    height: 21,
                                    y:
                                      (c?.y || 0) + (0 + ((c?.height || 49) - 0 - 49) / 2) + 14 + 0,
                                    ...K(
                                      {
                                        EHbBFzbCd: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 57) - 0 - 57) / 2) +
                                            18 +
                                            0,
                                        },
                                        hvUJCcGIf: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 200) - 0 - 391) / 2) +
                                            0 +
                                            99 +
                                            0 +
                                            0,
                                        },
                                      },
                                      g,
                                      b
                                    ),
                                    children: m(A, {
                                      className: `framer-gq3s5z-container`,
                                      layoutDependency: C,
                                      layoutId: `WJ2WKsAdE-container`,
                                      nodeId: `WJ2WKsAdE`,
                                      rendersWithMotion: !0,
                                      scopeId: `OEAiGPE3S`,
                                      children: m(W, {
                                        a5Btnncwg: !0,
                                        height: `100%`,
                                        id: `WJ2WKsAdE`,
                                        JNq8Lz89A: `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                        jX05T5GOW: e[0],
                                        layoutId: `WJ2WKsAdE`,
                                        s1fOEiD73: `Features`,
                                        TKjnkSuto: !1,
                                        variant: q(`moZo34HpF`),
                                        width: `100%`,
                                        ...K(
                                          {
                                            EHbBFzbCd: { jX05T5GOW: e[1] },
                                            hvUJCcGIf: { jX05T5GOW: e[2], variant: q(`vjsYsjsZe`) },
                                          },
                                          g,
                                          b
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                              m(U, {
                                links: [
                                  {
                                    href: { hash: `:NvhOEX5h1`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:NvhOEX5h1`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:NvhOEX5h1`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  m(B, {
                                    height: 21,
                                    y:
                                      (c?.y || 0) + (0 + ((c?.height || 49) - 0 - 49) / 2) + 14 + 0,
                                    ...K(
                                      {
                                        EHbBFzbCd: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 57) - 0 - 57) / 2) +
                                            18 +
                                            0,
                                        },
                                        hvUJCcGIf: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 200) - 0 - 391) / 2) +
                                            0 +
                                            99 +
                                            0 +
                                            50,
                                        },
                                      },
                                      g,
                                      b
                                    ),
                                    children: m(A, {
                                      className: `framer-1yq6hyp-container`,
                                      layoutDependency: C,
                                      layoutId: `R3Q0pL54e-container`,
                                      nodeId: `R3Q0pL54e`,
                                      rendersWithMotion: !0,
                                      scopeId: `OEAiGPE3S`,
                                      children: m(W, {
                                        a5Btnncwg: !0,
                                        height: `100%`,
                                        id: `R3Q0pL54e`,
                                        JNq8Lz89A: `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                        jX05T5GOW: e[0],
                                        layoutId: `R3Q0pL54e`,
                                        s1fOEiD73: `How it works`,
                                        TKjnkSuto: !1,
                                        variant: q(`moZo34HpF`),
                                        width: `100%`,
                                        ...K(
                                          {
                                            EHbBFzbCd: { jX05T5GOW: e[1] },
                                            hvUJCcGIf: { jX05T5GOW: e[2], variant: q(`vjsYsjsZe`) },
                                          },
                                          g,
                                          b
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                              m(U, {
                                links: [
                                  {
                                    href: { hash: `:ipxKm8DJI`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:ipxKm8DJI`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:ipxKm8DJI`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  m(B, {
                                    height: 21,
                                    y:
                                      (c?.y || 0) + (0 + ((c?.height || 49) - 0 - 49) / 2) + 14 + 0,
                                    ...K(
                                      {
                                        EHbBFzbCd: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 57) - 0 - 57) / 2) +
                                            18 +
                                            0,
                                        },
                                        hvUJCcGIf: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 200) - 0 - 391) / 2) +
                                            0 +
                                            99 +
                                            0 +
                                            100,
                                        },
                                      },
                                      g,
                                      b
                                    ),
                                    children: m(A, {
                                      className: `framer-1k2twno-container`,
                                      layoutDependency: C,
                                      layoutId: `MhipsTa5e-container`,
                                      nodeId: `MhipsTa5e`,
                                      rendersWithMotion: !0,
                                      scopeId: `OEAiGPE3S`,
                                      children: m(W, {
                                        a5Btnncwg: !0,
                                        height: `100%`,
                                        id: `MhipsTa5e`,
                                        JNq8Lz89A: `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                        jX05T5GOW: e[0],
                                        layoutId: `MhipsTa5e`,
                                        s1fOEiD73: `Pricing`,
                                        TKjnkSuto: !1,
                                        variant: q(`moZo34HpF`),
                                        width: `100%`,
                                        ...K(
                                          {
                                            EHbBFzbCd: { jX05T5GOW: e[1] },
                                            hvUJCcGIf: { jX05T5GOW: e[2], variant: q(`vjsYsjsZe`) },
                                          },
                                          g,
                                          b
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                              m(U, {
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
                                  m(B, {
                                    height: 21,
                                    y:
                                      (c?.y || 0) + (0 + ((c?.height || 49) - 0 - 49) / 2) + 14 + 0,
                                    ...K(
                                      {
                                        EHbBFzbCd: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 57) - 0 - 57) / 2) +
                                            18 +
                                            0,
                                        },
                                        hvUJCcGIf: {
                                          y:
                                            (c?.y || 0) +
                                            (0 + ((c?.height || 200) - 0 - 391) / 2) +
                                            0 +
                                            99 +
                                            0 +
                                            150,
                                        },
                                      },
                                      g,
                                      b
                                    ),
                                    children: m(A, {
                                      className: `framer-1332ws2-container`,
                                      layoutDependency: C,
                                      layoutId: `qB5ncbcP_-container`,
                                      nodeId: `qB5ncbcP_`,
                                      rendersWithMotion: !0,
                                      scopeId: `OEAiGPE3S`,
                                      children: m(W, {
                                        a5Btnncwg: !0,
                                        height: `100%`,
                                        id: `qB5ncbcP_`,
                                        JNq8Lz89A: `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                        jX05T5GOW: e[0],
                                        layoutId: `qB5ncbcP_`,
                                        s1fOEiD73: `Customer Stories`,
                                        TKjnkSuto: !0,
                                        variant: q(`moZo34HpF`),
                                        width: `100%`,
                                        ...K(
                                          {
                                            EHbBFzbCd: { jX05T5GOW: e[1] },
                                            hvUJCcGIf: { jX05T5GOW: e[2], variant: q(`vjsYsjsZe`) },
                                          },
                                          g,
                                          b
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                            ],
                          }),
                        ae() &&
                          m(U, {
                            links: [
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `nrDPRjBGL` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              m(B, {
                                height: 49,
                                y: (c?.y || 0) + (0 + ((c?.height || 49) - 0 - 49) / 2) + 0,
                                ...K(
                                  {
                                    EHbBFzbCd: {
                                      y: (c?.y || 0) + (0 + ((c?.height || 57) - 0 - 57) / 2) + 4,
                                    },
                                    hvUJCcGIf: {
                                      width: `min(${c?.width || `100vw`} * 0.9, 1200px)`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 200) - 0 - 391) / 2) +
                                        0 +
                                        318,
                                    },
                                  },
                                  g,
                                  b
                                ),
                                children: m(A, {
                                  className: `framer-1b7j6n8-container`,
                                  layoutDependency: C,
                                  layoutId: `CumB0DWlI-container`,
                                  nodeId: `CumB0DWlI`,
                                  rendersWithMotion: !0,
                                  scopeId: `OEAiGPE3S`,
                                  children: m(lt, {
                                    height: `100%`,
                                    id: `CumB0DWlI`,
                                    layoutId: `CumB0DWlI`,
                                    Nf07IDQiu: `Contact us`,
                                    p2PAKPGEq: e[0],
                                    variant: q(`fDVZcanAq`),
                                    width: `100%`,
                                    ...K(
                                      {
                                        EHbBFzbCd: { p2PAKPGEq: e[1], variant: q(`NDUgktqea`) },
                                        hvUJCcGIf: {
                                          p2PAKPGEq: e[2],
                                          style: { width: `100%` },
                                          variant: q(`Vh9z0dyqm`),
                                        },
                                      },
                                      g,
                                      b
                                    ),
                                  }),
                                }),
                              }),
                          }),
                      ],
                    }),
                  }),
                }),
              }),
            })
          );
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-bI510.framer-bfz4hx, .framer-bI510 .framer-bfz4hx { display: block; }`,
          `.framer-bI510.framer-1jyb1ry { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 936px; }`,
          `.framer-bI510 .framer-1if3hoz { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 90%; }`,
          `.framer-bI510 .framer-1kfr50 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-bI510 .framer-jzxlp { flex: none; height: 20px; overflow: var(--overflow-clip-fallback, clip); position: relative; text-decoration: none; width: auto; will-change: var(--framer-will-change-filter-override, filter); }`,
          `.framer-bI510 .framer-6u2q0n-container { flex: none; height: 35px; position: relative; width: 35px; }`,
          `.framer-bI510 .framer-1i421ew { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; z-index: 1; }`,
          `.framer-bI510 .framer-gq3s5z-container, .framer-bI510 .framer-1yq6hyp-container, .framer-bI510 .framer-1k2twno-container, .framer-bI510 .framer-1332ws2-container, .framer-bI510 .framer-1b7j6n8-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-bI510.framer-v-fh31z9.framer-1jyb1ry, .framer-bI510.framer-v-1pa1d45.framer-1jyb1ry, .framer-bI510.framer-v-ebhbm7.framer-1jyb1ry { cursor: pointer; width: 375px; }`,
          `.framer-bI510.framer-v-fh31z9 .framer-1kfr50, .framer-bI510.framer-v-ebhbm7 .framer-1kfr50 { flex: 1 0 0px; gap: unset; justify-content: space-between; padding: 12px 0px 12px 0px; width: 1px; }`,
          `.framer-bI510.framer-v-fh31z9 .framer-6u2q0n-container, .framer-bI510.framer-v-1pa1d45 .framer-6u2q0n-container, .framer-bI510.framer-v-ebhbm7 .framer-6u2q0n-container { height: auto; }`,
          `.framer-bI510.framer-v-1b21qi5 .framer-1if3hoz { gap: 44px; justify-content: center; max-width: unset; padding: 4px 4px 4px 20px; width: min-content; }`,
          `.framer-bI510.framer-v-1pa1d45 .framer-1if3hoz { flex-direction: column; gap: 36px; justify-content: flex-start; padding: 0px 0px 24px 0px; }`,
          `.framer-bI510.framer-v-1pa1d45 .framer-1kfr50 { gap: unset; justify-content: space-between; padding: 12px 0px 12px 0px; width: 100%; z-index: 1; }`,
          `.framer-bI510.framer-v-1pa1d45 .framer-1i421ew { flex-direction: column; gap: 29px; padding: 0px 0px 12px 0px; }`,
          `.framer-bI510.framer-v-1pa1d45 .framer-1b7j6n8-container { width: 100%; }`,
          `.framer-bI510[data-border="true"]::after, .framer-bI510 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-bI510`
      )),
      (J.displayName = `Nav Bar`),
      (J.defaultProps = { height: 49, width: 936 }),
      k(J, {
        variant: {
          options: [`WZhVBFd7y`, `NLLit03yz`, `EHbBFzbCd`, `hvUJCcGIf`, `lVzoifcOr`],
          optionTitles: [`Large`, `Small`, `Scroll`, `Small Open`, `Small Scroll`],
          title: `Variant`,
          type: H.Enum,
        },
      }),
      V(J, [{ explicitInter: !0, fonts: [] }, ...Gt, ...Kt, ...qt], {
        supportsExplicitInterCodegen: !0,
      }),
      (J.loader = {
        load: (e, t) => (t.locale, Promise.allSettled([j(G, {}, t), j(W, {}, t), j(lt, {}, t)])),
      }));
  }),
  an,
  on,
  sn,
  cn = e(() => {
    (N(),
      ue.loadFonts([]),
      (an = [{ explicitInter: !0, fonts: [] }]),
      (on = [
        `.framer-jZ579 .framer-styles-preset-uods4w:not(.rich-text-wrapper), .framer-jZ579 .framer-styles-preset-uods4w.rich-text-wrapper a { --framer-link-hover-text-color: var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, #1a1a1a); --framer-link-text-color: var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)); --framer-link-text-decoration: underline; }`,
      ]),
      (sn = `framer-jZ579`));
  });
function ln(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  Y,
  wn = e(() => {
    (y(),
      N(),
      O(),
      r(),
      ht(),
      gt(),
      (un = se(E.div)),
      (dn = { ZM8Pu5Hum: { hover: !0, pressed: !0 } }),
      (fn = [`ZM8Pu5Hum`, `n7YENnz4V`, `ZYgbYZJwU`, `pEgSPWcSU`, `ahD49jmg_`]),
      (pn = `framer-PJDT1`),
      (mn = {
        ahD49jmg_: `framer-v-1x0vvaq`,
        n7YENnz4V: `framer-v-167s6pl`,
        pEgSPWcSU: `framer-v-1ebcpns`,
        ZM8Pu5Hum: `framer-v-13mcrf0`,
        ZYgbYZJwU: `framer-v-12jzx4`,
      }),
      (hn = { delay: 0, duration: 0.2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (gn = { delay: 0, duration: 1, ease: [0, 0, 1, 1], type: `tween` }),
      (_n = {
        opacity: 1,
        rotate: 360,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (vn = (e, t) => `translateX(-50%) ${t}`),
      (yn = ({ value: e, children: t }) => {
        let n = s(D),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return m(D.Provider, { value: i, children: t });
      }),
      (bn = {
        Default: `ZM8Pu5Hum`,
        Disabled: `ZYgbYZJwU`,
        Error: `ahD49jmg_`,
        Loading: `n7YENnz4V`,
        Success: `pEgSPWcSU`,
      }),
      (xn = E.create(a)),
      (Sn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: bn[r.variant] ?? r.variant ?? `ZM8Pu5Hum`,
      })),
      (Cn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Y = de(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = p(),
            { activeLocale: s, setLocale: c } = z();
          je();
          let { style: l, className: u, layoutId: d, variant: f, ...h } = Sn(e),
            {
              baseVariant: g,
              classNames: v,
              clearLoadingGesture: ee,
              gestureHandlers: y,
              gestureVariant: b,
              isLoading: x,
              setGestureState: te,
              setVariant: ne,
              variants: S,
            } = Ie({
              cycleOrder: fn,
              defaultVariant: `ZM8Pu5Hum`,
              enabledGestures: dn,
              ref: i,
              variant: f,
              variantClassNames: mn,
            }),
            C = Cn(e, S),
            w = P(pn, mt, xt),
            T = () => g !== `n7YENnz4V`,
            D = () => g === `n7YENnz4V`;
          return m(re, {
            id: d ?? o,
            children: m(xn, {
              animate: S,
              initial: !1,
              children: m(yn, {
                value: hn,
                children: _(E.button, {
                  ...h,
                  ...y,
                  className: P(w, `framer-13mcrf0`, u, v),
                  "data-framer-name": `Default`,
                  "data-reset": `button`,
                  layoutDependency: C,
                  layoutId: `ZM8Pu5Hum`,
                  ref: i,
                  style: {
                    backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                    borderBottomLeftRadius: 6,
                    borderBottomRightRadius: 6,
                    borderTopLeftRadius: 6,
                    borderTopRightRadius: 6,
                    opacity: 1,
                    ...l,
                  },
                  variants: {
                    "ZM8Pu5Hum-hover": {
                      backgroundColor: `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                      opacity: 1,
                    },
                    "ZM8Pu5Hum-pressed": { opacity: 1 },
                    ahD49jmg_: { backgroundColor: `rgba(255, 34, 68, 0.15)`, opacity: 1 },
                    pEgSPWcSU: { opacity: 1 },
                    ZYgbYZJwU: {
                      backgroundColor: `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                      opacity: 0.5,
                    },
                  },
                  ...ln(
                    {
                      "ZM8Pu5Hum-hover": { "data-framer-name": void 0 },
                      "ZM8Pu5Hum-pressed": { "data-framer-name": void 0 },
                      ahD49jmg_: { "data-framer-name": `Error` },
                      n7YENnz4V: { "data-framer-name": `Loading` },
                      pEgSPWcSU: { "data-framer-name": `Success` },
                      ZYgbYZJwU: { "data-framer-name": `Disabled` },
                    },
                    g,
                    b
                  ),
                  children: [
                    T() &&
                      m(F, {
                        __fromCanvasComponent: !0,
                        children: m(a, {
                          children: m(E.p, {
                            className: `framer-styles-preset-13jwwjk`,
                            "data-styles-preset": `OwO2hZXYF`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)))`,
                            },
                            children: `Subscribe`,
                          }),
                        }),
                        className: `framer-appmy`,
                        fonts: [`Inter`],
                        layoutDependency: C,
                        layoutId: `wlNGoaI6H`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        variants: { ahD49jmg_: { "--extracted-r6o4lv": `rgb(250, 2, 2)` } },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...ln(
                          {
                            ahD49jmg_: {
                              children: m(a, {
                                children: m(E.p, {
                                  className: `framer-styles-preset-1xcey7`,
                                  "data-styles-preset": `sw2wCU1Cv`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, rgb(250, 2, 2))`,
                                  },
                                  children: `Something went wrong`,
                                }),
                              }),
                            },
                            pEgSPWcSU: {
                              children: m(a, {
                                children: m(E.p, {
                                  className: `framer-styles-preset-1xcey7`,
                                  "data-styles-preset": `sw2wCU1Cv`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)))`,
                                  },
                                  children: `Success!`,
                                }),
                              }),
                            },
                          },
                          g,
                          b
                        ),
                      }),
                    D() &&
                      m(E.div, {
                        className: `framer-jb4juy`,
                        "data-framer-name": `Spinner`,
                        layoutDependency: C,
                        layoutId: `uYrNYMlF2`,
                        style: {
                          mask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                          WebkitMask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                        },
                        children: m(un, {
                          __framer__loop: _n,
                          __framer__loopEffectEnabled: !0,
                          __framer__loopRepeatDelay: 0,
                          __framer__loopRepeatType: `loop`,
                          __framer__loopTransition: gn,
                          __perspectiveFX: !1,
                          __smartComponentFX: !0,
                          __targetOpacity: 1,
                          className: `framer-q40dx`,
                          "data-framer-name": `Conic`,
                          layoutDependency: C,
                          layoutId: `T40Lf8DmU`,
                          style: {
                            background: `conic-gradient(from 180deg at 50% 50%, rgb(68, 204, 255) 0deg, rgb(68, 204, 255) 360deg)`,
                            backgroundColor: `rgb(68, 204, 255)`,
                            mask: `none`,
                            WebkitMask: `none`,
                          },
                          variants: {
                            n7YENnz4V: {
                              background: `conic-gradient(from 0deg at 50% 50%, rgba(255, 255, 255, 0) 7.208614864864882deg, rgb(255, 255, 255) 342deg)`,
                              backgroundColor: `rgba(0, 0, 0, 0)`,
                              mask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                              WebkitMask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                            },
                          },
                          children: m(E.div, {
                            className: `framer-st8im2`,
                            "data-framer-name": `Rounding`,
                            layoutDependency: C,
                            layoutId: `Ir7HLk1Ey`,
                            style: {
                              backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                              borderBottomLeftRadius: 1,
                              borderBottomRightRadius: 1,
                              borderTopLeftRadius: 1,
                              borderTopRightRadius: 1,
                            },
                            transformTemplate: vn,
                          }),
                        }),
                      }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-PJDT1.framer-yhgtx9, .framer-PJDT1 .framer-yhgtx9 { display: block; }`,
          `.framer-PJDT1.framer-13mcrf0 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 44px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 240px; }`,
          `.framer-PJDT1 .framer-appmy { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-PJDT1 .framer-jb4juy { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: var(--framer-aspect-ratio-supported, 20px); overflow: hidden; position: relative; width: 20px; }`,
          `.framer-PJDT1 .framer-q40dx { bottom: 0px; flex: none; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }`,
          `.framer-PJDT1 .framer-st8im2 { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 2px); left: 50%; overflow: visible; position: absolute; top: 0px; width: 2px; }`,
          `.framer-PJDT1.framer-v-167s6pl.framer-13mcrf0, .framer-PJDT1.framer-v-12jzx4.framer-13mcrf0, .framer-PJDT1.framer-v-1ebcpns.framer-13mcrf0, .framer-PJDT1.framer-v-1x0vvaq.framer-13mcrf0 { cursor: unset; }`,
          `.framer-PJDT1.framer-v-167s6pl .framer-q40dx { overflow: hidden; }`,
          ...vt,
          ..._t,
        ],
        `framer-PJDT1`
      )),
      (Y.displayName = `Button Newsletter`),
      (Y.defaultProps = { height: 44, width: 240 }),
      k(Y, {
        variant: {
          options: [`ZM8Pu5Hum`, `n7YENnz4V`, `ZYgbYZJwU`, `pEgSPWcSU`, `ahD49jmg_`],
          optionTitles: [`Default`, `Loading`, `Disabled`, `Success`, `Error`],
          title: `Variant`,
          type: H.Enum,
        },
      }),
      V(
        Y,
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
          ...M(bt),
          ...M(yt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Tn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  X,
  Fn = e(() => {
    (y(),
      N(),
      O(),
      r(),
      (En = { QxotchdtE: { hover: !0 } }),
      (Dn = `framer-Z8I7D`),
      (On = { QxotchdtE: `framer-v-ish3gz` }),
      (kn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (An = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (jn = ({ value: e, children: t }) => {
        let n = s(D),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return m(D.Provider, { value: i, children: t });
      }),
      (Mn = E.create(a)),
      (Nn = ({ ariaLabel: e, height: t, id: n, link: r, logoImage: i, width: a, ...o }) => ({
        ...o,
        Pm1CJSVZz: i ??
          o.Pm1CJSVZz ?? {
            alt: ``,
            pixelHeight: 1248,
            pixelWidth: 1248,
            src: `../../assets/images/Wc28Wmv6qRZFW1czVzUKnUm8b7w.png?width=1248&height=1248`,
            srcSet: `../../assets/images/Wc28Wmv6qRZFW1czVzUKnUm8b7w.png 512w,../../assets/images/Wc28Wmv6qRZFW1czVzUKnUm8b7w.png?scale-down-to=1024&width=1248&height=1248 1024w,../../assets/images/Wc28Wmv6qRZFW1czVzUKnUm8b7w.png?width=1248&height=1248 1248w`,
          },
        tr7SOcSre: r ?? o.tr7SOcSre,
        XZBoUev8L: e ?? o.XZBoUev8L,
      })),
      (Pn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (X = de(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            a = p(),
            { activeLocale: o, setLocale: s } = z(),
            c = je(),
            {
              style: l,
              className: u,
              layoutId: d,
              variant: f,
              Pm1CJSVZz: h,
              tr7SOcSre: g,
              XZBoUev8L: _,
              ...v
            } = Nn(e),
            {
              baseVariant: ee,
              classNames: y,
              clearLoadingGesture: b,
              gestureHandlers: x,
              gestureVariant: te,
              isLoading: ne,
              setGestureState: S,
              setVariant: C,
              variants: w,
            } = Ie({
              defaultVariant: `QxotchdtE`,
              enabledGestures: En,
              ref: i,
              variant: f,
              variantClassNames: On,
            }),
            T = Pn(e, w),
            D = P(Dn);
          return m(re, {
            id: d ?? a,
            children: m(Mn, {
              animate: w,
              initial: !1,
              children: m(jn, {
                value: kn,
                children: m(ye, {
                  href: g,
                  motionChild: !0,
                  nodeId: `QxotchdtE`,
                  openInNewTab: !0,
                  scopeId: `S2vm_EAKt`,
                  children: m(E.a, {
                    ...v,
                    ...x,
                    "aria-label": _,
                    className: `${P(D, `framer-ish3gz`, u, y)} framer-1fzh2en`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: T,
                    layoutId: `QxotchdtE`,
                    ref: i,
                    style: { opacity: 0.7, ...l },
                    variants: { "QxotchdtE-hover": { opacity: 0.4 } },
                    ...Tn({ "QxotchdtE-hover": { "data-framer-name": void 0 } }, ee, te),
                    children: m(Ee, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        intrinsicHeight: 1248,
                        intrinsicWidth: 1248,
                        loading: I((c?.y || 0) + 0 + (((c?.height || 21) - 0 - 21) / 2 + 0 + 0)),
                        pixelHeight: 1248,
                        pixelWidth: 1248,
                        sizes: `21px`,
                        ...An(h),
                      },
                      className: `framer-kx78o`,
                      "data-framer-name": `Social Logo`,
                      layoutDependency: T,
                      layoutId: `OF7V3D_Jj`,
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-Z8I7D.framer-1fzh2en, .framer-Z8I7D .framer-1fzh2en { display: block; }`,
          `.framer-Z8I7D.framer-ish3gz { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-Z8I7D .framer-kx78o { flex: none; height: 21px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 21px; will-change: var(--framer-will-change-filter-override, filter); }`,
        ],
        `framer-Z8I7D`
      )),
      (X.displayName = `Social Logo Wrapper`),
      (X.defaultProps = { height: 21, width: 21 }),
      k(X, {
        Pm1CJSVZz: {
          __defaultAssetReference: `data:framer/asset-reference,Wc28Wmv6qRZFW1czVzUKnUm8b7w.png?originalFilename=Capa_1.png&width=1248&height=1248`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,Wc28Wmv6qRZFW1czVzUKnUm8b7w.png?originalFilename=Capa_1.png&width=1248&height=1248`,
          },
          title: `Logo Image`,
          type: H.ResponsiveImage,
        },
        tr7SOcSre: { title: `Link`, type: H.Link },
        XZBoUev8L: { defaultValue: ``, title: `Aria Label`, type: H.String },
        onXZBoUev8LChange: { changes: `XZBoUev8L`, type: H.ChangeHandler },
      }),
      V(X, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function Z(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var In,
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
  qn,
  Q,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn,
  $n,
  er,
  $,
  tr = e(() => {
    (y(),
      N(),
      O(),
      r(),
      dt(),
      ht(),
      cn(),
      nt(),
      He(),
      tt(),
      Nt(),
      wn(),
      Fn(),
      (In = se(F)),
      (Ln = L(Y)),
      (Rn = L(W)),
      (zn = L(X)),
      (Bn = [`iDJpK4AM_`, `Iyv6JmxOW`, `eDOudOJR1`]),
      (Vn = `framer-O9IKe`),
      (Hn = {
        eDOudOJR1: `framer-v-4sy43w`,
        iDJpK4AM_: `framer-v-tt4wrd`,
        Iyv6JmxOW: `framer-v-1j247f3`,
      }),
      (Un = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Wn = {
        filter: `blur(3px)`,
        opacity: 0.001,
        rotate: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 10,
      }),
      (Gn = { delay: 0.2, duration: 0.5, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (Kn = {
        effect: Wn,
        repeat: !1,
        startDelay: 0,
        threshold: 1,
        tokenization: `line`,
        transition: Gn,
        trigger: `onInView`,
        type: `appear`,
      }),
      (qn = {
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
      (Q = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Jn = (e, t, n) => {
        switch (e.state) {
          case `success`:
            return t.success ?? n;
          case `pending`:
            return t.pending ?? n;
          case `error`:
            return t.error ?? n;
          case `incomplete`:
            return t.incomplete ?? n;
          default:
            return n;
        }
      }),
      (Yn = (e, t) => {
        if (!(!e || typeof e != `object`)) return { ...e, alt: t };
      }),
      (Xn = ({ value: e, children: t }) => {
        let n = s(D),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return m(D.Provider, { value: i, children: t });
      }),
      (Zn = { Desktop: `iDJpK4AM_`, Tablet: `eDOudOJR1` }),
      (Qn = E.create(a)),
      ($n = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Zn[r.variant] ?? r.variant ?? `iDJpK4AM_`,
      })),
      (er = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = de(
        d(function (e, n) {
          let r = t(null),
            i = n ?? r,
            o = p(),
            { activeLocale: s, setLocale: c } = z(),
            l = je(),
            { style: u, className: d, layoutId: f, variant: h, ...g } = $n(e),
            {
              baseVariant: v,
              classNames: ee,
              clearLoadingGesture: y,
              gestureHandlers: b,
              gestureVariant: x,
              isLoading: ne,
              setGestureState: S,
              setVariant: C,
              variants: w,
            } = Ie({
              cycleOrder: Bn,
              defaultVariant: `iDJpK4AM_`,
              ref: i,
              variant: h,
              variantClassNames: Hn,
            }),
            T = er(e, w),
            D = P(Vn, st, ut, mt, sn, qe, et);
          return (
            Re(),
            m(re, {
              id: f ?? o,
              children: m(Qn, {
                animate: w,
                initial: !1,
                children: m(Xn, {
                  value: Un,
                  children: _(E.footer, {
                    ...g,
                    ...b,
                    className: P(D, `framer-tt4wrd`, d, ee),
                    "data-framer-name": `Desktop`,
                    layoutDependency: T,
                    layoutId: `iDJpK4AM_`,
                    ref: i,
                    style: {
                      backgroundColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                      ...u,
                    },
                    ...Z(
                      {
                        eDOudOJR1: { "data-framer-name": `Tablet` },
                        Iyv6JmxOW: { "data-framer-name": `Tablet` },
                      },
                      v,
                      x
                    ),
                    children: [
                      _(E.div, {
                        className: `framer-j2ppr2`,
                        "data-framer-name": `Container`,
                        layoutDependency: T,
                        layoutId: `GdtO_oouQ`,
                        children: [
                          _(E.div, {
                            className: `framer-1iob94y`,
                            "data-framer-name": `Top`,
                            layoutDependency: T,
                            layoutId: `klbSBAGfI`,
                            children: [
                              _(E.div, {
                                className: `framer-55zv8g`,
                                "data-framer-name": `Newsletter`,
                                layoutDependency: T,
                                layoutId: `HTRHH5E9Q`,
                                style: {
                                  backgroundColor: `var(--token-ce6b6742-6468-43a2-9b45-a51e4a189ee1, rgba(233, 235, 228, 0.5))`,
                                  borderBottomLeftRadius: 12,
                                  borderBottomRightRadius: 12,
                                  borderTopLeftRadius: 12,
                                  borderTopRightRadius: 12,
                                },
                                children: [
                                  _(E.div, {
                                    className: `framer-1aa9o3l`,
                                    "data-framer-name": `Title Wrapper`,
                                    layoutDependency: T,
                                    layoutId: `Sq6cz5Dkm`,
                                    children: [
                                      m(F, {
                                        __fromCanvasComponent: !0,
                                        children: m(a, {
                                          children: m(E.p, {
                                            className: `framer-styles-preset-mmx512`,
                                            "data-styles-preset": `rJOQ0M57v`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26)))`,
                                            },
                                            children: `Stay in the know`,
                                          }),
                                        }),
                                        className: `framer-19a980p`,
                                        "data-framer-name": `Title`,
                                        effect: Kn,
                                        fonts: [`Inter`],
                                        layoutDependency: T,
                                        layoutId: `Ma662tH1R`,
                                        style: {
                                          "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                                          "--framer-link-text-decoration": `underline`,
                                        },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      m(In, {
                                        __framer__animate: { transition: Gn },
                                        __framer__animateOnce: !0,
                                        __framer__enter: qn,
                                        __framer__styleAppearEffectEnabled: !0,
                                        __framer__threshold: 0.5,
                                        __fromCanvasComponent: !0,
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 1,
                                        children: m(a, {
                                          children: m(E.p, {
                                            className: `framer-styles-preset-s9koru`,
                                            "data-styles-preset": `DgFpGq9YU`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `left`,
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                            },
                                            children: `Expense tips, product updates, and finance best practices. No spam, unsubscribe anytime.`,
                                          }),
                                        }),
                                        className: `framer-1oafqmb`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        layoutDependency: T,
                                        layoutId: `ku0JXHdp2`,
                                        style: {
                                          "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                          "--framer-paragraph-spacing": `0px`,
                                        },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  m(we, {
                                    className: `framer-ipbqjk`,
                                    layoutDependency: T,
                                    layoutId: `RW9k25vlz`,
                                    nodeId: `RW9k25vlz`,
                                    children: (e) =>
                                      _(te, {
                                        children: [
                                          _(E.div, {
                                            className: `framer-1jwzm2i`,
                                            "data-framer-name": `Email`,
                                            layoutDependency: T,
                                            layoutId: `qToUaPmud`,
                                            children: [
                                              m(E.label, {
                                                className: `framer-wcd13b`,
                                                layoutDependency: T,
                                                layoutId: `oFxKYbR6L`,
                                                children: m(Ne, {
                                                  className: `framer-13h0u0e`,
                                                  inputName: `Email`,
                                                  layoutDependency: T,
                                                  layoutId: `p4pA6Gdj0`,
                                                  placeholder: `jane@framer.com`,
                                                  required: !0,
                                                  style: {
                                                    "--framer-input-background": `var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, rgb(255, 255, 255))`,
                                                    "--framer-input-border-bottom-width": `1px`,
                                                    "--framer-input-border-color": `var(--token-a138505a-ed93-4d76-96b1-a19edcc7e72c, rgba(26, 26, 26, 0.1))`,
                                                    "--framer-input-border-left-width": `1px`,
                                                    "--framer-input-border-radius-bottom-left": `6px`,
                                                    "--framer-input-border-radius-bottom-right": `6px`,
                                                    "--framer-input-border-radius-top-left": `6px`,
                                                    "--framer-input-border-radius-top-right": `6px`,
                                                    "--framer-input-border-right-width": `1px`,
                                                    "--framer-input-border-style": `solid`,
                                                    "--framer-input-border-top-width": `1px`,
                                                    "--framer-input-font-color": `var(--token-6dcb094e-12cb-4c4c-9005-5bc9c11324a6, rgba(26, 26, 26, 0.85))`,
                                                    "--framer-input-icon-mask-image": `none`,
                                                    "--framer-input-placeholder-color": `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                                                  },
                                                  type: `email`,
                                                }),
                                              }),
                                              m(B, {
                                                height: 44,
                                                width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 52px) * 0.2308, 1px)`,
                                                y:
                                                  (l?.y || 0) +
                                                  60 +
                                                  (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                    0 +
                                                    0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  24 +
                                                  323 +
                                                  0 +
                                                  0 +
                                                  0,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: {
                                                      width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 44px) * 0.2308, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        20 +
                                                        323 +
                                                        0 +
                                                        0 +
                                                        0,
                                                    },
                                                    Iyv6JmxOW: {
                                                      width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 44px) * 0.2308, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 632) - 80 - 887) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        20 +
                                                        323 +
                                                        0 +
                                                        0 +
                                                        0,
                                                    },
                                                  },
                                                  v,
                                                  x
                                                ),
                                                children: m(A, {
                                                  className: `framer-rnlw66-container`,
                                                  layoutDependency: T,
                                                  layoutId: `Et4ZlLVAu-container`,
                                                  nodeId: `Et4ZlLVAu`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `W1mhjtYGv`,
                                                  children: m(Y, {
                                                    height: `100%`,
                                                    id: `Et4ZlLVAu`,
                                                    layoutId: `Et4ZlLVAu`,
                                                    style: { width: `100%` },
                                                    type: `submit`,
                                                    variant: Jn(
                                                      e,
                                                      { success: `pEgSPWcSU` },
                                                      Q(`ZM8Pu5Hum`)
                                                    ),
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            ],
                                          }),
                                          _(E.label, {
                                            className: `framer-jo4d6k`,
                                            layoutDependency: T,
                                            layoutId: `oKx7jwlgQ`,
                                            children: [
                                              m(he, {
                                                className: `framer-xidhzn`,
                                                defaultChecked: !1,
                                                inputName: `Newsletter`,
                                                layoutDependency: T,
                                                layoutId: `xC4EWuLKm`,
                                                required: !0,
                                                style: {
                                                  "--framer-input-background": `var(--token-effcd118-fc72-4546-bcb5-aab2b6eb3d36, rgb(255, 255, 255))`,
                                                  "--framer-input-border-radius-bottom-left": `4px`,
                                                  "--framer-input-border-radius-bottom-right": `4px`,
                                                  "--framer-input-border-radius-top-left": `4px`,
                                                  "--framer-input-border-radius-top-right": `4px`,
                                                  "--framer-input-icon-color": `var(--token-67705400-96cd-485b-8d4a-cc57cbce56f0, rgb(36, 36, 36))`,
                                                  "--framer-input-icon-mask-image": `url('../../assets/misc/ZSnGhibGDRgS9GpCqbnbD0Qe1q0.png')`,
                                                },
                                                type: `checkbox`,
                                              }),
                                              m(F, {
                                                __fromCanvasComponent: !0,
                                                children: m(a, {
                                                  children: _(E.p, {
                                                    className: `framer-styles-preset-13jwwjk`,
                                                    "data-styles-preset": `OwO2hZXYF`,
                                                    dir: `auto`,
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)))`,
                                                    },
                                                    children: [
                                                      `By submitting, you agree to our `,
                                                      m(ye, {
                                                        href: {
                                                          pathVariables: {
                                                            P7Hp_CNyK: `terms-of-service`,
                                                          },
                                                          unresolvedPathSlugs: {
                                                            P7Hp_CNyK: {
                                                              collectionId: `Xq_Tll98w`,
                                                              collectionItemId: `kWtgUNadO`,
                                                            },
                                                          },
                                                          webPageId: `GS5aX9BAA`,
                                                        },
                                                        motionChild: !0,
                                                        nodeId: `u1AxbLr3k`,
                                                        openInNewTab: !0,
                                                        preserveParams: !1,
                                                        relValues: [],
                                                        scopeId: `W1mhjtYGv`,
                                                        smoothScroll: !1,
                                                        children: m(E.a, {
                                                          className: `framer-styles-preset-uods4w`,
                                                          "data-styles-preset": `rgMEPD9gk`,
                                                          children: `Terms of Service`,
                                                        }),
                                                      }),
                                                      ` and `,
                                                      m(ye, {
                                                        href: {
                                                          pathVariables: {
                                                            P7Hp_CNyK: `privacy-policy`,
                                                          },
                                                          unresolvedPathSlugs: {
                                                            P7Hp_CNyK: {
                                                              collectionId: `Xq_Tll98w`,
                                                              collectionItemId: `hvMX9IMKg`,
                                                            },
                                                          },
                                                          webPageId: `GS5aX9BAA`,
                                                        },
                                                        motionChild: !0,
                                                        nodeId: `u1AxbLr3k`,
                                                        openInNewTab: !0,
                                                        preserveParams: !1,
                                                        relValues: [],
                                                        scopeId: `W1mhjtYGv`,
                                                        smoothScroll: !1,
                                                        children: m(E.a, {
                                                          className: `framer-styles-preset-uods4w`,
                                                          "data-styles-preset": `rgMEPD9gk`,
                                                          children: `Privacy Policy`,
                                                        }),
                                                      }),
                                                    ],
                                                  }),
                                                }),
                                                className: `framer-dwauv1`,
                                                fonts: [`Inter`],
                                                layoutDependency: T,
                                                layoutId: `u1AxbLr3k`,
                                                style: {
                                                  "--extracted-r6o4lv": `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                                                },
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                  }),
                                ],
                              }),
                              _(E.div, {
                                className: `framer-13arepk`,
                                "data-framer-name": `Link Wrapper`,
                                layoutDependency: T,
                                layoutId: `s6NCz5ay6`,
                                children: [
                                  _(E.div, {
                                    className: `framer-1io6dl3`,
                                    "data-framer-name": `Product Wrapper`,
                                    layoutDependency: T,
                                    layoutId: `FIHjs3orY`,
                                    children: [
                                      m(F, {
                                        __fromCanvasComponent: !0,
                                        children: m(a, {
                                          children: m(E.p, {
                                            className: `framer-styles-preset-ckayli`,
                                            "data-styles-preset": `ujTJFhzuR`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)))`,
                                            },
                                            children: `Product`,
                                          }),
                                        }),
                                        className: `framer-d7223u`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        layoutDependency: T,
                                        layoutId: `Shy_MnGHy`,
                                        style: {
                                          "--extracted-r6o4lv": `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                                          "--framer-paragraph-spacing": `0px`,
                                        },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      _(E.div, {
                                        className: `framer-v008g7`,
                                        "data-framer-name": `Sitemap Link`,
                                        layoutDependency: T,
                                        layoutId: `xs1Ap_O9P`,
                                        children: [
                                          m(U, {
                                            links: [
                                              {
                                                href: {
                                                  hash: `:ggGjVz6C8`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:ggGjVz6C8`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:ggGjVz6C8`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              m(B, {
                                                height: 21,
                                                width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                y:
                                                  (l?.y || 0) +
                                                  60 +
                                                  (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                    0 +
                                                    0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4 +
                                                  111 +
                                                  0 +
                                                  0,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: {
                                                      width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        554 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        0,
                                                    },
                                                    Iyv6JmxOW: {
                                                      width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 632) - 80 - 887) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        0,
                                                    },
                                                  },
                                                  v,
                                                  x
                                                ),
                                                children: m(A, {
                                                  className: `framer-1a1gr7q-container`,
                                                  layoutDependency: T,
                                                  layoutId: `IV_iQxsgI-container`,
                                                  nodeId: `IV_iQxsgI`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `W1mhjtYGv`,
                                                  children: m(W, {
                                                    a5Btnncwg: !0,
                                                    height: `100%`,
                                                    id: `IV_iQxsgI`,
                                                    JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                    jX05T5GOW: e[0],
                                                    layoutId: `IV_iQxsgI`,
                                                    s1fOEiD73: `Features`,
                                                    style: { width: `100%` },
                                                    TKjnkSuto: !1,
                                                    variant: Q(`hNTETNxqu`),
                                                    width: `100%`,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: { jX05T5GOW: e[2] },
                                                        Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                  }),
                                                }),
                                              }),
                                          }),
                                          m(U, {
                                            links: [
                                              {
                                                href: {
                                                  hash: `:NvhOEX5h1`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:NvhOEX5h1`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:NvhOEX5h1`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              m(B, {
                                                height: 21,
                                                width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                y:
                                                  (l?.y || 0) +
                                                  60 +
                                                  (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                    0 +
                                                    0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4 +
                                                  111 +
                                                  0 +
                                                  29,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: {
                                                      width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        554 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        29,
                                                    },
                                                    Iyv6JmxOW: {
                                                      width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 632) - 80 - 887) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        29,
                                                    },
                                                  },
                                                  v,
                                                  x
                                                ),
                                                children: m(A, {
                                                  className: `framer-12tz0t3-container`,
                                                  layoutDependency: T,
                                                  layoutId: `jEjBamNeG-container`,
                                                  nodeId: `jEjBamNeG`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `W1mhjtYGv`,
                                                  children: m(W, {
                                                    a5Btnncwg: !0,
                                                    height: `100%`,
                                                    id: `jEjBamNeG`,
                                                    JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                    jX05T5GOW: e[0],
                                                    layoutId: `jEjBamNeG`,
                                                    s1fOEiD73: `How it works`,
                                                    style: { width: `100%` },
                                                    TKjnkSuto: !1,
                                                    variant: Q(`hNTETNxqu`),
                                                    width: `100%`,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: { jX05T5GOW: e[2] },
                                                        Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                  }),
                                                }),
                                              }),
                                          }),
                                          m(U, {
                                            links: [
                                              {
                                                href: {
                                                  hash: `:GNNptgRy9`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:GNNptgRy9`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:GNNptgRy9`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              m(B, {
                                                height: 21,
                                                width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                y:
                                                  (l?.y || 0) +
                                                  60 +
                                                  (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                    0 +
                                                    0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4 +
                                                  111 +
                                                  0 +
                                                  58,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: {
                                                      width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        554 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        58,
                                                    },
                                                    Iyv6JmxOW: {
                                                      width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 632) - 80 - 887) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        58,
                                                    },
                                                  },
                                                  v,
                                                  x
                                                ),
                                                children: m(A, {
                                                  className: `framer-1co8gj5-container`,
                                                  layoutDependency: T,
                                                  layoutId: `wTqlDWZtN-container`,
                                                  nodeId: `wTqlDWZtN`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `W1mhjtYGv`,
                                                  children: m(W, {
                                                    a5Btnncwg: !0,
                                                    height: `100%`,
                                                    id: `wTqlDWZtN`,
                                                    JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                    jX05T5GOW: e[0],
                                                    layoutId: `wTqlDWZtN`,
                                                    s1fOEiD73: `Integrations`,
                                                    style: { width: `100%` },
                                                    TKjnkSuto: !1,
                                                    variant: Q(`hNTETNxqu`),
                                                    width: `100%`,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: { jX05T5GOW: e[2] },
                                                        Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                  }),
                                                }),
                                              }),
                                          }),
                                          m(U, {
                                            links: [
                                              {
                                                href: {
                                                  hash: `:dS8SKToWP`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:dS8SKToWP`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:dS8SKToWP`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              m(B, {
                                                height: 21,
                                                width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                y:
                                                  (l?.y || 0) +
                                                  60 +
                                                  (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                    0 +
                                                    0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4 +
                                                  111 +
                                                  0 +
                                                  87,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: {
                                                      width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        554 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        87,
                                                    },
                                                    Iyv6JmxOW: {
                                                      width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 632) - 80 - 887) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        87,
                                                    },
                                                  },
                                                  v,
                                                  x
                                                ),
                                                children: m(A, {
                                                  className: `framer-f3m244-container`,
                                                  layoutDependency: T,
                                                  layoutId: `hSDfkGejr-container`,
                                                  nodeId: `hSDfkGejr`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `W1mhjtYGv`,
                                                  children: m(W, {
                                                    a5Btnncwg: !0,
                                                    height: `100%`,
                                                    id: `hSDfkGejr`,
                                                    JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                    jX05T5GOW: e[0],
                                                    layoutId: `hSDfkGejr`,
                                                    s1fOEiD73: `Security`,
                                                    style: { width: `100%` },
                                                    TKjnkSuto: !1,
                                                    variant: Q(`hNTETNxqu`),
                                                    width: `100%`,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: { jX05T5GOW: e[2] },
                                                        Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                  }),
                                                }),
                                              }),
                                          }),
                                          m(U, {
                                            links: [
                                              {
                                                href: {
                                                  hash: `:ipxKm8DJI`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:ipxKm8DJI`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:ipxKm8DJI`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              m(B, {
                                                height: 21,
                                                width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                y:
                                                  (l?.y || 0) +
                                                  60 +
                                                  (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                    0 +
                                                    0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4 +
                                                  111 +
                                                  0 +
                                                  116,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: {
                                                      width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        554 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        116,
                                                    },
                                                    Iyv6JmxOW: {
                                                      width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 632) - 80 - 887) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        116,
                                                    },
                                                  },
                                                  v,
                                                  x
                                                ),
                                                children: m(A, {
                                                  className: `framer-ztb7om-container`,
                                                  layoutDependency: T,
                                                  layoutId: `KHlL3za5d-container`,
                                                  nodeId: `KHlL3za5d`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `W1mhjtYGv`,
                                                  children: m(W, {
                                                    a5Btnncwg: !0,
                                                    height: `100%`,
                                                    id: `KHlL3za5d`,
                                                    JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                    jX05T5GOW: e[0],
                                                    layoutId: `KHlL3za5d`,
                                                    s1fOEiD73: `Pricing`,
                                                    style: { width: `100%` },
                                                    TKjnkSuto: !1,
                                                    variant: Q(`hNTETNxqu`),
                                                    width: `100%`,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: { jX05T5GOW: e[2] },
                                                        Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                  }),
                                                }),
                                              }),
                                          }),
                                          m(U, {
                                            links: [
                                              {
                                                href: {
                                                  hash: `:NwlB0OStt`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:NwlB0OStt`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: {
                                                  hash: `:NwlB0OStt`,
                                                  webPageId: `augiA20Il`,
                                                },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              m(B, {
                                                height: 21,
                                                width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                y:
                                                  (l?.y || 0) +
                                                  60 +
                                                  (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                    0 +
                                                    0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4 +
                                                  111 +
                                                  0 +
                                                  145,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: {
                                                      width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        554 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        145,
                                                    },
                                                    Iyv6JmxOW: {
                                                      width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                      y:
                                                        (l?.y || 0) +
                                                        40 +
                                                        (((l?.height || 632) - 80 - 887) / 2 +
                                                          0 +
                                                          0) +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        0 +
                                                        4 +
                                                        111 +
                                                        0 +
                                                        145,
                                                    },
                                                  },
                                                  v,
                                                  x
                                                ),
                                                children: m(A, {
                                                  className: `framer-1c4rujn-container`,
                                                  layoutDependency: T,
                                                  layoutId: `sl8rdxsvh-container`,
                                                  nodeId: `sl8rdxsvh`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `W1mhjtYGv`,
                                                  children: m(W, {
                                                    a5Btnncwg: !0,
                                                    height: `100%`,
                                                    id: `sl8rdxsvh`,
                                                    JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                    jX05T5GOW: e[0],
                                                    layoutId: `sl8rdxsvh`,
                                                    s1fOEiD73: `FAQs`,
                                                    style: { width: `100%` },
                                                    TKjnkSuto: !1,
                                                    variant: Q(`hNTETNxqu`),
                                                    width: `100%`,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: { jX05T5GOW: e[2] },
                                                        Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                  }),
                                                }),
                                              }),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  _(E.div, {
                                    className: `framer-j5zxa8`,
                                    "data-framer-name": `Company & Socials`,
                                    layoutDependency: T,
                                    layoutId: `PQZPtqxAg`,
                                    children: [
                                      _(E.div, {
                                        className: `framer-1svvxz6`,
                                        "data-framer-name": `Company`,
                                        layoutDependency: T,
                                        layoutId: `qPTfYxqyg`,
                                        children: [
                                          m(F, {
                                            __fromCanvasComponent: !0,
                                            children: m(a, {
                                              children: m(E.p, {
                                                className: `framer-styles-preset-ckayli`,
                                                "data-styles-preset": `ujTJFhzuR`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)))`,
                                                },
                                                children: `Company`,
                                              }),
                                            }),
                                            className: `framer-q2klhj`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            layoutDependency: T,
                                            layoutId: `ZzXOQCxOc`,
                                            style: {
                                              "--extracted-r6o4lv": `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                                              "--framer-paragraph-spacing": `0px`,
                                            },
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          _(E.div, {
                                            className: `framer-1vt7wrr`,
                                            "data-framer-name": `Sitemap Link`,
                                            layoutDependency: T,
                                            layoutId: `Fz1fdztz1`,
                                            children: [
                                              m(U, {
                                                links: [
                                                  {
                                                    href: {
                                                      hash: `:AtG4OBXlC`,
                                                      webPageId: `augiA20Il`,
                                                    },
                                                    implicitPathVariables: void 0,
                                                  },
                                                  {
                                                    href: {
                                                      hash: `:AtG4OBXlC`,
                                                      webPageId: `augiA20Il`,
                                                    },
                                                    implicitPathVariables: void 0,
                                                  },
                                                  {
                                                    href: {
                                                      hash: `:AtG4OBXlC`,
                                                      webPageId: `augiA20Il`,
                                                    },
                                                    implicitPathVariables: void 0,
                                                  },
                                                ],
                                                children: (e) =>
                                                  m(B, {
                                                    height: 21,
                                                    width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                    y:
                                                      (l?.y || 0) +
                                                      60 +
                                                      (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                        0 +
                                                        0) +
                                                      0 +
                                                      0 +
                                                      0 +
                                                      0 +
                                                      4 +
                                                      0 +
                                                      0 +
                                                      111 +
                                                      0 +
                                                      0,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: {
                                                          width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                          y:
                                                            (l?.y || 0) +
                                                            40 +
                                                            (((l?.height || 829.5) - 80 - 1143) /
                                                              2 +
                                                              0 +
                                                              0) +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            554 +
                                                            0 +
                                                            4 +
                                                            0 +
                                                            0 +
                                                            111 +
                                                            0 +
                                                            0,
                                                        },
                                                        Iyv6JmxOW: {
                                                          width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                          y:
                                                            (l?.y || 0) +
                                                            40 +
                                                            (((l?.height || 632) - 80 - 887) / 2 +
                                                              0 +
                                                              0) +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            4 +
                                                            0 +
                                                            0 +
                                                            111 +
                                                            0 +
                                                            0,
                                                        },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                    children: m(A, {
                                                      className: `framer-1k61gh1-container`,
                                                      layoutDependency: T,
                                                      layoutId: `SpX9uo8Xp-container`,
                                                      nodeId: `SpX9uo8Xp`,
                                                      rendersWithMotion: !0,
                                                      scopeId: `W1mhjtYGv`,
                                                      children: m(W, {
                                                        a5Btnncwg: !0,
                                                        height: `100%`,
                                                        id: `SpX9uo8Xp`,
                                                        JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                        jX05T5GOW: e[0],
                                                        layoutId: `SpX9uo8Xp`,
                                                        s1fOEiD73: `Who we serve`,
                                                        style: { width: `100%` },
                                                        TKjnkSuto: !1,
                                                        variant: Q(`hNTETNxqu`),
                                                        width: `100%`,
                                                        ...Z(
                                                          {
                                                            eDOudOJR1: { jX05T5GOW: e[2] },
                                                            Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                          },
                                                          v,
                                                          x
                                                        ),
                                                      }),
                                                    }),
                                                  }),
                                              }),
                                              m(U, {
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
                                                  m(B, {
                                                    height: 21,
                                                    width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                    y:
                                                      (l?.y || 0) +
                                                      60 +
                                                      (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                        0 +
                                                        0) +
                                                      0 +
                                                      0 +
                                                      0 +
                                                      0 +
                                                      4 +
                                                      0 +
                                                      0 +
                                                      111 +
                                                      0 +
                                                      29,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: {
                                                          width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                          y:
                                                            (l?.y || 0) +
                                                            40 +
                                                            (((l?.height || 829.5) - 80 - 1143) /
                                                              2 +
                                                              0 +
                                                              0) +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            554 +
                                                            0 +
                                                            4 +
                                                            0 +
                                                            0 +
                                                            111 +
                                                            0 +
                                                            29,
                                                        },
                                                        Iyv6JmxOW: {
                                                          width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                          y:
                                                            (l?.y || 0) +
                                                            40 +
                                                            (((l?.height || 632) - 80 - 887) / 2 +
                                                              0 +
                                                              0) +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            4 +
                                                            0 +
                                                            0 +
                                                            111 +
                                                            0 +
                                                            29,
                                                        },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                    children: m(A, {
                                                      className: `framer-fv1645-container`,
                                                      layoutDependency: T,
                                                      layoutId: `nn51Gdg9C-container`,
                                                      nodeId: `nn51Gdg9C`,
                                                      rendersWithMotion: !0,
                                                      scopeId: `W1mhjtYGv`,
                                                      children: m(W, {
                                                        a5Btnncwg: !0,
                                                        height: `100%`,
                                                        id: `nn51Gdg9C`,
                                                        JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                        jX05T5GOW: e[0],
                                                        layoutId: `nn51Gdg9C`,
                                                        s1fOEiD73: `Customer Stories`,
                                                        style: { width: `100%` },
                                                        TKjnkSuto: !0,
                                                        variant: Q(`hNTETNxqu`),
                                                        width: `100%`,
                                                        ...Z(
                                                          {
                                                            eDOudOJR1: { jX05T5GOW: e[2] },
                                                            Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                          },
                                                          v,
                                                          x
                                                        ),
                                                      }),
                                                    }),
                                                  }),
                                              }),
                                              m(U, {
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
                                                  m(B, {
                                                    height: 21,
                                                    width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 80px) / 2, 1px) - 20px) / 2, 1px)`,
                                                    y:
                                                      (l?.y || 0) +
                                                      60 +
                                                      (((l?.height || 802.5) - 120 - 1051) / 2 +
                                                        0 +
                                                        0) +
                                                      0 +
                                                      0 +
                                                      0 +
                                                      0 +
                                                      4 +
                                                      0 +
                                                      0 +
                                                      111 +
                                                      0 +
                                                      58,
                                                    ...Z(
                                                      {
                                                        eDOudOJR1: {
                                                          width: `max((min(${l?.width || `100vw`} * 0.9, 1200px) - 20px) / 2, 1px)`,
                                                          y:
                                                            (l?.y || 0) +
                                                            40 +
                                                            (((l?.height || 829.5) - 80 - 1143) /
                                                              2 +
                                                              0 +
                                                              0) +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            554 +
                                                            0 +
                                                            4 +
                                                            0 +
                                                            0 +
                                                            111 +
                                                            0 +
                                                            58,
                                                        },
                                                        Iyv6JmxOW: {
                                                          width: `max((max((min(${l?.width || `100vw`} * 0.9, 1200px) - 40px) / 2, 1px) - 20px) / 2, 1px)`,
                                                          y:
                                                            (l?.y || 0) +
                                                            40 +
                                                            (((l?.height || 632) - 80 - 887) / 2 +
                                                              0 +
                                                              0) +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            4 +
                                                            0 +
                                                            0 +
                                                            111 +
                                                            0 +
                                                            58,
                                                        },
                                                      },
                                                      v,
                                                      x
                                                    ),
                                                    children: m(A, {
                                                      className: `framer-55mjq1-container`,
                                                      layoutDependency: T,
                                                      layoutId: `QBKWj9t_M-container`,
                                                      nodeId: `QBKWj9t_M`,
                                                      rendersWithMotion: !0,
                                                      scopeId: `W1mhjtYGv`,
                                                      children: m(W, {
                                                        a5Btnncwg: !0,
                                                        height: `100%`,
                                                        id: `QBKWj9t_M`,
                                                        JNq8Lz89A: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                                        jX05T5GOW: e[0],
                                                        layoutId: `QBKWj9t_M`,
                                                        s1fOEiD73: `Contact us`,
                                                        style: { width: `100%` },
                                                        TKjnkSuto: !0,
                                                        variant: Q(`hNTETNxqu`),
                                                        width: `100%`,
                                                        ...Z(
                                                          {
                                                            eDOudOJR1: { jX05T5GOW: e[2] },
                                                            Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                          },
                                                          v,
                                                          x
                                                        ),
                                                      }),
                                                    }),
                                                  }),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      _(E.div, {
                                        className: `framer-vgb53r`,
                                        "data-framer-name": `Socials Group`,
                                        layoutDependency: T,
                                        layoutId: `baeK3taSl`,
                                        children: [
                                          m(B, {
                                            height: 22,
                                            width: `21px`,
                                            y:
                                              (l?.y || 0) +
                                              60 +
                                              (((l?.height || 802.5) - 120 - 1051) / 2 + 0 + 0) +
                                              0 +
                                              0 +
                                              0 +
                                              0 +
                                              4 +
                                              255 +
                                              0,
                                            ...Z(
                                              {
                                                eDOudOJR1: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                      0 +
                                                      0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    554 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                                Iyv6JmxOW: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 632) - 80 - 887) / 2 + 0 + 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                              },
                                              v,
                                              x
                                            ),
                                            children: m(A, {
                                              className: `framer-6a0odg-container`,
                                              layoutDependency: T,
                                              layoutId: `uWnk1QX8n-container`,
                                              nodeId: `uWnk1QX8n`,
                                              rendersWithMotion: !0,
                                              scopeId: `W1mhjtYGv`,
                                              children: m(X, {
                                                height: `100%`,
                                                id: `uWnk1QX8n`,
                                                layoutId: `uWnk1QX8n`,
                                                Pm1CJSVZz: Yn(
                                                  {
                                                    pixelHeight: 1280,
                                                    pixelWidth: 1280,
                                                    src: `../../assets/images/lawigig2svht8xqAVTd0dm6Z2XY.png?width=1280&height=1280`,
                                                    srcSet: `../../assets/images/lawigig2svht8xqAVTd0dm6Z2XY.png 512w,../../assets/images/lawigig2svht8xqAVTd0dm6Z2XY.png?scale-down-to=1024&width=1280&height=1280 1024w,../../assets/images/lawigig2svht8xqAVTd0dm6Z2XY.png?width=1280&height=1280 1280w`,
                                                  },
                                                  ``
                                                ),
                                                style: { height: `100%`, width: `100%` },
                                                tr7SOcSre: `https://www.instagram.com/`,
                                                width: `100%`,
                                                XZBoUev8L: `Visit us on Instagram`,
                                              }),
                                            }),
                                          }),
                                          m(B, {
                                            height: 22,
                                            width: `21px`,
                                            y:
                                              (l?.y || 0) +
                                              60 +
                                              (((l?.height || 802.5) - 120 - 1051) / 2 + 0 + 0) +
                                              0 +
                                              0 +
                                              0 +
                                              0 +
                                              4 +
                                              255 +
                                              0,
                                            ...Z(
                                              {
                                                eDOudOJR1: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                      0 +
                                                      0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    554 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                                Iyv6JmxOW: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 632) - 80 - 887) / 2 + 0 + 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                              },
                                              v,
                                              x
                                            ),
                                            children: m(A, {
                                              className: `framer-kx0jnu-container`,
                                              layoutDependency: T,
                                              layoutId: `SnQjzyH5d-container`,
                                              nodeId: `SnQjzyH5d`,
                                              rendersWithMotion: !0,
                                              scopeId: `W1mhjtYGv`,
                                              children: m(X, {
                                                height: `100%`,
                                                id: `SnQjzyH5d`,
                                                layoutId: `SnQjzyH5d`,
                                                Pm1CJSVZz: Yn(
                                                  {
                                                    pixelHeight: 1280,
                                                    pixelWidth: 1280,
                                                    src: `../../assets/images/ekn77l6PEu99NPaYbN4J7Xhhfk4.png?width=1280&height=1280`,
                                                    srcSet: `../../assets/images/ekn77l6PEu99NPaYbN4J7Xhhfk4.png 512w,../../assets/images/ekn77l6PEu99NPaYbN4J7Xhhfk4.png?scale-down-to=1024&width=1280&height=1280 1024w,../../assets/images/ekn77l6PEu99NPaYbN4J7Xhhfk4.png?width=1280&height=1280 1280w`,
                                                  },
                                                  ``
                                                ),
                                                style: { height: `100%`, width: `100%` },
                                                tr7SOcSre: `https://www.linkedin.com/`,
                                                width: `100%`,
                                                XZBoUev8L: `Visit us on LinkedIn`,
                                              }),
                                            }),
                                          }),
                                          m(B, {
                                            height: 22,
                                            width: `21px`,
                                            y:
                                              (l?.y || 0) +
                                              60 +
                                              (((l?.height || 802.5) - 120 - 1051) / 2 + 0 + 0) +
                                              0 +
                                              0 +
                                              0 +
                                              0 +
                                              4 +
                                              255 +
                                              0,
                                            ...Z(
                                              {
                                                eDOudOJR1: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                      0 +
                                                      0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    554 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                                Iyv6JmxOW: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 632) - 80 - 887) / 2 + 0 + 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                              },
                                              v,
                                              x
                                            ),
                                            children: m(A, {
                                              className: `framer-1gc6lny-container`,
                                              layoutDependency: T,
                                              layoutId: `l40YXKvjG-container`,
                                              nodeId: `l40YXKvjG`,
                                              rendersWithMotion: !0,
                                              scopeId: `W1mhjtYGv`,
                                              children: m(X, {
                                                height: `100%`,
                                                id: `l40YXKvjG`,
                                                layoutId: `l40YXKvjG`,
                                                style: { height: `100%`, width: `100%` },
                                                tr7SOcSre: `https://www.facebook.com/`,
                                                width: `100%`,
                                                XZBoUev8L: `Visit us on Facebook`,
                                              }),
                                            }),
                                          }),
                                          m(B, {
                                            height: 22,
                                            width: `21px`,
                                            y:
                                              (l?.y || 0) +
                                              60 +
                                              (((l?.height || 802.5) - 120 - 1051) / 2 + 0 + 0) +
                                              0 +
                                              0 +
                                              0 +
                                              0 +
                                              4 +
                                              255 +
                                              0,
                                            ...Z(
                                              {
                                                eDOudOJR1: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                      0 +
                                                      0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    554 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                                Iyv6JmxOW: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 632) - 80 - 887) / 2 + 0 + 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4 +
                                                    255 +
                                                    0,
                                                },
                                              },
                                              v,
                                              x
                                            ),
                                            children: m(A, {
                                              className: `framer-heajdb-container`,
                                              layoutDependency: T,
                                              layoutId: `ck32JxMla-container`,
                                              nodeId: `ck32JxMla`,
                                              rendersWithMotion: !0,
                                              scopeId: `W1mhjtYGv`,
                                              children: m(X, {
                                                height: `100%`,
                                                id: `ck32JxMla`,
                                                layoutId: `ck32JxMla`,
                                                Pm1CJSVZz: Yn(
                                                  {
                                                    pixelHeight: 1175,
                                                    pixelWidth: 1149,
                                                    src: `../../assets/images/dbhFXxC2grvCHmbibjOHxxiULg.png?width=1149&height=1175`,
                                                    srcSet: `../../assets/images/dbhFXxC2grvCHmbibjOHxxiULg.png 1001w,../../assets/images/dbhFXxC2grvCHmbibjOHxxiULg.png?width=1149&height=1175 1149w`,
                                                  },
                                                  ``
                                                ),
                                                style: { height: `100%`, width: `100%` },
                                                tr7SOcSre: `https://x.com/`,
                                                width: `100%`,
                                                XZBoUev8L: `Visit us on X`,
                                              }),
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
                          _(E.div, {
                            className: `framer-1629gav`,
                            "data-framer-name": `Bottom`,
                            layoutDependency: T,
                            layoutId: `CqhsPnQju`,
                            children: [
                              m(Ee, {
                                background: {
                                  alt: `Payflow logo`,
                                  fit: `fill`,
                                  intrinsicHeight: 306,
                                  intrinsicWidth: 1083,
                                  loading: I(
                                    (l?.y || 0) +
                                      60 +
                                      (((l?.height || 802.5) - 120 - 1051) / 2 + 0 + 0) +
                                      0 +
                                      642 +
                                      0 +
                                      0
                                  ),
                                  pixelHeight: 306,
                                  pixelWidth: 1083,
                                  sizes: `min(${l?.width || `100vw`} * 0.9, 1200px)`,
                                  src: `../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png`,
                                  srcSet: `../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png?scale-down-to=512&width=1083&height=306 512w,../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png?scale-down-to=1024&width=1083&height=306 1024w,../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png 1083w`,
                                },
                                className: `framer-1pzkixx`,
                                "data-framer-name": `Logo`,
                                fitImageDimension: `height`,
                                layoutDependency: T,
                                layoutId: `ZuwoIZONk`,
                                style: {
                                  mask: `linear-gradient(0deg, rgba(0,0,0,0) -9%, rgba(0,0,0,1) 79%) add`,
                                  opacity: 0.05,
                                  WebkitMask: `linear-gradient(0deg, rgba(0,0,0,0) -9%, rgba(0,0,0,1) 79%) add`,
                                },
                                ...Z(
                                  {
                                    eDOudOJR1: {
                                      background: {
                                        alt: `Payflow`,
                                        fit: `fill`,
                                        intrinsicHeight: 306,
                                        intrinsicWidth: 1083,
                                        loading: I(
                                          (l?.y || 0) +
                                            40 +
                                            (((l?.height || 829.5) - 80 - 1143) / 2 + 0 + 0) +
                                            0 +
                                            915 +
                                            0 +
                                            0
                                        ),
                                        pixelHeight: 306,
                                        pixelWidth: 1083,
                                        sizes: `min(${l?.width || `100vw`} * 0.9, 1200px)`,
                                        src: `../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png`,
                                        srcSet: `../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png?scale-down-to=512&width=1083&height=306 512w,../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png?scale-down-to=1024&width=1083&height=306 1024w,../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png 1083w`,
                                      },
                                    },
                                    Iyv6JmxOW: {
                                      background: {
                                        alt: `Payflow`,
                                        fit: `fill`,
                                        intrinsicHeight: 306,
                                        intrinsicWidth: 1083,
                                        loading: I(
                                          (l?.y || 0) +
                                            40 +
                                            (((l?.height || 632) - 80 - 887) / 2 + 0 + 0) +
                                            0 +
                                            594 +
                                            0 +
                                            0
                                        ),
                                        pixelHeight: 306,
                                        pixelWidth: 1083,
                                        sizes: `min(${l?.width || `100vw`} * 0.9, 1200px)`,
                                        src: `../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png`,
                                        srcSet: `../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png?scale-down-to=512&width=1083&height=306 512w,../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png?scale-down-to=1024&width=1083&height=306 1024w,../../assets/images/Ebg2KimkEnPdZmzFe8ZCbvRoi5I.png 1083w`,
                                      },
                                    },
                                  },
                                  v,
                                  x
                                ),
                              }),
                              _(E.div, {
                                className: `framer-ukc1iu`,
                                "data-framer-name": `Legal Wrapper`,
                                layoutDependency: T,
                                layoutId: `lztC61TwL`,
                                children: [
                                  m(F, {
                                    __fromCanvasComponent: !0,
                                    children: m(a, {
                                      children: m(E.p, {
                                        className: `framer-styles-preset-lrgpxh`,
                                        "data-styles-preset": `YYZDoACtF`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)))`,
                                        },
                                        children: `© 2026 Payflow | All Rights Reserved`,
                                      }),
                                    }),
                                    className: `framer-40mtz8`,
                                    "data-framer-name": `Left `,
                                    fonts: [`Inter`],
                                    layoutDependency: T,
                                    layoutId: `kYdZAvq4n`,
                                    style: {
                                      "--extracted-r6o4lv": `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                                      "--framer-paragraph-spacing": `0px`,
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                    ...Z(
                                      {
                                        eDOudOJR1: {
                                          children: m(a, {
                                            children: m(E.p, {
                                              className: `framer-styles-preset-lrgpxh`,
                                              "data-styles-preset": `YYZDoACtF`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-alignment": `center`,
                                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)))`,
                                              },
                                              children: `© 2026 Payflow | All Rights Reserved`,
                                            }),
                                          }),
                                        },
                                      },
                                      v,
                                      x
                                    ),
                                  }),
                                  _(E.div, {
                                    className: `framer-1ivjyuz`,
                                    "data-framer-name": `Right`,
                                    layoutDependency: T,
                                    layoutId: `Wvx4l9Csq`,
                                    children: [
                                      m(U, {
                                        links: [
                                          {
                                            href: {
                                              pathVariables: { P7Hp_CNyK: `terms-of-service` },
                                              unresolvedPathSlugs: {
                                                P7Hp_CNyK: {
                                                  collectionId: `Xq_Tll98w`,
                                                  collectionItemId: `kWtgUNadO`,
                                                },
                                              },
                                              webPageId: `GS5aX9BAA`,
                                            },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: {
                                              pathVariables: { P7Hp_CNyK: `terms-of-service` },
                                              unresolvedPathSlugs: {
                                                P7Hp_CNyK: {
                                                  collectionId: `Xq_Tll98w`,
                                                  collectionItemId: `kWtgUNadO`,
                                                },
                                              },
                                              webPageId: `GS5aX9BAA`,
                                            },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: {
                                              pathVariables: { P7Hp_CNyK: `terms-of-service` },
                                              unresolvedPathSlugs: {
                                                P7Hp_CNyK: {
                                                  collectionId: `Xq_Tll98w`,
                                                  collectionItemId: `kWtgUNadO`,
                                                },
                                              },
                                              webPageId: `GS5aX9BAA`,
                                            },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          m(B, {
                                            height: 21,
                                            y:
                                              (l?.y || 0) +
                                              60 +
                                              (((l?.height || 802.5) - 120 - 1051) / 2 + 0 + 0) +
                                              0 +
                                              642 +
                                              0 +
                                              305 +
                                              41.5 +
                                              0,
                                            ...Z(
                                              {
                                                eDOudOJR1: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                      0 +
                                                      0) +
                                                    0 +
                                                    915 +
                                                    0 +
                                                    95 +
                                                    0 +
                                                    112 +
                                                    0,
                                                },
                                                Iyv6JmxOW: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 632) - 80 - 887) / 2 + 0 + 0) +
                                                    0 +
                                                    594 +
                                                    0 +
                                                    189 +
                                                    41.5 +
                                                    0,
                                                },
                                              },
                                              v,
                                              x
                                            ),
                                            children: m(A, {
                                              className: `framer-1ef4gat-container`,
                                              layoutDependency: T,
                                              layoutId: `zXBzJ6Fqv-container`,
                                              nodeId: `zXBzJ6Fqv`,
                                              rendersWithMotion: !0,
                                              scopeId: `W1mhjtYGv`,
                                              children: m(W, {
                                                a5Btnncwg: !0,
                                                height: `100%`,
                                                id: `zXBzJ6Fqv`,
                                                JNq8Lz89A: `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                                                jX05T5GOW: e[0],
                                                layoutId: `zXBzJ6Fqv`,
                                                s1fOEiD73: `Terms of Service`,
                                                TKjnkSuto: !0,
                                                variant: Q(`W2298b8ux`),
                                                width: `100%`,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: { jX05T5GOW: e[2] },
                                                    Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                  },
                                                  v,
                                                  x
                                                ),
                                              }),
                                            }),
                                          }),
                                      }),
                                      m(U, {
                                        links: [
                                          {
                                            href: {
                                              pathVariables: { P7Hp_CNyK: `privacy-policy` },
                                              unresolvedPathSlugs: {
                                                P7Hp_CNyK: {
                                                  collectionId: `Xq_Tll98w`,
                                                  collectionItemId: `hvMX9IMKg`,
                                                },
                                              },
                                              webPageId: `GS5aX9BAA`,
                                            },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: {
                                              pathVariables: { P7Hp_CNyK: `privacy-policy` },
                                              unresolvedPathSlugs: {
                                                P7Hp_CNyK: {
                                                  collectionId: `Xq_Tll98w`,
                                                  collectionItemId: `hvMX9IMKg`,
                                                },
                                              },
                                              webPageId: `GS5aX9BAA`,
                                            },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: {
                                              pathVariables: { P7Hp_CNyK: `privacy-policy` },
                                              unresolvedPathSlugs: {
                                                P7Hp_CNyK: {
                                                  collectionId: `Xq_Tll98w`,
                                                  collectionItemId: `hvMX9IMKg`,
                                                },
                                              },
                                              webPageId: `GS5aX9BAA`,
                                            },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          m(B, {
                                            height: 21,
                                            y:
                                              (l?.y || 0) +
                                              60 +
                                              (((l?.height || 802.5) - 120 - 1051) / 2 + 0 + 0) +
                                              0 +
                                              642 +
                                              0 +
                                              305 +
                                              41.5 +
                                              0,
                                            ...Z(
                                              {
                                                eDOudOJR1: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 829.5) - 80 - 1143) / 2 +
                                                      0 +
                                                      0) +
                                                    0 +
                                                    915 +
                                                    0 +
                                                    95 +
                                                    0 +
                                                    112 +
                                                    0,
                                                },
                                                Iyv6JmxOW: {
                                                  y:
                                                    (l?.y || 0) +
                                                    40 +
                                                    (((l?.height || 632) - 80 - 887) / 2 + 0 + 0) +
                                                    0 +
                                                    594 +
                                                    0 +
                                                    189 +
                                                    41.5 +
                                                    0,
                                                },
                                              },
                                              v,
                                              x
                                            ),
                                            children: m(A, {
                                              className: `framer-a7edyw-container`,
                                              layoutDependency: T,
                                              layoutId: `nPWIti4nI-container`,
                                              nodeId: `nPWIti4nI`,
                                              rendersWithMotion: !0,
                                              scopeId: `W1mhjtYGv`,
                                              children: m(W, {
                                                a5Btnncwg: !0,
                                                height: `100%`,
                                                id: `nPWIti4nI`,
                                                JNq8Lz89A: `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                                                jX05T5GOW: e[0],
                                                layoutId: `nPWIti4nI`,
                                                s1fOEiD73: `Privacy Policy`,
                                                TKjnkSuto: !0,
                                                variant: Q(`W2298b8ux`),
                                                width: `100%`,
                                                ...Z(
                                                  {
                                                    eDOudOJR1: { jX05T5GOW: e[2] },
                                                    Iyv6JmxOW: { jX05T5GOW: e[1] },
                                                  },
                                                  v,
                                                  x
                                                ),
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
                        ],
                      }),
                      m(Ee, {
                        background: {
                          alt: `Grid of tiny white squares.`,
                          backgroundSize: 1.3,
                          fit: `tile`,
                          intrinsicHeight: 800,
                          intrinsicWidth: 800,
                          loading: I((l?.y || 0) + 0),
                          pixelHeight: 1200,
                          pixelWidth: 1200,
                          positionX: `left`,
                          positionY: `top`,
                          sizes: l?.width || `100vw`,
                          src: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png`,
                          srcSet: `../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=512&width=1200&height=1200 512w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png?scale-down-to=1024&width=1200&height=1200 1024w,../../assets/images/Jmgrh5qRTxPjX33edcBsgY4lJA.png 1200w`,
                        },
                        className: `framer-14wkw03`,
                        "data-framer-name": `BG Pattern`,
                        layoutDependency: T,
                        layoutId: `QSr0wOl9N`,
                        style: {
                          mask: `linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0) 76%) add`,
                          WebkitMask: `linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0) 76%) add`,
                        },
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
          `.framer-O9IKe.framer-1c61vre, .framer-O9IKe .framer-1c61vre { display: block; }`,
          `.framer-O9IKe.framer-tt4wrd { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 100px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 60px 0px 60px 0px; position: relative; width: 1200px; }`,
          `.framer-O9IKe .framer-j2ppr2 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 120px; height: min-content; justify-content: center; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 90%; z-index: 1; }`,
          `.framer-O9IKe .framer-1iob94y { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px 80px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-55zv8g { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-O9IKe .framer-1aa9o3l { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-19a980p, .framer-O9IKe .framer-d7223u, .framer-O9IKe .framer-q2klhj { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-O9IKe .framer-1oafqmb { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 85%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-O9IKe .framer-ipbqjk { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-1jwzm2i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-wcd13b { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
          `.framer-O9IKe .framer-13h0u0e { --framer-input-focused-border-color: #0099ff; --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 1px; --framer-input-font-family: "Inter Display"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 16px; --framer-input-font-weight: 400; --framer-input-padding: 8px 8px 8px 16px; flex: none; height: 44px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-rnlw66-container { flex: 0.3 0 0px; height: auto; position: relative; width: 1px; }`,
          `.framer-O9IKe .framer-jo4d6k { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-xidhzn { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 24px); position: relative; width: 24px; }`,
          `.framer-O9IKe .framer-dwauv1 { -webkit-user-select: none; flex: 1 0 0px; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
          `.framer-O9IKe .framer-13arepk { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
          `.framer-O9IKe .framer-1io6dl3 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 4px 0px 0px 0px; position: relative; width: 1px; }`,
          `.framer-O9IKe .framer-v008g7, .framer-O9IKe .framer-1vt7wrr { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-1a1gr7q-container, .framer-O9IKe .framer-12tz0t3-container, .framer-O9IKe .framer-1co8gj5-container, .framer-O9IKe .framer-f3m244-container, .framer-O9IKe .framer-ztb7om-container, .framer-O9IKe .framer-1c4rujn-container, .framer-O9IKe .framer-1k61gh1-container, .framer-O9IKe .framer-fv1645-container, .framer-O9IKe .framer-55mjq1-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-j5zxa8 { align-content: flex-start; align-items: flex-start; align-self: stretch; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: auto; justify-content: space-between; overflow: visible; padding: 4px 0px 0px 0px; position: relative; width: 1px; }`,
          `.framer-O9IKe .framer-1svvxz6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-vgb53r { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-O9IKe .framer-6a0odg-container, .framer-O9IKe .framer-kx0jnu-container, .framer-O9IKe .framer-1gc6lny-container, .framer-O9IKe .framer-heajdb-container { flex: none; height: 22px; position: relative; width: 21px; }`,
          `.framer-O9IKe .framer-1629gav { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-O9IKe .framer-1pzkixx { flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); }`,
          `.framer-O9IKe .framer-ukc1iu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 0; }`,
          `.framer-O9IKe .framer-40mtz8 { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
          `.framer-O9IKe .framer-1ivjyuz { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-O9IKe .framer-1ef4gat-container, .framer-O9IKe .framer-a7edyw-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-O9IKe .framer-14wkw03 { flex: none; height: 100%; left: 0px; overflow: visible; position: absolute; top: 0px; width: 100%; z-index: 0; }`,
          `.framer-O9IKe.framer-v-1j247f3.framer-tt4wrd { padding: 40px 0px 40px 0px; width: 744px; }`,
          `.framer-O9IKe.framer-v-1j247f3 .framer-j2ppr2, .framer-O9IKe.framer-v-4sy43w .framer-j2ppr2 { gap: 80px; }`,
          `.framer-O9IKe.framer-v-1j247f3 .framer-1iob94y { gap: 0px 40px; }`,
          `.framer-O9IKe.framer-v-1j247f3 .framer-55zv8g { padding: 20px; }`,
          `.framer-O9IKe.framer-v-1j247f3 .framer-1oafqmb { width: 90%; }`,
          `.framer-O9IKe.framer-v-1j247f3 .framer-13arepk { overflow: visible; }`,
          `.framer-O9IKe.framer-v-4sy43w.framer-tt4wrd { padding: 40px 0px 40px 0px; width: 375px; }`,
          `.framer-O9IKe.framer-v-4sy43w .framer-1iob94y { flex-direction: column; gap: 40px; }`,
          `.framer-O9IKe.framer-v-4sy43w .framer-55zv8g { flex: none; padding: 20px; width: 100%; }`,
          `.framer-O9IKe.framer-v-4sy43w .framer-13arepk, .framer-O9IKe.framer-v-4sy43w .framer-40mtz8 { flex: none; width: 100%; }`,
          `.framer-O9IKe.framer-v-4sy43w .framer-ukc1iu { flex-direction: column; gap: 8px 40px; justify-content: center; }`,
          `.framer-O9IKe.framer-v-4sy43w .framer-1ivjyuz { flex: none; justify-content: center; width: 100%; }`,
          ...rt,
          ...ft,
          ...vt,
          ...on,
          ...Ue,
          ...it,
        ],
        `framer-O9IKe`
      )),
      ($.displayName = `Footer Section`),
      ($.defaultProps = { height: 802.5, width: 1200 }),
      k($, {
        variant: {
          options: [`iDJpK4AM_`, `Iyv6JmxOW`, `eDOudOJR1`],
          optionTitles: [`Desktop`, `Tablet`, `Tablet`],
          title: `Variant`,
          type: H.Enum,
        },
      }),
      V(
        $,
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
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/2uIBiALfCHVpWbHqRMZutfT7giU.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/Zwfz6xbVe5pmcWRJRgBDHnMkOkI.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/U9LaDDmbRhzX3sB8g8glTy5feTE.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/tVew2LzXJ1t7QfxP1gdTIdj2o0g.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/DF7bjCRmStYPqSb945lAlMfCCVQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/bHYNJqzTyl2lqvmMiRRS6Y16Es.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/vebZUMjGyKkYsfcY73iwWTzLNag.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Ln,
          ...Rn,
          ...zn,
          ...M(at),
          ...M(pt),
          ...M(bt),
          ...M(an),
          ...M(Ge),
          ...M(ot),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => (t.locale, Promise.allSettled([j(Y, {}, t), j(W, {}, t), j(X, {}, t)])),
      }));
  }),
  nr,
  rr,
  ir,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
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
  xr,
  Sr,
  Cr = e(() => {
    (y(),
      N(),
      O(),
      r(),
      Je(),
      rn(),
      tr(),
      (nr = L(J)),
      (rr = Se(J)),
      (ir = L($)),
      (ar = L(Ye)),
      (or = {
        Jt9iJnqFm: `(min-width: 1200px)`,
        MGw_pjlTM: `(min-width: 744px) and (max-width: 1199.98px)`,
        XVtW4rnHQ: `(max-width: 743.98px)`,
      }),
      (sr = `framer-qOIiz`),
      (cr = {
        Jt9iJnqFm: `framer-v-wuk640`,
        MGw_pjlTM: `framer-v-1kn4ebi`,
        XVtW4rnHQ: `framer-v-aj0n9o`,
      }),
      (lr = (e, t) => `translateX(-50%) ${t}`),
      (ur = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (dr = { XVtW4rnHQ: [`.framer-qOIiz .framer-1xdt8uv-container { left: 50%; top: 0px; }`] }),
      (fr = Object.keys(dr)),
      (pr = { XVtW4rnHQ: `.framer-aj0n9o-override` }),
      (mr = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-qOIiz.framer-14np47r, .framer-qOIiz .framer-14np47r { display: block; }`,
        `.framer-qOIiz.framer-wuk640 { align-content: center; align-items: center; background-color: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, #fbfcf8); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-qOIiz .framer-1xdt8uv-container { flex: none; height: auto; left: 50%; order: -1000; position: var(--framer-canvas-fixed-position, fixed); top: 20px; width: 100%; z-index: 10; }`,
        `.framer-qOIiz .framer-zwho13 { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-qOIiz .framer-1al95a1-container { flex: none; height: auto; order: 1002; position: relative; width: 100%; z-index: 1; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
      ]),
      (hr = {
        Jt9iJnqFm: `(min-width: 1200px)`,
        MGw_pjlTM: `(min-width: 744px) and (max-width: 1199.98px)`,
        XVtW4rnHQ: `(max-width: 743.98px)`,
      }),
      (gr = { Desktop: `Jt9iJnqFm`, Mobile: `XVtW4rnHQ`, Tablet: `MGw_pjlTM` }),
      (_r = ({ value: e }) =>
        ve()
          ? null
          : m(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
      (vr = ({ height: e, id: t, scrollSection: n, width: r, ...i }) => ({
        ...i,
        PjED9Tv3i: n ?? i.PjED9Tv3i,
        variant: gr[i.variant] ?? i.variant ?? `Jt9iJnqFm`,
      })),
      (yr = {
        alignment: `center`,
        component: Ye,
        offset: { x: 0, y: 0 },
        placement: `bottom`,
        transition: { damping: 50, delay: 0, mass: 1, stiffness: 400, type: `spring` },
        variant: `LBH0SfEXQ`,
      }),
      (br = d(function (e, n) {
        let r = t(null),
          i = n ?? r,
          a = p(),
          { activeLocale: o, setLocale: s } = z(),
          {
            style: c,
            className: l,
            layoutId: u,
            variant: d,
            PjED9Tv3i: f,
            children: h,
            ...g
          } = vr(e),
          [v, ee] = ge(d, or, !1),
          y = P(sr);
        return (
          Pe({ "2b3v6y": yr }),
          m(_e.Provider, {
            value: {
              activeVariantId: v,
              humanReadableVariantMap: gr,
              isLayoutTemplate: !0,
              primaryVariantId: `Jt9iJnqFm`,
              variantClassNames: cr,
            },
            children: _(re, {
              id: u ?? a,
              children: [
                m(_r, {
                  value: `:root body { background: var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)); }`,
                }),
                _(E.div, {
                  ...g,
                  className: P(y, `framer-wuk640`, l),
                  "data-framer-cursor": `2b3v6y`,
                  "data-layout-template": !0,
                  ref: i,
                  style: { ...c },
                  children: [
                    m(Le, {
                      breakpoint: v,
                      overrides: { XVtW4rnHQ: { y: 0 } },
                      children: m(B, {
                        height: 49,
                        width: `100vw`,
                        y: 20,
                        children: m(pe, {
                          className: `framer-1xdt8uv-container`,
                          "data-framer-layout-hint-center-x": !0,
                          layoutScroll: !0,
                          nodeId: `QfCSBElTb`,
                          rendersWithMotion: !0,
                          scopeId: `cZ5z_18jv`,
                          transformTemplate: lr,
                          children: m(Le, {
                            breakpoint: v,
                            overrides: {
                              XVtW4rnHQ: {
                                __framer__targets: [{ ref: f, target: `lVzoifcOr` }],
                                variant: ur(`NLLit03yz`),
                              },
                            },
                            children: m(rr, {
                              __framer__animateOnce: !1,
                              __framer__targets: [{ ref: f, target: `EHbBFzbCd` }],
                              __framer__threshold: 0,
                              __framer__variantAppearEffectEnabled: !0,
                              height: `100%`,
                              id: `QfCSBElTb`,
                              layoutId: `QfCSBElTb`,
                              style: { width: `100%` },
                              variant: ur(`WZhVBFd7y`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                    h,
                    m(`div`, { className: `framer-zwho13` }),
                    m(B, {
                      height: 778,
                      width: `100vw`,
                      y: 1e3,
                      children: m(pe, {
                        className: `framer-1al95a1-container`,
                        "data-framer-name": `footer`,
                        name: `footer`,
                        nodeId: `x3oHX5NoT`,
                        scopeId: `cZ5z_18jv`,
                        children: m(Le, {
                          breakpoint: v,
                          overrides: {
                            MGw_pjlTM: { variant: ur(`Iyv6JmxOW`) },
                            XVtW4rnHQ: { variant: ur(`eDOudOJR1`) },
                          },
                          children: m($, {
                            height: `100%`,
                            id: `x3oHX5NoT`,
                            layoutId: `x3oHX5NoT`,
                            name: `footer`,
                            style: { width: `100%` },
                            variant: ur(`iDJpK4AM_`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                  ],
                }),
                m(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (xr = (e) =>
        e === ae.canvas || e === ae.export
          ? [
              ...mr,
              ...fr.flatMap((e) => {
                let t = pr[e];
                return dr[e].map((e) => `${t} {${e}}`);
              }),
            ]
          : [...mr, ...fr.map((e) => `@media ${hr[e]} { ${dr[e].join(` `)} }`)]),
      (Sr = de(br, xr, `framer-qOIiz`)),
      (Sr.displayName = `Template`),
      (Sr.defaultProps = { height: 2e3, width: 1200 }),
      k(Sr, { PjED9Tv3i: { title: `Scroll Section`, type: H.ScrollSectionRef } }),
      V(Sr, [{ explicitInter: !0, fonts: [] }, ...nr, ...ir, ...ar], {
        supportsExplicitInterCodegen: !0,
      }),
      (Sr.loader = { load: (e, t) => (t.locale, Promise.allSettled([j(J, {}, t), j($, {}, t)])) }));
  });
function wr({ webPageId: e, children: t, style: n, ...r }) {
  let i = { PjED9Tv3i: { href: { hash: `:w2JfRe5lA`, webPageId: `augiA20Il` }, refKey: !0 } },
    a = { ...i, PjED9Tv3i: { href: { hash: `:b6yA0U6fA`, webPageId: `nrDPRjBGL` }, refKey: !0 } },
    o = { ...i, PjED9Tv3i: { href: { hash: `:YOm_9qqPs`, webPageId: `wDMacMFis` }, refKey: !0 } },
    s = { ...i, PjED9Tv3i: { href: { hash: `:d7sEprKEy`, webPageId: `bHNvaVAXc` }, refKey: !0 } },
    c = { ...i, PjED9Tv3i: { href: { hash: `:HBGE99sLA`, webPageId: `nf88AIcvu` }, refKey: !0 } },
    l = { ...i, PjED9Tv3i: { href: { hash: `:hWUmicb_p`, webPageId: `GS5aX9BAA` }, refKey: !0 } },
    u = oe(),
    d =
      { augiA20Il: i, bHNvaVAXc: s, GS5aX9BAA: l, nf88AIcvu: c, nrDPRjBGL: a, wDMacMFis: o }[e] ??
      {};
  switch (e) {
    case `augiA20Il`:
    case `nrDPRjBGL`:
    case `wDMacMFis`:
    case `bHNvaVAXc`:
    case `nf88AIcvu`:
    case `GS5aX9BAA`:
      return S(U, { links: [d.PjED9Tv3i] }, (e) =>
        S(Sr, { ...d, key: `Template1`, PjED9Tv3i: u(e[0]), style: n }, t(!0))
      );
    default:
      return t(!1);
  }
}
function Tr(e) {
  switch (e) {
    case `augiA20Il`:
    case `nrDPRjBGL`:
    case `wDMacMFis`:
    case `bHNvaVAXc`:
    case `nf88AIcvu`:
    case `GS5aX9BAA`:
      return [
        { hash: `aj0n9o`, mediaQuery: `(max-width: 743.98px)` },
        { hash: `1kn4ebi`, mediaQuery: `(min-width: 744px) and (max-width: 1199.98px)` },
        { hash: `wuk640`, mediaQuery: `(min-width: 1200px)` },
      ];
    default:
      return;
  }
}
async function Er({ routeId: e, pathVariables: n, localeId: r, collectionItemId: s }) {
  let c = kr[e].page.preload();
  De({
    disableCustomCode: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    onPageLocalizationSupport: !0,
    onPageMoveTool: !0,
    onPageRichTextBlockSelection: !1,
    privateRouterReplaceState: !1,
    scrollRestoration: !1,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  });
  let d = S(Fe, {
    children: S(Oe, {
      children: S(ze, {
        isWebsite: !0,
        environment: `site`,
        routeId: e,
        pathVariables: n,
        routes: kr,
        collectionUtils: jr,
        framerSiteId: Mr,
        notFoundPage: R(() => import(`./0GE8n9B3G3kpW8A7SqbtPgwJlajKBAkDZKm_c-E_0Hc.dqR0bDkc.mjs`)),
        isReducedMotion: !0,
        localeId: r,
        locales: Ar,
        preserveQueryParams: void 0,
        siteCanonicalURL: `https://payflowio.framer.website`,
        EditorBar:
          u === void 0
            ? void 0
            : (() => {
                if (Pr) {
                  console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
                  return;
                }
                return R(async () => {
                  u.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: Te, useLocaleInfo: z, useRouter: Re },
                    react: {
                      createElement: S,
                      Fragment: a,
                      memo: h,
                      useCallback: l,
                      useEffect: i,
                      useRef: t,
                      useState: o,
                      useLayoutEffect: w,
                    },
                    "react-dom": { createPortal: g },
                  };
                  let { createEditorBar: e } = await import(`init.mjs`);
                  return { default: e() };
                });
              })(),
        adaptLayoutToTextDirection: !0,
        LayoutTemplate: wr,
        loadSnippetsModule: new be(
          () => import(`./2_GKI7DpzU3wW70w0mKDzBqDmo7GJj-XNWtYQ2K2EDM.dObCGW41.mjs`)
        ),
        initialCollectionItemId: s,
      }),
    }),
    value: {
      global: {
        enter: {
          mask: { angle: 270, type: `wipe`, width: `0%` },
          opacity: 1,
          rotate: 0,
          rotate3d: !1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          transition: {
            damping: 30,
            delay: 0,
            duration: 0.4,
            ease: [0.27, 0, 0.51, 1],
            mass: 1,
            stiffness: 400,
            type: `tween`,
          },
          x: `0px`,
          y: `0px`,
        },
      },
      routes: {},
    },
  });
  return (await c, d);
}
function Dr() {
  Nr && u.__framer_events.push(arguments);
}
async function Or(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || u.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    Dr(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, i, a, o, s;
    if (e)
      ((s = JSON.parse(t.dataset.framerHydrateV2)),
        (r = s.routeId),
        (i = s.localeId),
        (a = s.pathVariables),
        (o = s.breakpoints),
        (r = ie(kr, r)));
    else {
      ie(kr, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (i = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((a ??= {}), (a[e.slice(4)] = n));
      }
      if (!r || !i) {
        let e = ce(kr, decodeURIComponent(location.pathname), !0, Ar);
        ((r = e.routeId), (i = e.localeId), (a = e.pathVariables));
      }
    }
    let c = Er({
      routeId: r,
      localeId: i,
      pathVariables: a,
      collectionItemId: s?.collectionItemId,
    });
    u !== void 0 &&
      (async () => {
        let e = kr[r],
          t = Ar.find(({ id: e }) => (i ? e === i : e === "default")).code,
          n = s?.collectionItemId ?? null;
        if (n === null && e?.collectionId && jr) {
          let r = await jr[e.collectionId]?.(),
            [i] = Object.values(a);
          r && typeof i == `string` && (n = (await r.getRecordIdBySlug(i, t || void 0)) ?? null);
        }
        let o = Intl.DateTimeFormat().resolvedOptions(),
          c = o.timeZone,
          l = o.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          u.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Mr,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: u.location.href,
              hostname: u.location.hostname || null,
              pathname: u.location.pathname || null,
              hash: u.location.hash || null,
              search: u.location.search || null,
              timezone: c,
              locale: l,
            },
            `eager`,
          ]),
          await le({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let l = await c;
    e
      ? (Ce(`framer-rewrite-breakpoints`, () => {
          (Me(o), u.__framer_onRewriteBreakpoints?.(o));
        }),
        (Pr ? (e) => e() : C)(() => {
          (fe(), xe(), ne(t, l, { onRecoverableError: n }));
        }))
      : x(t, { onRecoverableError: n }).render(l);
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var kr, Ar, jr, Mr, Nr, Pr;
e(() => {
  if (
    (T(),
    N(),
    r(),
    f(),
    ee(),
    Cr(),
    (kr = {
      augiA20Il: {
        elements: {
          AtG4OBXlC: `who-we-serve`,
          dS8SKToWP: `Security`,
          ggGjVz6C8: `features`,
          GJBPQfno_: `contact`,
          GNNptgRy9: `Integrations`,
          HoJdTjuSE: `Customer Stories`,
          ipxKm8DJI: `Pricing`,
          NvhOEX5h1: `How it works`,
          NwlB0OStt: `faqs`,
          rWREsUhNA: `section-3`,
          w2JfRe5lA: `nav-trigger`,
          WVroLLywQ: `testimonials`,
          XG4SURnCu: `section-2`,
        },
        page: R(() => import(`./GgOH7MvrLcmg6aghwwshnMILpGKUM2zvTbpDsSbsW40.BRC7PLEe.mjs`)),
        path: `/`,
      },
      nrDPRjBGL: {
        elements: { b6yA0U6fA: `nav-trigger`, eEPOtty_s: `testimonials` },
        page: R(() => import(`./tKTBL2ZGvRilL5L3Ngujg9m2eAop4vDkCYjggdqVsro.gr9f1Cb-.mjs`)),
        path: `/contact`,
      },
      wDMacMFis: {
        elements: { dOwgfVCow: `contact`, YOm_9qqPs: `nav-trigger` },
        page: R(() => import(`./ANAB08NZhYY6riMk4FyfKhWMOEicgwq28OOOHFd-R0o.CzkL-QAe.mjs`)),
        path: `/customer-stories`,
      },
      bHNvaVAXc: {
        elements: { d7sEprKEy: `nav-trigger`, N7IdxS5M2: `section` },
        page: R(() => import(`./0GE8n9B3G3kpW8A7SqbtPgwJlajKBAkDZKm_c-E_0Hc.dqR0bDkc.mjs`)),
        path: `/404`,
      },
      nf88AIcvu: {
        collectionId: `WJM29ECIT`,
        elements: { EC8oFDaJi: `testimonials`, HBGE99sLA: `nav-trigger`, lJjVlcl0h: `content` },
        page: R(() => import(`./nYGEFM4yX7M-XfjERHy1WmICGhgugKMDsOKFFmYfH8g.tNbS4drL.mjs`)),
        path: `/customer-stories/:bL6XD4LNH`,
      },
      GS5aX9BAA: {
        collectionId: `Xq_Tll98w`,
        elements: { hWUmicb_p: `nav-trigger`, xMXY9Dnzn: `content` },
        page: R(() => import(`./AhnyE9ci-yuvoJL3M7QXGXtoiI2XNi_tFlMSzs1m-xg.ES9jWEYH.mjs`)),
        path: `/legal/:P7Hp_CNyK`,
      },
    }),
    (Ar = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
    (jr = {
      FWTOfQ1KV: async () =>
        (await import(`./FWTOfQ1KV._RppK-Oh.mjs`).then((e) => (e.r(), e.t)))?.utils,
      WJM29ECIT: async () =>
        (await import(`./2DPcou6DZ-N6GZJhYniSeMTEpLUbX25mZHQPmQ3Ee-s.BPdxTtly.mjs`))?.utils,
      Xq_Tll98w: async () =>
        (await import(`./P-Lek7d6Q5TcKFQv90Fjz3SMhd34kZnb2sWDsL12n2Q.Dur59_--.mjs`))?.utils,
    }),
    (Mr = `64d89cc4e26ac2e4e7a435766cf7b8c671572db73cbf4066635c5e2477a2bd6b`),
    (Nr = typeof document < `u`),
    (Pr = Nr && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(n.userAgent)),
    Nr)
  ) {
    ((u.__framer_importFromPackage = (e, t) => () =>
      S(Ae, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
      (u.__framer_events = u.__framer_events || []),
      ke());
    let e = document.getElementById(`main`);
    `framerHydrateV2` in e.dataset ? Or(!0, e) : Or(!1, e);
  }
  (function () {
    Nr &&
      C(() => {
        ne(
          document.getElementById(`__framer-badge-container`),
          S(v, {}, S(b(() => import(`./PX9hIOIVM.C1gbG7en.mjs`))))
        );
      });
  })();
})();
export { Tr as getLayoutTemplateBreakpoints, Er as getPageRoot };
//# sourceMappingURL=script_main.AkGpGm10.mjs.map
