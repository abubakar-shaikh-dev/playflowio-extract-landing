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
  l,
  o as u,
} from "./react.C9ZRtJmI.mjs";
import { C as d, a as f, r as p, t as m } from "./motion.CahoPNCh.mjs";
import {
  A as h,
  H as g,
  J as _,
  N as v,
  St as y,
  T as b,
  Tt as x,
  V as S,
  g as C,
  gt as w,
  k as T,
  o as E,
  st as D,
  wt as O,
} from "./framer.BNS-BwaK.mjs";
import { c as k, d as A, l as j, u as M } from "./shared-lib.DyvHcO0e.mjs";
var N,
  P,
  F,
  I,
  L,
  R,
  z,
  B = e(() => {
    (u(),
      _(),
      n(),
      (N = `var(--framer-icon-mask)`),
      (P = o(function (e, t) {
        return c(`svg`, { ...e, ref: t, children: e.children });
      })),
      (F = d.create(P)),
      (I = o((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? c(F, { ...a, layoutId: r, ref: t, children: i })
          : c(`svg`, { ...a, ref: t, children: i });
      })),
      (L = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 7.5 7.5 L 0 15 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="15px" id="G7JipcseD" transform="translate(9 4.5)" width="7.5px"/><path d="M 0 0 L 7.5 7.5 L 0 15" fill="transparent" height="15px" id="qoOYEIyEO" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(9 4.5)" width="7.5px"/></svg>`),
      (R = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (z = x(
        o(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: s,
              qxTvv_EBh: l,
              ...u
            } = R(e),
            d = y(`3166100823`, L);
          return c(I, {
            ...u,
            className: v(`framer-eivmu`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": l, "--21h8s6": o, "--pgex8v": s, ...n },
            viewBox: `0 0 24 24`,
            children: c(`use`, { href: d }),
          });
        }),
        [
          `.framer-eivmu { -webkit-mask: ${N}; aspect-ratio: 1; display: block; mask: ${N}; width: 24px; }`,
        ],
        `framer-eivmu`
      )),
      (z.displayName = `Caret Right`),
      h(z, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: E.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: E.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: E.Number,
        },
      }));
  });
