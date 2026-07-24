import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  E as n,
  F as r,
  I as i,
  L as a,
  M as o,
  N as s,
  _ as c,
  b as l,
  c as u,
  l as d,
  o as f,
  v as p,
} from "./react.C9ZRtJmI.mjs";
import { C as m, R as h, a as g, r as _, t as v } from "./motion.CahoPNCh.mjs";
import {
  A as y,
  At as b,
  D as x,
  F as S,
  H as C,
  J as w,
  N as T,
  O as E,
  T as D,
  Tt as O,
  U as k,
  V as A,
  gt as j,
  i as M,
  k as N,
  m as P,
  o as F,
  pt as I,
  st as L,
  wt as R,
} from "./framer.BNS-BwaK.mjs";
import {
  d as z,
  f as ee,
  i as te,
  l as ne,
  n as re,
  r as ie,
  t as ae,
  u as oe,
} from "./ujTJFhzuR.BhCzKjvX.mjs";
import { n as se, t as B } from "./G5Q9Vf0Ur.dpSPn414.mjs";
function V(e) {
  let {
      start: n = 0,
      end: i = 100,
      separator: o = `comma`,
      incrementType: s = `integer`,
      prefix: c = ``,
      prefixFont: l,
      prefixColor: f = `#000000`,
      suffix: g = ``,
      suffixFont: _,
      suffixColor: v = `#000000`,
      font: y,
      fontColor: b = `#000000`,
      gapSize: x = 0,
      speed: S = 120,
      loopAnimation: C = !1,
      replay: w = !1,
    } = e,
    T = I(),
    E = t(null),
    D = h(E, { once: !C && !w }),
    [O, k] = a(n),
    A = t(null);
  r(() => {
    if (T) {
      k(i);
      return;
    }
    if ((A.current && cancelAnimationFrame(A.current), !D)) {
      (C || w) && k(n);
      return;
    }
    let e = Math.max(100, 3200 - S * 10),
      t = performance.now(),
      r = i - n,
      a = (o) => {
        let s = o - t,
          c = Math.min(s / e, 1),
          l = n + r * c;
        (p(() => k(l)), c < 1 ? (A.current = requestAnimationFrame(a)) : k(i));
      };
    return (
      (A.current = requestAnimationFrame(a)),
      () => {
        A.current && cancelAnimationFrame(A.current);
      }
    );
  }, [D, i, n, S, C, w, T]);
  let j = (e) => {
      let t, n;
      if (s === `integer`) ((t = Math.floor(e).toString()), (n = void 0));
      else {
        let r = i.toString(),
          a = r.includes(`.`) ? r.split(`.`)[1].length : 0,
          o = e.toFixed(a);
        [t, n] = o.split(`.`);
      }
      let r = ``,
        a = `.`;
      switch (o) {
        case `comma`:
          ((r = `,`), (a = `.`));
          break;
        case `dot`:
          ((r = `.`), (a = `,`));
          break;
        case `space`:
          ((r = ` `), (a = `.`));
          break;
        default:
          ((r = ``), (a = `.`));
          break;
      }
      let c = r ? t.replace(/\B(?=(\d{3})+(?!\d))/g, r) : t;
      return n === void 0 ? c : `${c}${a}${n}`;
    },
    M = e?.style && e.style.width === `100%`,
    N = e?.style && e.style.height === `100%`;
  return d(`div`, {
    ref: E,
    style: {
      ...e.style,
      position: `relative`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      gap: `${x}px`,
      ...(!M && { width: `max-content` }),
      ...(!N && { height: `max-content` }),
    },
    children: [
      c && u(`span`, { style: { ...l, color: f }, children: c }),
      u(m.span, { style: { ...y, color: b }, children: j(O) }),
      g && u(`span`, { style: { ..._, color: v }, children: g }),
    ],
  });
}
var ce = e(() => {
  (f(),
    n(),
    w(),
    v(),
    y(V, {
      replay: {
        type: F.Boolean,
        title: `Replay`,
        defaultValue: !1,
        enabledTitle: `Yes`,
        disabledTitle: `No`,
      },
      font: {
        type: F.Font,
        title: `Font`,
        defaultValue: {
          fontSize: `40px`,
          fontWeight: `700`,
          letterSpacing: `-0.04em`,
          lineHeight: `1em`,
        },
        controls: `extended`,
        defaultFontType: `sans-serif`,
      },
      fontColor: { type: F.Color, title: `Font Color`, defaultValue: `#000000` },
      start: { type: F.Number, title: `Start`, defaultValue: 0, step: 0.01 },
      end: { type: F.Number, title: `End`, defaultValue: 100, step: 0.01 },
      separator: {
        type: F.Enum,
        title: `Separator`,
        options: [`comma`, `dot`, `space`, `none`],
        optionTitles: [`Comma`, `Dot`, `Space`, `None`],
        defaultValue: `comma`,
      },
      incrementType: {
        type: F.Enum,
        title: `Increment Type`,
        options: [`integer`, `decimal`],
        optionTitles: [`Integer`, `Decimal`],
        defaultValue: `integer`,
      },
      prefix: { type: F.String, title: `Prefix`, defaultValue: `` },
      prefixFont: {
        type: F.Font,
        title: `Prefix Font`,
        defaultValue: {
          fontSize: `40px`,
          fontWeight: `700`,
          letterSpacing: `-0.04em`,
          lineHeight: `1em`,
        },
        controls: `extended`,
        defaultFontType: `sans-serif`,
        hidden: ({ prefix: e }) => !e || e.length === 0,
      },
      prefixColor: {
        type: F.Color,
        title: `Prefix Color`,
        defaultValue: `#000000`,
        hidden: ({ prefix: e }) => !e || e.length === 0,
      },
      suffix: { type: F.String, title: `Suffix`, defaultValue: `` },
      suffixFont: {
        type: F.Font,
        title: `Suffix Font`,
        defaultValue: {
          fontSize: `40px`,
          fontWeight: `700`,
          letterSpacing: `-0.04em`,
          lineHeight: `1em`,
        },
        controls: `extended`,
        defaultFontType: `sans-serif`,
        hidden: ({ suffix: e }) => !e || e.length === 0,
      },
      suffixColor: {
        type: F.Color,
        title: `Suffix Color`,
        defaultValue: `#000000`,
        hidden: ({ suffix: e }) => !e || e.length === 0,
      },
      gapSize: {
        type: F.Number,
        title: `Gap Size`,
        defaultValue: 0,
        min: 0,
        max: 50,
        step: 1,
        unit: `px`,
      },
      speed: { type: F.Number, title: `Speed (%)`, defaultValue: 120, min: 10, max: 300, step: 10 },
      loopAnimation: {
        type: F.Boolean,
        title: `Loop Animation`,
        defaultValue: !1,
        enabledTitle: `Yes`,
        disabledTitle: `No`,
      },
    }));
});
function H(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var U,
  W,
  G,
  K,
  q,
  le,
  ue,
  de,
  fe,
  pe,
  me,
  J,
  he = e(() => {
    (f(),
      w(),
      v(),
      n(),
      se(),
      ce(),
      ee(),
      (U = A(V)),
      (W = A(B)),
      (G = [`aSQd84qwg`, `u5bkvyLAe`, `SLTTCRwkd`, `WXIiZGMCR`, `Xp4ssyPeT`]),
      (K = `framer-DomhP`),
      (q = {
        aSQd84qwg: `framer-v-16wqgz0`,
        SLTTCRwkd: `framer-v-1v5ox18`,
        u5bkvyLAe: `framer-v-1xmhhqq`,
        WXIiZGMCR: `framer-v-xbm8ri`,
        Xp4ssyPeT: `framer-v-cj3kec`,
      }),
      (le = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ue = ({ value: e, children: t }) => {
        let n = o(g),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return u(g.Provider, { value: i, children: t });
      }),
      (de = {
        "Type 1 (Desktop)": `aSQd84qwg`,
        "Type 1 (Mobile)": `u5bkvyLAe`,
        "Type 2 (Desktop)": `SLTTCRwkd`,
        "Type 2 (Mobile)": `WXIiZGMCR`,
        "Type 3 ": `Xp4ssyPeT`,
      }),
      (fe = m.create(i)),
      (pe = ({ height: e, id: t, stat3Visibility: n, stat4Visibility: r, width: i, ...a }) => ({
        ...a,
        C8LZOrcfM: n ?? a.C8LZOrcfM ?? !0,
        j4steUGTW: r ?? a.j4steUGTW ?? !0,
        variant: de[a.variant] ?? a.variant ?? `aSQd84qwg`,
      })),
      (me = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = O(
        c(function (e, n) {
          let r = t(null),
            a = n ?? r,
            o = l(),
            { activeLocale: s, setLocale: c } = j();
          L();
          let {
              style: f,
              className: p,
              layoutId: h,
              variant: g,
              C8LZOrcfM: v,
              j4steUGTW: y,
              ...b
            } = pe(e),
            {
              baseVariant: S,
              classNames: C,
              clearLoadingGesture: w,
              gestureHandlers: E,
              gestureVariant: O,
              isLoading: k,
              setGestureState: A,
              setVariant: N,
              variants: P,
            } = R({
              cycleOrder: G,
              defaultVariant: `aSQd84qwg`,
              ref: a,
              variant: g,
              variantClassNames: q,
            }),
            F = me(e, P),
            I = T(K, ne),
            z = () => !![`SLTTCRwkd`, `WXIiZGMCR`].includes(S);
          return u(_, {
            id: h ?? o,
            children: u(fe, {
              animate: P,
              initial: !1,
              children: u(ue, {
                value: le,
                children: d(m.div, {
                  ...b,
                  ...E,
                  className: T(I, `framer-16wqgz0`, p, C),
                  "data-framer-name": `Type 1 (Desktop)`,
                  layoutDependency: F,
                  layoutId: `aSQd84qwg`,
                  ref: a,
                  style: { ...f },
                  ...H(
                    {
                      SLTTCRwkd: { "data-framer-name": `Type 2 (Desktop)` },
                      u5bkvyLAe: { "data-framer-name": `Type 1 (Mobile)` },
                      WXIiZGMCR: { "data-framer-name": `Type 2 (Mobile)` },
                      Xp4ssyPeT: { "data-framer-name": `Type 3 ` },
                    },
                    S,
                    O
                  ),
                  children: [
                    d(m.div, {
                      className: `framer-3odirh`,
                      "data-framer-name": `Stat Item`,
                      layoutDependency: F,
                      layoutId: `XRL23M7ca`,
                      style: {
                        backdropFilter: `none`,
                        backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))`,
                        borderBottomLeftRadius: 8,
                        borderBottomRightRadius: 8,
                        borderTopLeftRadius: 8,
                        borderTopRightRadius: 8,
                        WebkitBackdropFilter: `none`,
                      },
                      variants: {
                        SLTTCRwkd: {
                          backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        },
                        WXIiZGMCR: {
                          backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        },
                        Xp4ssyPeT: {
                          backdropFilter: `blur(5px)`,
                          backgroundColor: `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                          WebkitBackdropFilter: `blur(5px)`,
                        },
                      },
                      children: [
                        d(m.div, {
                          className: `framer-j5e51t`,
                          "data-framer-name": `Text Wrapper`,
                          layoutDependency: F,
                          layoutId: `JaOoomcyM`,
                          children: [
                            u(M, {
                              children: u(x, {
                                className: `framer-12utwnm-container`,
                                "data-code-component-plugin-id": `84d4c1`,
                                isAuthoredByUser: !0,
                                layoutDependency: F,
                                layoutId: `YP3ed0LP5-container`,
                                nodeId: `YP3ed0LP5`,
                                rendersWithMotion: !0,
                                scopeId: `JE53fybe7`,
                                children: u(V, {
                                  end: 3.2,
                                  font: {
                                    fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                    fontSize: `39px`,
                                    fontStyle: `normal`,
                                    fontWeight: 500,
                                    letterSpacing: `-0.04em`,
                                    lineHeight: `1em`,
                                  },
                                  fontColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                  gapSize: 0,
                                  height: `100%`,
                                  id: `YP3ed0LP5`,
                                  incrementType: `decimal`,
                                  layoutId: `YP3ed0LP5`,
                                  loopAnimation: !1,
                                  prefix: `$`,
                                  prefixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                  prefixFont: {
                                    fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                    fontSize: `39px`,
                                    fontStyle: `normal`,
                                    fontWeight: 500,
                                    letterSpacing: `-0.04em`,
                                    lineHeight: `1em`,
                                  },
                                  replay: !1,
                                  separator: `comma`,
                                  speed: 200,
                                  start: 0,
                                  suffix: `k`,
                                  suffixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                  suffixFont: {
                                    fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                    fontSize: `39px`,
                                    fontStyle: `normal`,
                                    fontWeight: 500,
                                    letterSpacing: `-0.04em`,
                                    lineHeight: `1em`,
                                  },
                                  width: `100%`,
                                  ...H(
                                    {
                                      SLTTCRwkd: {
                                        fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                      },
                                      WXIiZGMCR: {
                                        fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                      },
                                      Xp4ssyPeT: {
                                        font: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `32px`,
                                          fontStyle: `normal`,
                                          fontWeight: 500,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                        },
                                        fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `32px`,
                                          fontStyle: `normal`,
                                          fontWeight: 500,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                        },
                                        suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        suffixFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `32px`,
                                          fontStyle: `normal`,
                                          fontWeight: 500,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                        },
                                      },
                                    },
                                    S,
                                    O
                                  ),
                                }),
                              }),
                            }),
                            u(D, {
                              __fromCanvasComponent: !0,
                              children: u(i, {
                                children: u(m.p, {
                                  className: `framer-styles-preset-1cz70xf`,
                                  "data-styles-preset": `XPfikvfqT`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `center`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                  },
                                  children: `avg tax savings`,
                                }),
                              }),
                              className: `framer-1m71d6w`,
                              "data-framer-name": `Text`,
                              fonts: [`Inter`],
                              layoutDependency: F,
                              layoutId: `pJOVH7C7X`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              variants: {
                                SLTTCRwkd: {
                                  "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                },
                                WXIiZGMCR: {
                                  "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                },
                                Xp4ssyPeT: {
                                  "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...H(
                                {
                                  SLTTCRwkd: {
                                    children: u(i, {
                                      children: u(m.p, {
                                        className: `framer-styles-preset-1cz70xf`,
                                        "data-styles-preset": `XPfikvfqT`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                        },
                                        children: `avg tax savings`,
                                      }),
                                    }),
                                  },
                                  WXIiZGMCR: {
                                    children: u(i, {
                                      children: u(m.p, {
                                        className: `framer-styles-preset-1cz70xf`,
                                        "data-styles-preset": `XPfikvfqT`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                        },
                                        children: `avg tax savings`,
                                      }),
                                    }),
                                  },
                                  Xp4ssyPeT: {
                                    children: u(i, {
                                      children: u(m.p, {
                                        className: `framer-styles-preset-1cz70xf`,
                                        "data-styles-preset": `XPfikvfqT`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                        },
                                        children: `avg tax savings`,
                                      }),
                                    }),
                                  },
                                },
                                S,
                                O
                              ),
                            }),
                          ],
                        }),
                        z() &&
                          u(B, {
                            animated: !0,
                            className: `framer-hm6pvj`,
                            layoutDependency: F,
                            layoutId: `dTLt0HItm`,
                            style: {
                              "--1m6trwb": 0,
                              "--21h8s6": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                              "--pgex8v": 1.5,
                            },
                          }),
                      ],
                    }),
                    d(m.div, {
                      className: `framer-1b9lzd1`,
                      "data-framer-name": `Stat Item`,
                      layoutDependency: F,
                      layoutId: `k23XNl7Qa`,
                      style: {
                        backdropFilter: `none`,
                        backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))`,
                        borderBottomLeftRadius: 8,
                        borderBottomRightRadius: 8,
                        borderTopLeftRadius: 8,
                        borderTopRightRadius: 8,
                        WebkitBackdropFilter: `none`,
                      },
                      variants: {
                        SLTTCRwkd: {
                          backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        },
                        WXIiZGMCR: {
                          backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        },
                        Xp4ssyPeT: {
                          backdropFilter: `blur(5px)`,
                          backgroundColor: `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                          WebkitBackdropFilter: `blur(5px)`,
                        },
                      },
                      children: [
                        d(m.div, {
                          className: `framer-1vc9but`,
                          "data-framer-name": `Text Wrapper`,
                          layoutDependency: F,
                          layoutId: `blGMSRXfk`,
                          children: [
                            u(M, {
                              children: u(x, {
                                className: `framer-2zc3yd-container`,
                                "data-code-component-plugin-id": `84d4c1`,
                                isAuthoredByUser: !0,
                                layoutDependency: F,
                                layoutId: `lp7wdWjae-container`,
                                nodeId: `lp7wdWjae`,
                                rendersWithMotion: !0,
                                scopeId: `JE53fybe7`,
                                children: u(V, {
                                  end: 98,
                                  font: {
                                    fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                    fontSize: `39px`,
                                    fontStyle: `normal`,
                                    fontWeight: 500,
                                    letterSpacing: `-0.04em`,
                                    lineHeight: `1em`,
                                  },
                                  fontColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                  gapSize: 0,
                                  height: `100%`,
                                  id: `lp7wdWjae`,
                                  incrementType: `decimal`,
                                  layoutId: `lp7wdWjae`,
                                  loopAnimation: !1,
                                  prefix: ``,
                                  prefixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                  prefixFont: {
                                    fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                    fontSize: `39px`,
                                    fontStyle: `normal`,
                                    fontWeight: 500,
                                    letterSpacing: `-0.04em`,
                                    lineHeight: `1em`,
                                  },
                                  replay: !1,
                                  separator: `comma`,
                                  speed: 200,
                                  start: 0,
                                  suffix: `%`,
                                  suffixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                  suffixFont: {
                                    fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                    fontSize: `39px`,
                                    fontStyle: `normal`,
                                    fontWeight: 500,
                                    letterSpacing: `-0.04em`,
                                    lineHeight: `1em`,
                                  },
                                  width: `100%`,
                                  ...H(
                                    {
                                      SLTTCRwkd: {
                                        fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                      },
                                      WXIiZGMCR: {
                                        fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                      },
                                      Xp4ssyPeT: {
                                        font: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `32px`,
                                          fontStyle: `normal`,
                                          fontWeight: 500,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                        },
                                        fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        prefixFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `32px`,
                                          fontStyle: `normal`,
                                          fontWeight: 500,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                        },
                                        suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        suffixFont: {
                                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                          fontSize: `32px`,
                                          fontStyle: `normal`,
                                          fontWeight: 500,
                                          letterSpacing: `-0.04em`,
                                          lineHeight: `1em`,
                                        },
                                      },
                                    },
                                    S,
                                    O
                                  ),
                                }),
                              }),
                            }),
                            u(D, {
                              __fromCanvasComponent: !0,
                              children: u(i, {
                                children: u(m.p, {
                                  className: `framer-styles-preset-1cz70xf`,
                                  "data-styles-preset": `XPfikvfqT`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `center`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                  },
                                  children: `satisfaction`,
                                }),
                              }),
                              className: `framer-7mraze`,
                              "data-framer-name": `Text`,
                              fonts: [`Inter`],
                              layoutDependency: F,
                              layoutId: `hKX_bCebu`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              variants: {
                                SLTTCRwkd: {
                                  "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                },
                                WXIiZGMCR: {
                                  "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                },
                                Xp4ssyPeT: {
                                  "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...H(
                                {
                                  SLTTCRwkd: {
                                    children: u(i, {
                                      children: u(m.p, {
                                        className: `framer-styles-preset-1cz70xf`,
                                        "data-styles-preset": `XPfikvfqT`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                        },
                                        children: `satisfaction`,
                                      }),
                                    }),
                                  },
                                  WXIiZGMCR: {
                                    children: u(i, {
                                      children: u(m.p, {
                                        className: `framer-styles-preset-1cz70xf`,
                                        "data-styles-preset": `XPfikvfqT`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                        },
                                        children: `satisfaction`,
                                      }),
                                    }),
                                  },
                                  Xp4ssyPeT: {
                                    children: u(i, {
                                      children: u(m.p, {
                                        className: `framer-styles-preset-1cz70xf`,
                                        "data-styles-preset": `XPfikvfqT`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                        },
                                        children: `satisfaction`,
                                      }),
                                    }),
                                  },
                                },
                                S,
                                O
                              ),
                            }),
                          ],
                        }),
                        z() &&
                          u(B, {
                            animated: !0,
                            className: `framer-9kg7ml`,
                            layoutDependency: F,
                            layoutId: `hKa6XYLGq`,
                            style: {
                              "--1m6trwb": 0,
                              "--21h8s6": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                              "--pgex8v": 1.5,
                            },
                          }),
                      ],
                    }),
                    v !== !1 &&
                      d(m.div, {
                        className: `framer-ot39ma`,
                        "data-framer-name": `Stat Item`,
                        layoutDependency: F,
                        layoutId: `VJyzBsDMY`,
                        style: {
                          backdropFilter: `none`,
                          backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))`,
                          borderBottomLeftRadius: 8,
                          borderBottomRightRadius: 8,
                          borderTopLeftRadius: 8,
                          borderTopRightRadius: 8,
                          WebkitBackdropFilter: `none`,
                        },
                        variants: {
                          SLTTCRwkd: {
                            backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                          },
                          WXIiZGMCR: {
                            backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                          },
                          Xp4ssyPeT: {
                            backdropFilter: `blur(5px)`,
                            backgroundColor: `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                            WebkitBackdropFilter: `blur(5px)`,
                          },
                        },
                        children: [
                          d(m.div, {
                            className: `framer-1n4pz63`,
                            "data-framer-name": `Text Wrapper`,
                            layoutDependency: F,
                            layoutId: `CDqtR5WVa`,
                            children: [
                              u(M, {
                                children: u(x, {
                                  className: `framer-v6od1i-container`,
                                  "data-code-component-plugin-id": `84d4c1`,
                                  isAuthoredByUser: !0,
                                  layoutDependency: F,
                                  layoutId: `Rw2Tx2mus-container`,
                                  nodeId: `Rw2Tx2mus`,
                                  rendersWithMotion: !0,
                                  scopeId: `JE53fybe7`,
                                  children: u(V, {
                                    end: 15,
                                    font: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `39px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `-0.04em`,
                                      lineHeight: `1em`,
                                    },
                                    fontColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    gapSize: 0,
                                    height: `100%`,
                                    id: `Rw2Tx2mus`,
                                    incrementType: `decimal`,
                                    layoutId: `Rw2Tx2mus`,
                                    loopAnimation: !1,
                                    prefix: ``,
                                    prefixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    prefixFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `39px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `-0.04em`,
                                      lineHeight: `1em`,
                                    },
                                    replay: !1,
                                    separator: `comma`,
                                    speed: 200,
                                    start: 0,
                                    suffix: `hrs`,
                                    suffixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    suffixFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `39px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `-0.04em`,
                                      lineHeight: `1em`,
                                    },
                                    width: `100%`,
                                    ...H(
                                      {
                                        SLTTCRwkd: {
                                          fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        },
                                        WXIiZGMCR: {
                                          fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        },
                                        Xp4ssyPeT: {
                                          font: {
                                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                            fontSize: `32px`,
                                            fontStyle: `normal`,
                                            fontWeight: 500,
                                            letterSpacing: `-0.04em`,
                                            lineHeight: `1em`,
                                          },
                                          fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixFont: {
                                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                            fontSize: `32px`,
                                            fontStyle: `normal`,
                                            fontWeight: 500,
                                            letterSpacing: `-0.04em`,
                                            lineHeight: `1em`,
                                          },
                                          suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          suffixFont: {
                                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                            fontSize: `32px`,
                                            fontStyle: `normal`,
                                            fontWeight: 500,
                                            letterSpacing: `-0.04em`,
                                            lineHeight: `1em`,
                                          },
                                        },
                                      },
                                      S,
                                      O
                                    ),
                                  }),
                                }),
                              }),
                              u(D, {
                                __fromCanvasComponent: !0,
                                children: u(i, {
                                  children: u(m.p, {
                                    className: `framer-styles-preset-1cz70xf`,
                                    "data-styles-preset": `XPfikvfqT`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                    },
                                    children: `saved per month`,
                                  }),
                                }),
                                className: `framer-eofa0r`,
                                "data-framer-name": `Text`,
                                fonts: [`Inter`],
                                layoutDependency: F,
                                layoutId: `KhDaK0N7y`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                variants: {
                                  SLTTCRwkd: {
                                    "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                  },
                                  WXIiZGMCR: {
                                    "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                  },
                                  Xp4ssyPeT: {
                                    "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                  },
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                                ...H(
                                  {
                                    SLTTCRwkd: {
                                      children: u(i, {
                                        children: u(m.p, {
                                          className: `framer-styles-preset-1cz70xf`,
                                          "data-styles-preset": `XPfikvfqT`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                          },
                                          children: `saved per month`,
                                        }),
                                      }),
                                    },
                                    WXIiZGMCR: {
                                      children: u(i, {
                                        children: u(m.p, {
                                          className: `framer-styles-preset-1cz70xf`,
                                          "data-styles-preset": `XPfikvfqT`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                          },
                                          children: `saved per month`,
                                        }),
                                      }),
                                    },
                                    Xp4ssyPeT: {
                                      children: u(i, {
                                        children: u(m.p, {
                                          className: `framer-styles-preset-1cz70xf`,
                                          "data-styles-preset": `XPfikvfqT`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                          },
                                          children: `saved per month`,
                                        }),
                                      }),
                                    },
                                  },
                                  S,
                                  O
                                ),
                              }),
                            ],
                          }),
                          z() &&
                            u(B, {
                              animated: !0,
                              className: `framer-nviuud`,
                              layoutDependency: F,
                              layoutId: `xmVu77YaH`,
                              style: {
                                "--1m6trwb": 0,
                                "--21h8s6": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                "--pgex8v": 1.5,
                              },
                            }),
                        ],
                      }),
                    y !== !1 &&
                      d(m.div, {
                        className: `framer-1f2h2re`,
                        "data-framer-name": `Stat Item`,
                        layoutDependency: F,
                        layoutId: `FoaaCvHra`,
                        style: {
                          backdropFilter: `none`,
                          backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(233, 235, 228))`,
                          borderBottomLeftRadius: 8,
                          borderBottomRightRadius: 8,
                          borderTopLeftRadius: 8,
                          borderTopRightRadius: 8,
                          WebkitBackdropFilter: `none`,
                        },
                        variants: {
                          SLTTCRwkd: {
                            backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                          },
                          WXIiZGMCR: {
                            backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                          },
                          Xp4ssyPeT: {
                            backdropFilter: `blur(5px)`,
                            backgroundColor: `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                            WebkitBackdropFilter: `blur(5px)`,
                          },
                        },
                        children: [
                          d(m.div, {
                            className: `framer-1k1tpvb`,
                            "data-framer-name": `Text Wrapper`,
                            layoutDependency: F,
                            layoutId: `NUBs9MYxr`,
                            children: [
                              u(M, {
                                children: u(x, {
                                  className: `framer-1f15jw0-container`,
                                  "data-code-component-plugin-id": `84d4c1`,
                                  isAuthoredByUser: !0,
                                  layoutDependency: F,
                                  layoutId: `kwYezxkST-container`,
                                  nodeId: `kwYezxkST`,
                                  rendersWithMotion: !0,
                                  scopeId: `JE53fybe7`,
                                  children: u(V, {
                                    end: 12,
                                    font: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `39px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `-0.04em`,
                                      lineHeight: `1em`,
                                    },
                                    fontColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    gapSize: 0,
                                    height: `100%`,
                                    id: `kwYezxkST`,
                                    incrementType: `decimal`,
                                    layoutId: `kwYezxkST`,
                                    loopAnimation: !1,
                                    prefix: ``,
                                    prefixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    prefixFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `39px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `-0.04em`,
                                      lineHeight: `1em`,
                                    },
                                    replay: !1,
                                    separator: `comma`,
                                    speed: 200,
                                    start: 0,
                                    suffix: `k+`,
                                    suffixColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                                    suffixFont: {
                                      fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                      fontSize: `39px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `-0.04em`,
                                      lineHeight: `1em`,
                                    },
                                    width: `100%`,
                                    ...H(
                                      {
                                        SLTTCRwkd: {
                                          fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        },
                                        WXIiZGMCR: {
                                          fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                        },
                                        Xp4ssyPeT: {
                                          font: {
                                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                            fontSize: `32px`,
                                            fontStyle: `normal`,
                                            fontWeight: 500,
                                            letterSpacing: `-0.04em`,
                                            lineHeight: `1em`,
                                          },
                                          fontColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          prefixFont: {
                                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                            fontSize: `32px`,
                                            fontStyle: `normal`,
                                            fontWeight: 500,
                                            letterSpacing: `-0.04em`,
                                            lineHeight: `1em`,
                                          },
                                          suffixColor: `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                          suffixFont: {
                                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                            fontSize: `32px`,
                                            fontStyle: `normal`,
                                            fontWeight: 500,
                                            letterSpacing: `-0.04em`,
                                            lineHeight: `1em`,
                                          },
                                        },
                                      },
                                      S,
                                      O
                                    ),
                                  }),
                                }),
                              }),
                              u(D, {
                                __fromCanvasComponent: !0,
                                children: u(i, {
                                  children: u(m.p, {
                                    className: `framer-styles-preset-1cz70xf`,
                                    "data-styles-preset": `XPfikvfqT`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7)))`,
                                    },
                                    children: `active businesses`,
                                  }),
                                }),
                                className: `framer-bfy8zs`,
                                "data-framer-name": `Text`,
                                fonts: [`Inter`],
                                layoutDependency: F,
                                layoutId: `RsgYweTiL`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                variants: {
                                  SLTTCRwkd: {
                                    "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                  },
                                  WXIiZGMCR: {
                                    "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                  },
                                  Xp4ssyPeT: {
                                    "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                                  },
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                                ...H(
                                  {
                                    SLTTCRwkd: {
                                      children: u(i, {
                                        children: u(m.p, {
                                          className: `framer-styles-preset-1cz70xf`,
                                          "data-styles-preset": `XPfikvfqT`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                          },
                                          children: `active businesses`,
                                        }),
                                      }),
                                    },
                                    WXIiZGMCR: {
                                      children: u(i, {
                                        children: u(m.p, {
                                          className: `framer-styles-preset-1cz70xf`,
                                          "data-styles-preset": `XPfikvfqT`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                          },
                                          children: `active businesses`,
                                        }),
                                      }),
                                    },
                                    Xp4ssyPeT: {
                                      children: u(i, {
                                        children: u(m.p, {
                                          className: `framer-styles-preset-1cz70xf`,
                                          "data-styles-preset": `XPfikvfqT`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                          },
                                          children: `active businesses`,
                                        }),
                                      }),
                                    },
                                  },
                                  S,
                                  O
                                ),
                              }),
                            ],
                          }),
                          z() &&
                            u(B, {
                              animated: !0,
                              className: `framer-1hn4dpg`,
                              layoutDependency: F,
                              layoutId: `kdtWBxNc2`,
                              style: {
                                "--1m6trwb": 0,
                                "--21h8s6": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                                "--pgex8v": 1.5,
                              },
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
          `.framer-DomhP.framer-m4mce1, .framer-DomhP .framer-m4mce1 { display: block; }`,
          `.framer-DomhP.framer-16wqgz0 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: 165px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1080px; }`,
          `.framer-DomhP .framer-3odirh, .framer-DomhP .framer-1b9lzd1, .framer-DomhP .framer-ot39ma, .framer-DomhP .framer-1f2h2re { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: 100%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-DomhP .framer-j5e51t, .framer-DomhP .framer-1vc9but, .framer-DomhP .framer-1n4pz63, .framer-DomhP .framer-1k1tpvb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 95%; }`,
          `.framer-DomhP .framer-12utwnm-container, .framer-DomhP .framer-2zc3yd-container, .framer-DomhP .framer-v6od1i-container, .framer-DomhP .framer-1f15jw0-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-DomhP .framer-1m71d6w, .framer-DomhP .framer-7mraze, .framer-DomhP .framer-eofa0r, .framer-DomhP .framer-bfy8zs { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-DomhP .framer-hm6pvj, .framer-DomhP .framer-9kg7ml, .framer-DomhP .framer-nviuud, .framer-DomhP .framer-1hn4dpg { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 38px); position: relative; width: 39px; }`,
          `.framer-DomhP.framer-v-1xmhhqq.framer-16wqgz0 { align-content: unset; align-items: unset; display: grid; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); height: 371px; width: 361px; }`,
          `.framer-DomhP.framer-v-1xmhhqq .framer-3odirh, .framer-DomhP.framer-v-1xmhhqq .framer-1b9lzd1, .framer-DomhP.framer-v-1xmhhqq .framer-ot39ma, .framer-DomhP.framer-v-1xmhhqq .framer-1f2h2re { align-self: start; flex: none; justify-self: start; padding: 16px; width: 100%; }`,
          `.framer-DomhP.framer-v-1v5ox18.framer-16wqgz0 { height: 229px; justify-content: flex-start; }`,
          `.framer-DomhP.framer-v-1v5ox18 .framer-3odirh, .framer-DomhP.framer-v-1v5ox18 .framer-1b9lzd1, .framer-DomhP.framer-v-1v5ox18 .framer-ot39ma, .framer-DomhP.framer-v-1v5ox18 .framer-1f2h2re { align-content: flex-start; align-items: flex-start; gap: unset; justify-content: space-between; }`,
          `.framer-DomhP.framer-v-1v5ox18 .framer-j5e51t, .framer-DomhP.framer-v-1v5ox18 .framer-1vc9but, .framer-DomhP.framer-v-1v5ox18 .framer-1n4pz63, .framer-DomhP.framer-v-1v5ox18 .framer-1k1tpvb, .framer-DomhP.framer-v-xbm8ri .framer-j5e51t, .framer-DomhP.framer-v-xbm8ri .framer-1vc9but, .framer-DomhP.framer-v-xbm8ri .framer-1n4pz63, .framer-DomhP.framer-v-xbm8ri .framer-1k1tpvb { align-content: flex-start; align-items: flex-start; order: 1; width: 100%; }`,
          `.framer-DomhP.framer-v-1v5ox18 .framer-hm6pvj, .framer-DomhP.framer-v-1v5ox18 .framer-9kg7ml, .framer-DomhP.framer-v-1v5ox18 .framer-nviuud, .framer-DomhP.framer-v-1v5ox18 .framer-1hn4dpg, .framer-DomhP.framer-v-xbm8ri .framer-hm6pvj, .framer-DomhP.framer-v-xbm8ri .framer-9kg7ml, .framer-DomhP.framer-v-xbm8ri .framer-nviuud, .framer-DomhP.framer-v-xbm8ri .framer-1hn4dpg { height: var(--framer-aspect-ratio-supported, 39px); order: 0; }`,
          `.framer-DomhP.framer-v-xbm8ri.framer-16wqgz0 { align-content: unset; align-items: unset; display: grid; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: 398px; width: 514px; }`,
          `.framer-DomhP.framer-v-xbm8ri .framer-3odirh, .framer-DomhP.framer-v-xbm8ri .framer-1b9lzd1, .framer-DomhP.framer-v-xbm8ri .framer-ot39ma, .framer-DomhP.framer-v-xbm8ri .framer-1f2h2re { align-content: flex-start; align-items: flex-start; align-self: start; flex: none; gap: unset; justify-content: space-between; justify-self: start; padding: 16px; width: 100%; }`,
          `.framer-DomhP.framer-v-cj3kec.framer-16wqgz0 { height: 166px; justify-content: flex-start; width: 516px; }`,
          `.framer-DomhP.framer-v-cj3kec .framer-3odirh, .framer-DomhP.framer-v-cj3kec .framer-1b9lzd1, .framer-DomhP.framer-v-cj3kec .framer-ot39ma, .framer-DomhP.framer-v-cj3kec .framer-1f2h2re { align-content: flex-start; align-items: flex-start; gap: unset; justify-content: space-between; padding: 12px; }`,
          `.framer-DomhP.framer-v-cj3kec .framer-j5e51t, .framer-DomhP.framer-v-cj3kec .framer-1vc9but, .framer-DomhP.framer-v-cj3kec .framer-1n4pz63, .framer-DomhP.framer-v-cj3kec .framer-1k1tpvb { align-content: flex-start; align-items: flex-start; flex: 1 0 0px; gap: unset; height: 1px; justify-content: space-between; order: 1; width: 100%; }`,
          ...oe,
        ],
        `framer-DomhP`
      )),
      (J.displayName = `Stats`),
      (J.defaultProps = { height: 165, width: 1080 }),
      y(J, {
        variant: {
          options: [`aSQd84qwg`, `u5bkvyLAe`, `SLTTCRwkd`, `WXIiZGMCR`, `Xp4ssyPeT`],
          optionTitles: [
            `Type 1 (Desktop)`,
            `Type 1 (Mobile)`,
            `Type 2 (Desktop)`,
            `Type 2 (Mobile)`,
            `Type 3 `,
          ],
          title: `Variant`,
          type: F.Enum,
        },
        C8LZOrcfM: { defaultValue: !0, title: `Stat 3 Visibility`, type: F.Boolean },
        onC8LZOrcfMChange: { changes: `C8LZOrcfM`, type: F.ChangeHandler },
        j4steUGTW: { defaultValue: !0, title: `Stat 4 Visibility`, type: F.Boolean },
        onj4steUGTWChange: { changes: `j4steUGTW`, type: F.ChangeHandler },
      }),
      N(
        J,
        [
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
          ...U,
          ...W,
          ...C(z),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  ge,
  _e,
  ve,
  ye,
  be,
  xe,
  Se,
  Ce,
  Y,
  we = e(() => {
    (f(),
      w(),
      v(),
      n(),
      (ge = `framer-PsLnH`),
      (_e = { E_ixTrgRY: `framer-v-1umyk35` }),
      (ve = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ye = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (be = ({ value: e, children: t }) => {
        let n = o(g),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return u(g.Provider, { value: i, children: t });
      }),
      (xe = m.create(i)),
      (Se = ({ height: e, id: t, logo: n, width: r, ...i }) => ({
        ...i,
        RjHY3scMX: n ??
          i.RjHY3scMX ?? {
            pixelHeight: 296,
            pixelWidth: 1013,
            src: `https://framerusercontent.com/images/Ri2n5bttMXZA2s4D40M5dypR1wo.png?width=1013&height=296`,
            srcSet: `https://framerusercontent.com/images/Ri2n5bttMXZA2s4D40M5dypR1wo.png?scale-down-to=512&width=1013&height=296 512w,https://framerusercontent.com/images/Ri2n5bttMXZA2s4D40M5dypR1wo.png?width=1013&height=296 1013w`,
          },
      })),
      (Ce = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Y = O(
        c(function (e, n) {
          let r = t(null),
            i = n ?? r,
            a = l(),
            { activeLocale: o, setLocale: s } = j(),
            c = L(),
            { style: d, className: f, layoutId: p, variant: h, RjHY3scMX: g, ...v } = Se(e),
            {
              baseVariant: y,
              classNames: b,
              clearLoadingGesture: x,
              gestureHandlers: S,
              gestureVariant: C,
              isLoading: w,
              setGestureState: E,
              setVariant: D,
              variants: O,
            } = R({ defaultVariant: `E_ixTrgRY`, ref: i, variant: h, variantClassNames: _e }),
            A = Ce(e, O),
            M = T(ge);
          return u(_, {
            id: p ?? a,
            children: u(xe, {
              animate: O,
              initial: !1,
              children: u(be, {
                value: ve,
                children: u(m.div, {
                  ...v,
                  ...S,
                  className: T(M, `framer-1umyk35`, f, b),
                  "data-framer-name": `Clients Logo`,
                  layoutDependency: A,
                  layoutId: `E_ixTrgRY`,
                  ref: i,
                  style: { ...d },
                  children: u(P, {
                    background: {
                      alt: ``,
                      fit: `fit`,
                      loading: k(
                        (c?.y || 0) +
                          (0 + ((c?.height || 28) - 0 - ((c?.height || 28) - 0) * 1) / 2)
                      ),
                      pixelHeight: 296,
                      pixelWidth: 1013,
                      sizes: `calc(${((c?.height || 28) - 0) * 1} * 3.4223)`,
                      ...ye(g),
                      positionX: `center`,
                      positionY: `center`,
                    },
                    className: `framer-14rpyui`,
                    "data-framer-name": `Logo`,
                    fitImageDimension: `width`,
                    layoutDependency: A,
                    layoutId: `rMA78I8ZS`,
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-PsLnH.framer-19ohbm1, .framer-PsLnH .framer-19ohbm1 { display: block; }`,
          `.framer-PsLnH.framer-1umyk35 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 28px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-PsLnH .framer-14rpyui { flex: none; height: 100%; overflow: hidden; position: relative; width: auto; will-change: var(--framer-will-change-filter-override, filter); }`,
        ],
        `framer-PsLnH`
      )),
      (Y.displayName = `Logo Item`),
      (Y.defaultProps = { height: 28, width: 96 }),
      y(Y, {
        RjHY3scMX: {
          __defaultAssetReference: `data:framer/asset-reference,Ri2n5bttMXZA2s4D40M5dypR1wo.png?originalFilename=Firstogo.png&width=1013&height=296`,
          title: `Logo`,
          type: F.ResponsiveImage,
        },
      }),
      N(Y, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function Te(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  X,
  Z,
  Me,
  Ne,
  Pe,
  Q,
  $,
  Fe = e(() => {
    (f(),
      w(),
      v(),
      n(),
      te(),
      we(),
      (Ee = A(Y)),
      (De = b(m.div)),
      (Oe = [`oQA9WEfNu`, `RvYwefv6I`]),
      (ke = `framer-Bbqzr`),
      (Ae = { oQA9WEfNu: `framer-v-je3bbi`, RvYwefv6I: `framer-v-5auced` }),
      (je = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (X = (e, t) => {
        if (!(!e || typeof e != `object`)) return { ...e, alt: t };
      }),
      (Z = ({ value: e, children: t }) => {
        let n = o(g),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return u(g.Provider, { value: i, children: t });
      }),
      (Me = { Black: `oQA9WEfNu`, White: `RvYwefv6I` }),
      (Ne = m.create(i)),
      (Pe = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Me[r.variant] ?? r.variant ?? `oQA9WEfNu`,
      })),
      (Q = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = O(
        c(function (e, n) {
          let r = t(null),
            a = n ?? r,
            o = l(),
            { activeLocale: s, setLocale: c } = j(),
            f = L(),
            { style: p, className: h, layoutId: g, variant: v, ...y } = Pe(e),
            {
              baseVariant: b,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: O,
              isLoading: k,
              setGestureState: A,
              setVariant: N,
              variants: P,
            } = R({
              cycleOrder: Oe,
              defaultVariant: `oQA9WEfNu`,
              ref: a,
              variant: v,
              variantClassNames: Ae,
            }),
            F = Q(e, P),
            I = T(ke, ae);
          return u(_, {
            id: g ?? o,
            children: u(Ne, {
              animate: P,
              initial: !1,
              children: u(Z, {
                value: je,
                children: d(m.div, {
                  ...y,
                  ...w,
                  className: T(I, `framer-je3bbi`, h, S),
                  "data-framer-name": `Black`,
                  layoutDependency: F,
                  layoutId: `oQA9WEfNu`,
                  ref: a,
                  style: { ...p },
                  ...Te({ RvYwefv6I: { "data-framer-name": `White` } }, b, O),
                  children: [
                    d(m.div, {
                      className: `framer-rwgmou`,
                      "data-framer-name": `Title Wrapper`,
                      layoutDependency: F,
                      layoutId: `A1nN_8YHN`,
                      children: [
                        u(m.div, {
                          className: `framer-ubx8cn`,
                          "data-border": !0,
                          "data-framer-name": `Line`,
                          layoutDependency: F,
                          layoutId: `DzDFMoUwz`,
                          style: {
                            "--border-bottom-width": `2px`,
                            "--border-color": `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                            "--border-left-width": `2px`,
                            "--border-right-width": `2px`,
                            "--border-style": `dotted`,
                            "--border-top-width": `2px`,
                          },
                          variants: {
                            RvYwefv6I: {
                              "--border-color": `var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(251, 252, 248, 0.3))`,
                            },
                          },
                        }),
                        u(D, {
                          __fromCanvasComponent: !0,
                          children: u(i, {
                            children: u(m.p, {
                              className: `framer-styles-preset-ckayli`,
                              "data-styles-preset": `ujTJFhzuR`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `center`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5)))`,
                              },
                              children: `Joined by the world's fastest-growing teams`,
                            }),
                          }),
                          className: `framer-1f1v6eg`,
                          "data-framer-name": `Text`,
                          fonts: [`Inter`],
                          layoutDependency: F,
                          layoutId: `x4h8SEXsA`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-eec5afa4-d0f8-4940-8634-7475241c0491, rgba(26, 26, 26, 0.5))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          variants: {
                            RvYwefv6I: {
                              "--extracted-r6o4lv": `var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7))`,
                            },
                          },
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                          ...Te(
                            {
                              RvYwefv6I: {
                                children: u(i, {
                                  children: u(m.p, {
                                    className: `framer-styles-preset-ckayli`,
                                    "data-styles-preset": `ujTJFhzuR`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-c3ab674d-3d37-4c65-bebf-ffce2bd67da9, rgba(251, 252, 248, 0.7)))`,
                                    },
                                    children: `Joined by the world's fastest-growing teams`,
                                  }),
                                }),
                              },
                            },
                            b,
                            O
                          ),
                        }),
                        u(m.div, {
                          className: `framer-1022bes`,
                          "data-border": !0,
                          "data-framer-name": `Line`,
                          layoutDependency: F,
                          layoutId: `aF4XRuzgm`,
                          style: {
                            "--border-bottom-width": `2px`,
                            "--border-color": `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                            "--border-left-width": `2px`,
                            "--border-right-width": `2px`,
                            "--border-style": `dotted`,
                            "--border-top-width": `2px`,
                          },
                          variants: {
                            RvYwefv6I: {
                              "--border-color": `var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(251, 252, 248, 0.3))`,
                            },
                          },
                        }),
                      ],
                    }),
                    d(De, {
                      className: `framer-ihz0ti`,
                      "data-framer-name": `Logos`,
                      layoutDependency: F,
                      layoutId: `hrx1vC3Xd`,
                      style: {
                        mask: `linear-gradient(90deg, rgba(0,0,0,0) 2%, rgba(0, 0, 0, 0.8) 22%, rgb(0, 0, 0) 49.62345157657658%, rgba(0, 0, 0, 0.8) 76.02759009009009%, rgba(0, 0, 0, 0) 97%) add`,
                        opacity: 0.7,
                        WebkitMask: `linear-gradient(90deg, rgba(0,0,0,0) 2%, rgba(0, 0, 0, 0.8) 22%, rgb(0, 0, 0) 49.62345157657658%, rgba(0, 0, 0, 0.8) 76.02759009009009%, rgba(0, 0, 0, 0) 97%) add`,
                      },
                      tickerEffectAlign: `center`,
                      tickerEffectDirectionModifier: `default`,
                      tickerEffectDraggable: !1,
                      tickerEffectEnabled: !0,
                      tickerEffectGap: `60px`,
                      tickerEffectHoverModifier: 100,
                      tickerEffectOverflow: `clip`,
                      tickerEffectPosition: `relative`,
                      tickerEffectStackDirection: `row`,
                      tickerEffectVelocity: 30,
                      variants: { RvYwefv6I: { opacity: 1 } },
                      children: [
                        u(E, {
                          children: u(M, {
                            height: 28,
                            y: (f?.y || 0) + 0 + 50.2 + 0,
                            children: u(x, {
                              className: `framer-vgf4jg-container`,
                              "data-framer-name": `Logo 1`,
                              layoutDependency: F,
                              layoutId: `pe0pgrtC9-container`,
                              name: `Logo 1`,
                              nodeId: `pe0pgrtC9`,
                              rendersWithMotion: !0,
                              scopeId: `pyI5Y61eA`,
                              style: { filter: `none`, WebkitFilter: `none` },
                              variants: {
                                RvYwefv6I: {
                                  filter: `brightness(0) contrast(2) invert(1)`,
                                  WebkitFilter: `brightness(0) contrast(2) invert(1)`,
                                },
                              },
                              children: u(Y, {
                                height: `100%`,
                                id: `pe0pgrtC9`,
                                layoutId: `pe0pgrtC9`,
                                name: `Logo 1`,
                                RjHY3scMX: X(
                                  {
                                    pixelHeight: 115,
                                    pixelWidth: 421,
                                    src: `../../assets/images/vUm0vA8Dmi1IMLYCkSq3igQufj0.png`,
                                  },
                                  `Firstogo Logo`
                                ),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                        u(E, {
                          children: u(M, {
                            height: 28,
                            y: (f?.y || 0) + 0 + 50.2 + 0,
                            children: u(x, {
                              className: `framer-11sches-container`,
                              "data-framer-name": `Logo 2`,
                              layoutDependency: F,
                              layoutId: `AL431JnsN-container`,
                              name: `Logo 2`,
                              nodeId: `AL431JnsN`,
                              rendersWithMotion: !0,
                              scopeId: `pyI5Y61eA`,
                              style: { filter: `none`, WebkitFilter: `none` },
                              variants: {
                                RvYwefv6I: {
                                  filter: `brightness(0) contrast(2) invert(1)`,
                                  WebkitFilter: `brightness(0) contrast(2) invert(1)`,
                                },
                              },
                              children: u(Y, {
                                height: `100%`,
                                id: `AL431JnsN`,
                                layoutId: `AL431JnsN`,
                                name: `Logo 2`,
                                RjHY3scMX: X(
                                  {
                                    pixelHeight: 99,
                                    pixelWidth: 381,
                                    src: `../../assets/images/RGWerGYxB7gPSTeSaNBn9AHsHs.png`,
                                  },
                                  `Secondogo Logo`
                                ),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                        u(E, {
                          children: u(M, {
                            height: 28,
                            y: (f?.y || 0) + 0 + 50.2 + 0,
                            children: u(x, {
                              className: `framer-nczyeq-container`,
                              "data-framer-name": `Logo 3`,
                              layoutDependency: F,
                              layoutId: `id8qcrXm3-container`,
                              name: `Logo 3`,
                              nodeId: `id8qcrXm3`,
                              rendersWithMotion: !0,
                              scopeId: `pyI5Y61eA`,
                              style: { filter: `none`, WebkitFilter: `none` },
                              variants: {
                                RvYwefv6I: {
                                  filter: `brightness(0) contrast(2) invert(1)`,
                                  WebkitFilter: `brightness(0) contrast(2) invert(1)`,
                                },
                              },
                              children: u(Y, {
                                height: `100%`,
                                id: `id8qcrXm3`,
                                layoutId: `id8qcrXm3`,
                                name: `Logo 3`,
                                RjHY3scMX: X(
                                  {
                                    pixelHeight: 124,
                                    pixelWidth: 421,
                                    src: `../../assets/images/U33wYOhqq6O4vefxlMnUx0olQpM.png`,
                                  },
                                  `Thỉdogo`
                                ),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                        u(E, {
                          children: u(M, {
                            height: 28,
                            y: (f?.y || 0) + 0 + 50.2 + 0,
                            children: u(x, {
                              className: `framer-n5rrkk-container`,
                              "data-framer-name": `Logo 4`,
                              layoutDependency: F,
                              layoutId: `Hyjc8t9L9-container`,
                              name: `Logo 4`,
                              nodeId: `Hyjc8t9L9`,
                              rendersWithMotion: !0,
                              scopeId: `pyI5Y61eA`,
                              style: { filter: `none`, WebkitFilter: `none` },
                              variants: {
                                RvYwefv6I: {
                                  filter: `brightness(0) contrast(2) invert(1)`,
                                  WebkitFilter: `brightness(0) contrast(2) invert(1)`,
                                },
                              },
                              children: u(Y, {
                                height: `100%`,
                                id: `Hyjc8t9L9`,
                                layoutId: `Hyjc8t9L9`,
                                name: `Logo 4`,
                                RjHY3scMX: X(
                                  {
                                    pixelHeight: 113,
                                    pixelWidth: 443,
                                    src: `../../assets/images/P2IsyypkpTAE44YCupLqzwsXIbc.png`,
                                  },
                                  `Fourthogo`
                                ),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                        u(E, {
                          children: u(M, {
                            height: 28,
                            y: (f?.y || 0) + 0 + 50.2 + 0,
                            children: u(x, {
                              className: `framer-1pnal96-container`,
                              "data-framer-name": `Logo 5`,
                              layoutDependency: F,
                              layoutId: `NOxdTSX7p-container`,
                              name: `Logo 5`,
                              nodeId: `NOxdTSX7p`,
                              rendersWithMotion: !0,
                              scopeId: `pyI5Y61eA`,
                              style: { filter: `none`, WebkitFilter: `none` },
                              variants: {
                                RvYwefv6I: {
                                  filter: `brightness(0) contrast(2) invert(1)`,
                                  WebkitFilter: `brightness(0) contrast(2) invert(1)`,
                                },
                              },
                              children: u(Y, {
                                height: `100%`,
                                id: `NOxdTSX7p`,
                                layoutId: `NOxdTSX7p`,
                                name: `Logo 5`,
                                RjHY3scMX: X(
                                  {
                                    pixelHeight: 82,
                                    pixelWidth: 410,
                                    src: `../../assets/images/FGRs57VIqVv8f6o8Tk6T5IIYL8.png`,
                                  },
                                  `Fifthogo`
                                ),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                        u(E, {
                          children: u(M, {
                            height: 28,
                            y: (f?.y || 0) + 0 + 50.2 + 0,
                            children: u(x, {
                              className: `framer-1xjna94-container`,
                              "data-framer-name": `Logo 6`,
                              layoutDependency: F,
                              layoutId: `Sfa72hi3t-container`,
                              name: `Logo 6`,
                              nodeId: `Sfa72hi3t`,
                              rendersWithMotion: !0,
                              scopeId: `pyI5Y61eA`,
                              style: { filter: `none`, WebkitFilter: `none` },
                              variants: {
                                RvYwefv6I: {
                                  filter: `brightness(0) contrast(2) invert(1)`,
                                  WebkitFilter: `brightness(0) contrast(2) invert(1)`,
                                },
                              },
                              children: u(Y, {
                                height: `100%`,
                                id: `Sfa72hi3t`,
                                layoutId: `Sfa72hi3t`,
                                name: `Logo 6`,
                                RjHY3scMX: X(
                                  {
                                    pixelHeight: 88,
                                    pixelWidth: 366,
                                    src: `../../assets/images/AIMSVje1JIVczKzZE97Em3GNiA.png`,
                                  },
                                  `Sithogo`
                                ),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                      ],
                    }),
                    u(m.div, {
                      className: `framer-8gpvbu`,
                      "data-framer-name": `Title Wrapper`,
                      layoutDependency: F,
                      layoutId: `XnqylHvks`,
                      children: u(m.div, {
                        className: `framer-1vreoya`,
                        "data-border": !0,
                        "data-framer-name": `Line`,
                        layoutDependency: F,
                        layoutId: `adlYZLNjP`,
                        style: {
                          "--border-bottom-width": `2px`,
                          "--border-color": `var(--token-f5343c22-1295-47dd-9840-7d3949d17980, rgba(26, 26, 26, 0.3))`,
                          "--border-left-width": `2px`,
                          "--border-right-width": `2px`,
                          "--border-style": `dotted`,
                          "--border-top-width": `2px`,
                        },
                        variants: {
                          RvYwefv6I: {
                            "--border-color": `var(--token-7b67c320-d9b4-46f9-8a37-a9371d19269b, rgba(251, 252, 248, 0.3))`,
                          },
                        },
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
          `.framer-Bbqzr.framer-cxt27m, .framer-Bbqzr .framer-cxt27m { display: block; }`,
          `.framer-Bbqzr.framer-je3bbi { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1209px; }`,
          `.framer-Bbqzr .framer-rwgmou, .framer-Bbqzr .framer-8gpvbu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
          `.framer-Bbqzr .framer-ubx8cn, .framer-Bbqzr .framer-1022bes, .framer-Bbqzr .framer-1vreoya { flex: 1 0 0px; height: 1px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; z-index: 1; }`,
          `.framer-Bbqzr .framer-1f1v6eg { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-Bbqzr .framer-ihz0ti { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-Bbqzr .framer-vgf4jg-container, .framer-Bbqzr .framer-11sches-container, .framer-Bbqzr .framer-nczyeq-container, .framer-Bbqzr .framer-n5rrkk-container, .framer-Bbqzr .framer-1pnal96-container, .framer-Bbqzr .framer-1xjna94-container { flex: none; height: auto; position: relative; width: auto; }`,
          ...re,
          `.framer-Bbqzr[data-border="true"]::after, .framer-Bbqzr [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-Bbqzr`
      )),
      ($.displayName = `Logo Tickers`),
      ($.defaultProps = { height: 111, width: 1209 }),
      y($, {
        variant: {
          options: [`oQA9WEfNu`, `RvYwefv6I`],
          optionTitles: [`Black`, `White`],
          title: `Variant`,
          type: F.Enum,
        },
      }),
      N(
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
            ],
          },
          ...Ee,
          ...C(ie),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = { load: (e, t) => (t.locale, Promise.allSettled([S(Y, {}, t)])) }));
  });
export { J as a, we as i, Fe as n, he as o, Y as r, $ as t };
//# sourceMappingURL=pyI5Y61eA.CeOy-5Nd.mjs.map
