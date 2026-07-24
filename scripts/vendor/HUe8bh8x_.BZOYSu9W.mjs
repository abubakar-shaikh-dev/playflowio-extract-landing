import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  E as n,
  I as r,
  M as i,
  N as a,
  _ as o,
  b as s,
  c,
  o as l,
} from "./react.C9ZRtJmI.mjs";
import { C as u, a as d, r as f, t as p } from "./motion.CahoPNCh.mjs";
import {
  A as m,
  At as h,
  H as g,
  J as _,
  N as v,
  O as y,
  T as b,
  Tt as x,
  gt as S,
  k as C,
  o as w,
  st as T,
  wt as E,
} from "./framer.BNS-BwaK.mjs";
import { d as D, f as O, l as k, u as A } from "./ujTJFhzuR.BhCzKjvX.mjs";
function j(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U = e(() => {
    (l(),
      _(),
      p(),
      n(),
      O(),
      (M = h(u.div)),
      (N = [`LBH0SfEXQ`, `S1QcFzWsg`]),
      (P = `framer-LlNoQ`),
      (F = { LBH0SfEXQ: `framer-v-iszru0`, S1QcFzWsg: `framer-v-thkuzx` }),
      (I = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (L = ({ value: e, children: t }) => {
        let n = i(d),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return c(d.Provider, { value: o, children: t });
      }),
      (R = { "Black dot": `LBH0SfEXQ`, "View more": `S1QcFzWsg` }),
      (z = u.create(r)),
      (B = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: R[r.variant] ?? r.variant ?? `LBH0SfEXQ`,
      })),
      (V = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (H = x(
        o(function (e, n) {
          let i = t(null),
            a = n ?? i,
            o = s(),
            { activeLocale: l, setLocale: d } = S();
          T();
          let { style: p, className: m, layoutId: h, variant: g, ..._ } = B(e),
            {
              baseVariant: x,
              classNames: C,
              clearLoadingGesture: w,
              gestureHandlers: D,
              gestureVariant: O,
              isLoading: A,
              setGestureState: R,
              setVariant: H,
              variants: U,
            } = E({
              cycleOrder: N,
              defaultVariant: `LBH0SfEXQ`,
              ref: a,
              variant: g,
              variantClassNames: F,
            }),
            W = V(e, U),
            G = v(P, k),
            K = () => x === `S1QcFzWsg`;
          return c(f, {
            id: h ?? o,
            children: c(z, {
              animate: U,
              initial: !1,
              children: c(L, {
                value: I,
                children: c(u.div, {
                  ..._,
                  ...D,
                  className: v(G, `framer-iszru0`, m, C),
                  "data-framer-name": `Black dot`,
                  layoutDependency: W,
                  layoutId: `LBH0SfEXQ`,
                  ref: a,
                  style: {
                    backdropFilter: `none`,
                    backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                    borderBottomLeftRadius: 100,
                    borderBottomRightRadius: 100,
                    borderTopLeftRadius: 100,
                    borderTopRightRadius: 100,
                    WebkitBackdropFilter: `none`,
                    ...p,
                  },
                  variants: {
                    S1QcFzWsg: {
                      backdropFilter: `blur(9px)`,
                      borderBottomLeftRadius: 20,
                      borderBottomRightRadius: 20,
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                      WebkitBackdropFilter: `blur(9px)`,
                    },
                  },
                  ...j({ S1QcFzWsg: { "data-framer-name": `View more` } }, x, O),
                  children:
                    K() &&
                    c(M, {
                      className: `framer-sblk11`,
                      layoutDependency: W,
                      layoutId: `F20DCnCnr`,
                      tickerEffectAlign: `center`,
                      tickerEffectDirectionModifier: `default`,
                      tickerEffectDraggable: !1,
                      tickerEffectEnabled: !0,
                      tickerEffectGap: `8px`,
                      tickerEffectHoverModifier: 100,
                      tickerEffectOverflow: `visible`,
                      tickerEffectPosition: `absolute`,
                      tickerEffectStackDirection: `row`,
                      tickerEffectVelocity: 50,
                      ...j({ S1QcFzWsg: { tickerEffectPosition: `relative` } }, x, O),
                      children: c(y, {
                        children:
                          K() &&
                          c(b, {
                            __fromCanvasComponent: !0,
                            children: c(r, {
                              children: c(u.p, {
                                className: `framer-styles-preset-1cz70xf`,
                                "data-styles-preset": `XPfikvfqT`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248)))`,
                                },
                                children: `View more`,
                              }),
                            }),
                            className: `framer-z6hy8h`,
                            fonts: [`Inter`],
                            layoutDependency: W,
                            layoutId: `O3xpOrTsO`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(251, 252, 248))`,
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                      }),
                    }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-LlNoQ.framer-1re0o56, .framer-LlNoQ .framer-1re0o56 { display: block; }`,
          `.framer-LlNoQ.framer-iszru0 { height: 8px; position: relative; width: 8px; }`,
          `.framer-LlNoQ .framer-sblk11 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: auto; justify-content: flex-start; left: 0px; overflow: visible; padding: 0px; position: absolute; top: 0px; width: 65px; }`,
          `.framer-LlNoQ .framer-z6hy8h { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-LlNoQ.framer-v-thkuzx.framer-iszru0 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 8px 12px 8px 12px; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-LlNoQ.framer-v-thkuzx .framer-sblk11 { height: min-content; left: unset; position: relative; top: unset; }`,
          ...A,
        ],
        `framer-LlNoQ`
      )),
      (H.displayName = `Cursor`),
      (H.defaultProps = { height: 8, width: 8 }),
      m(H, {
        variant: {
          options: [`LBH0SfEXQ`, `S1QcFzWsg`],
          optionTitles: [`Black dot`, `View more`],
          title: `Variant`,
          type: w.Enum,
        },
      }),
      C(
        H,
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
          ...g(D),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
export { U as n, H as t };
//# sourceMappingURL=HUe8bh8x_.BZOYSu9W.mjs.map