function V(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ee = e(() => {
    (u(),
      _(),
      m(),
      n(),
      B(),
      A(),
      (H = S(z)),
      (U = { fDVZcanAq: { hover: !0 }, NDUgktqea: { hover: !0 }, Vh9z0dyqm: { hover: !0 } }),
      (W = [`fDVZcanAq`, `NDUgktqea`, `Vh9z0dyqm`]),
      (G = `framer-V9URR`),
      (K = {
        fDVZcanAq: `framer-v-16mw4jr`,
        NDUgktqea: `framer-v-19kfeom`,
        Vh9z0dyqm: `framer-v-1nuuc9s`,
      }),
      (q = { delay: 0, duration: 0.4, ease: [0.6, 0, 0.4, 1], type: `tween` }),
      (J = ({ value: e, children: t }) => {
        let n = i(f),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return c(f.Provider, { value: o, children: t });
      }),
      (Y = { "Ver 2": `NDUgktqea`, "Ver 3": `Vh9z0dyqm`, Ver1: `fDVZcanAq` }),
      (X = d.create(r)),
      (Z = ({ height: e, id: t, link: n, text: r, width: i, ...a }) => ({
        ...a,
        Nf07IDQiu: r ?? a.Nf07IDQiu ?? `Contact us`,
        p2PAKPGEq: n ?? a.p2PAKPGEq,
        variant: Y[a.variant] ?? a.variant ?? `fDVZcanAq`,
      })),
      (Q = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = x(
        o(function (e, n) {
          let i = t(null),
            a = n ?? i,
            o = s(),
            { activeLocale: u, setLocale: f } = w();
          D();
          let {
              style: m,
              className: h,
              layoutId: g,
              variant: _,
              Nf07IDQiu: y,
              p2PAKPGEq: x,
              ...S
            } = Z(e),
            {
              baseVariant: T,
              classNames: E,
              clearLoadingGesture: A,
              gestureHandlers: j,
              gestureVariant: M,
              isLoading: N,
              setGestureState: P,
              setVariant: F,
              variants: I,
            } = O({
              cycleOrder: W,
              defaultVariant: `fDVZcanAq`,
              enabledGestures: U,
              ref: a,
              variant: _,
              variantClassNames: K,
            }),
            L = Q(e, I),
            R = v(G, k),
            B = () => !(M === `Vh9z0dyqm-hover` || T === `Vh9z0dyqm`);
          return c(p, {
            id: g ?? o,
            children: c(X, {
              animate: I,
              initial: !1,
              children: c(J, {
                value: q,
                children: c(C, {
                  href: x,
                  motionChild: !0,
                  nodeId: `fDVZcanAq`,
                  openInNewTab: !0,
                  scopeId: `DaOhErtKh`,
                  children: l(d.a, {
                    ...S,
                    ...j,
                    className: `${v(R, `framer-16mw4jr`, h, E)} framer-kiib9`,
                    "data-border": !0,
                    "data-framer-name": `Ver1`,
                    layoutDependency: L,
                    layoutId: `fDVZcanAq`,
                    ref: a,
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
                      boxShadow: `none`,
                      ...m,
                    },
                    variants: {
                      "fDVZcanAq-hover": {
                        backgroundColor: `var(--token-3dc81b8d-dc56-4df3-a0d4-74b620fc1a52, rgb(241, 242, 237))`,
                        boxShadow: `none`,
                      },
                      "NDUgktqea-hover": {
                        backgroundColor: `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                        boxShadow: `none`,
                      },
                      "Vh9z0dyqm-hover": {
                        backgroundColor: `var(--token-5e3117c8-4861-4b5d-b1c4-401d530af3a8, rgba(26, 26, 26, 0.7))`,
                      },
                      NDUgktqea: {
                        backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                      },
                      Vh9z0dyqm: {
                        backgroundColor: `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(26, 26, 26))`,
                        boxShadow: `0px 4px 145px 0px rgba(0, 0, 0, 0.08)`,
                      },
                    },
                    ...V(
                      {
                        "fDVZcanAq-hover": { "data-framer-name": void 0 },
                        "NDUgktqea-hover": { "data-framer-name": void 0 },
                        "Vh9z0dyqm-hover": { "data-framer-name": void 0 },
                        NDUgktqea: { "data-framer-name": `Ver 2` },
                        Vh9z0dyqm: { "data-framer-name": `Ver 3` },
                      },
                      T,
                      M
                    ),
                    children: [
                      c(b, {
                        __fromCanvasComponent: !0,
                        children: c(r, {
                          children: c(d.p, {
                            className: `framer-styles-preset-s9koru`,
                            "data-styles-preset": `DgFpGq9YU`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24)))`,
                            },
                            children: `Contact us`,
                          }),
                        }),
                        className: `framer-hwmpo3`,
                        "data-framer-name": `Text`,
                        fonts: [`Inter`],
                        layoutDependency: L,
                        layoutId: `hIdQ2elxK`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: y,
                        variants: {
                          NDUgktqea: {
                            "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                          },
                          Vh9z0dyqm: {
                            "--extracted-r6o4lv": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...V(
                          {
                            NDUgktqea: {
                              children: c(r, {
                                children: c(d.p, {
                                  className: `framer-styles-preset-s9koru`,
                                  "data-styles-preset": `DgFpGq9YU`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246)))`,
                                  },
                                  children: `Contact us`,
                                }),
                              }),
                            },
                            Vh9z0dyqm: {
                              children: c(r, {
                                children: c(d.p, {
                                  className: `framer-styles-preset-s9koru`,
                                  "data-styles-preset": `DgFpGq9YU`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246)))`,
                                  },
                                  children: `Contact us`,
                                }),
                              }),
                            },
                          },
                          T,
                          M
                        ),
                      }),
                      B() &&
                        c(z, {
                          animated: !0,
                          className: `framer-h6lavh`,
                          layoutDependency: L,
                          layoutId: `gsi7Peinp`,
                          style: {
                            "--1m6trwb": 0,
                            "--21h8s6": `var(--token-6f627089-f1cf-470c-851f-c2e946aa11be, rgb(24, 24, 24))`,
                            "--pgex8v": 2.5,
                          },
                          variants: {
                            NDUgktqea: {
                              "--21h8s6": `var(--token-80a8d145-6441-45f3-b6d6-b89fd0a26380, rgb(248, 248, 246))`,
                            },
                          },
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
          `.framer-V9URR.framer-kiib9, .framer-V9URR .framer-kiib9 { display: block; }`,
          `.framer-V9URR.framer-16mw4jr { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 14px 14px 14px 16px; position: relative; text-decoration: none; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-V9URR .framer-hwmpo3 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-V9URR .framer-h6lavh { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 12px); position: relative; width: 12px; }`,
          `.framer-V9URR.framer-v-1nuuc9s.framer-16mw4jr { justify-content: center; width: 300px; }`,
          `.framer-V9URR.framer-v-1nuuc9s.hover .framer-hwmpo3 { z-index: 1; }`,
          ...j,
          `.framer-V9URR[data-border="true"]::after, .framer-V9URR [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-V9URR`
      )),
      ($.displayName = `Main Button`),
      ($.defaultProps = { height: 49, width: 125 }),
      h($, {
        variant: {
          options: [`fDVZcanAq`, `NDUgktqea`, `Vh9z0dyqm`],
          optionTitles: [`Ver1`, `Ver 2`, `Ver 3`],
          title: `Variant`,
          type: E.Enum,
        },
        Nf07IDQiu: {
          defaultValue: `Contact us`,
          displayTextArea: !1,
          title: `Text`,
          type: E.String,
        },
        onNf07IDQiuChange: { changes: `Nf07IDQiu`, type: E.ChangeHandler },
        p2PAKPGEq: { title: `Link`, type: E.Link },
      }),
      T(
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
          ...H,
          ...g(M),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
export { ee as n, $ as t };
//# sourceMappingURL=DaOhErtKh.BApJfwgd.mjs.map
