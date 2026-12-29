/*!
 * Ultimate Scroll Animation Library (USAL) v2.0.1 - https://github.com/usaljs/usal
 * Copyright (c) 2025 Italo Almeida
 *
 * MIT License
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
var we = (() => {
  if (typeof globalThis < "u" && globalThis.USAL) return globalThis.USAL;
  if (typeof window > "u") {
    let e = function() {
      return arguments.length === 0 ? e.config() : e.config(arguments[0]);
    };
    return e.config = function() {
      return arguments.length === 0 ? {} : e;
    }, e.destroy = async () => {
    }, e.restart = async function() {
      return e;
    }, e.initialized = () => false, e.version = "2.0.1", e;
  }
  let f = { destroying: null, restarting: null, initialized: false, observers: () => {
  }, elements: /* @__PURE__ */ new Map(), config: { ...{ defaults: { animation: "fade", direction: "u", duration: 1e3, delay: 0, threshold: 10, splitDelay: 30, forwards: false, easing: "ease-out", blur: false, loop: "mirror" }, observersDelay: 50, once: false } } }, Ee = "*:not(:is(area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr,textarea,select,option,optgroup,script,style,title,iframe,object,video,audio,canvas,map,svg,math))", L = "data-usal", j = `${L}-id`, De = `[${L}]`, G = 0, q = 1, ue = 2, H = 3, fe = 4, P = 5, V = 6, de = 7, A = 8, D = 9, $ = 10, M = 11, pe = 12, B = 13, k = 14, K = 15, F = 1, Y = 2, R = 4, z = 8, W = "opacity", Z = "transform", J = "filter", Q = "perspective", X = "display", ee = "fontWeight", te = "none", ne = "inline-block", ke = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], Fe = 0, me = 1, Re = 2, he = 3, ve = 4, Le = ["fade", "zoomin", "zoomout", "flip", "slide"], se = () => `__usal${Date.now()}_${Math.random().toString(36).slice(2)}`;
  function Ge(e) {
    let t = e.getBoundingClientRect(), s = window.innerHeight, c = window.innerWidth;
    if (t.bottom <= 0 || t.top >= s || t.right <= 0 || t.left >= c || t.height <= 0 || t.width <= 0) return 0;
    let n = Math.min(t.bottom, s) - Math.max(t.top, 0), r = Math.min(t.right, c) - Math.max(t.left, 0);
    return n / t.height * (r / t.width);
  }
  function ge(e) {
    let t = window.getComputedStyle(e);
    return { [W]: t[W] || "1", [Z]: t[Z] || te, [J]: t[J] || te, [Q]: t[Q] || te, [ee]: t[ee] || "400" };
  }
  function S(e, t, s = false) {
    if (!e) return;
    if (f.destroying != null || s) {
      typeof e.getAnimations == "function" && e.getAnimations().filter((n) => n.id && n.id.startsWith("__usal")).forEach((n) => {
        n.cancel(), n.effect = null, n.timeline = null;
      }), delete e.__usalFragment, delete e.__usalOGStyle, delete e.__usalID;
      return;
    }
    let c = { ...t };
    delete c.offset, delete c.composite, delete c.easing, typeof e.getAnimations == "function" && e.getAnimations().filter((n) => n.id && n.id.startsWith("__usal_s_")).forEach((n) => {
      n.cancel(), n.effect = null, n.timeline = null;
    }), e.animate([c], { duration: 0, fill: "forwards", iterations: 1, id: `__usal_s_${se().slice(6)}` }), e.__usalFragment = 1;
  }
  let Pe = (e, t, s) => new Promise((c) => {
    requestAnimationFrame(() => {
      if (!t) {
        c();
        return;
      }
      t.getAnimations().filter((n) => n.id && n.id.startsWith("__usal")).forEach((n) => {
        n.cancel(), n.effect = null, n.timeline = null;
      }), s && (e?.config?.[A] && !e.config[A].includes("item") && (s = { ...s, [X]: ne }), S(t, s)), c();
    });
  });
  function ye(e) {
    if (e.config[M]) return;
    let t = e.element.__usalOGStyle;
    if (e.countData) {
      let s = e.countData.span;
      S(s, { [X]: "inline" });
    } else e.config[A] ? e.targets && e.targets().forEach(([s]) => {
      S(s, re(e.splitConfig || e.config, s.__usalOGStyle || t)[0]);
    }) : S(e.element, re(e.config, t)[0]);
    e.stop = false;
  }
  function ie(e, t, s, c) {
    let n = new RegExp(`(?:^|\\s)${e}-\\[([^\\]]+)\\]`), r = c.match(n);
    return r ? (t[s] = r[1], c.replace(r[0], " ")) : c;
  }
  function $e(e) {
    let t = [], s = "", c = 0;
    for (let n of e) n === "[" ? (c++, s += n) : n === "]" ? (c = Math.max(0, c - 1), s += n) : /\s/.test(n) && c === 0 ? s && (t.push(s), s = "") : s += n;
    return s && t.push(s), t;
  }
  let be = (e, t = null) => {
    let s = Le.indexOf(e);
    return s !== -1 ? s : t;
  }, _e = (e, t = null) => {
    if (!e) return t;
    let s = 0;
    for (let c of e) switch (c) {
      case "u":
        s |= F;
        break;
      case "d":
        s |= Y;
        break;
      case "l":
        s |= R;
        break;
      case "r":
        s |= z;
        break;
    }
    return s > 0 ? s : t;
  };
  function Te() {
    let e = new Array(16).fill(null);
    return e[B] = [], e[K] = "index", e;
  }
  function Ie(e) {
    let t = Te();
    e = ie("count", t, D, e), e = ie("easing", t, P, e), e = ie("line", t, k, e);
    let s = $e(e);
    for (let c of s) {
      let n = c.split("-"), r = n[0];
      if (t[G] === null && (t[G] = be(r), t[G] !== null)) {
        t[q] = _e(n[1]), t[B] = n.slice(1 + (t[q] ? 1 : 0)).filter((o) => !isNaN(o) && o !== "").map((o) => +o);
        continue;
      }
      switch (c) {
        case "once":
          t[de] = true;
          break;
        case "forwards":
          t[pe] = true;
          break;
        case "linear":
        case "ease":
        case "ease-in":
        case "ease-out":
        case "ease-in-out":
        case "step-start":
        case "step-end":
          t[P] = c;
          break;
        default:
          switch (r) {
            case "split":
              n[1] && (t[A] = (t[A] ?? "") + " " + c.slice(6));
              break;
            case "blur":
              n[1] ? t[V] = +n[1] : t[V] = true;
              break;
            case "loop":
              n[1] === "mirror" || n[1] === "jump" ? t[M] = n[1] : t[M] = true;
              break;
            case "text":
              (n[1] === "shimmer" || n[1] === "fluid") && (t[$] = n[1]);
              break;
            case "duration":
              n[1] && (t[ue] = +n[1]);
              break;
            case "delay":
              n[1] && (t[H] = +n[1]), n[2] && (t[K] = n[2]);
              break;
            case "threshold":
              n[1] && (t[fe] = +n[1]);
              break;
          }
      }
    }
    return t;
  }
  function Oe(e, t, s = false) {
    let c = e.replace(/\s/g, "").toLowerCase();
    function n(i, a, l, m) {
      let b = a && ["x", "y", "z"].includes(a) ? a.toUpperCase() : i === "rotate" ? "Z" : "";
      return `${i}${b}(${l}${m})`;
    }
    function r(i) {
      let a = /(\w|\w\w)([+-]\d+(?:\.\d+)?)/g, l = "", m = null, b = null, d = null, u = null, I = null, _;
      for (; (_ = a.exec(i)) !== null; ) {
        let [, x, w] = _, N = parseFloat(w), E = x[0], T = x[1];
        switch (E) {
          case "t":
            l += " " + n("translate", T, N, "%");
            break;
          case "r":
            l += " " + n("rotate", T, N, "deg");
            break;
          case "s":
            l += " " + n("scale", T, N, "");
            break;
          case "o":
            m = Math.max(0, Math.min(100, N)) / 100;
            break;
          case "b":
            b = `blur(${Math.max(0, N)}rem)`;
            break;
          case "g":
            u = `brightness(${Math.max(0, N) / 100})`;
            break;
          case "w":
            I = Math.max(0, N).toString();
            break;
          case "p":
            d = `${N}rem`;
            break;
        }
      }
      let O = {};
      return l && (O[Z] = l.trim()), m !== null && (O[W] = m), (b || u) && (O[J] = [b, u].filter(Boolean).join(" ")), I && (O[ee] = I), d && (O[Q] = d), O;
    }
    let o = /* @__PURE__ */ new Map();
    if (c.split("|").forEach((i, a) => {
      let l = i.match(/^(\d+)/), m = a === 0 ? 0 : l ? Math.max(0, Math.min(100, parseInt(l[1]))) : 100;
      o.set(m, r(i.replace(/^\d+/, "")));
    }), Object.keys(o.get(0)).length === 0 && o.set(0, t), o.size === 1) o.set(100, t);
    else {
      let i = [...o.keys()];
      if (o.size >= 3) {
        let l = Math.min(...i);
        o.set(0, o.get(l));
      }
      let a = Math.max(...i);
      o.set(100, o.get(a));
    }
    let g = Array.from(o.entries()).filter(([i, a]) => Object.keys(a).length > 0).sort((i, a) => i[0] - a[0]), y = g.map(([i, a]) => ({ offset: (5 + i * 0.9) / 100, ...a, ...s && { display: "inline-block" } })), p = { ...g[0][1], ...s && { display: "inline-block" } }, h = { ...g[g.length - 1][1], ...s && { display: "inline-block" } };
    return [{ offset: 0, ...p }, ...y, { offset: 1, ...h }];
  }
  function re(e, t) {
    if (!t) return;
    let s = e[A] && !e[A]?.includes("item");
    if (e[$] === "shimmer" ? e[k] = "o+50g+100|50o+100g+130|o+50g+100" : e[$] === "fluid" && (e[k] = "w+100|50w+900|w+100"), e[k]) return Oe(e[k], t, s);
    let c = e[G] ?? be(f.config.defaults.animation, Fe), n = e[q] ?? _e(f.config.defaults.direction, 1), r = e[V] ?? f.config.defaults.blur, o = e[B], g = o?.at(0), y = o?.at(-1), p = o?.at(1), h = "o+0";
    c === ve && (h = `o+${parseFloat(t[W]) * 100}`);
    let i = s ? 50 : 15, a = (y ?? i) / 100;
    if (c === me || c === Re) h += `s+${1 + (c === me ? -a : a)}`, g = null, p = o?.length === 2 ? null : p;
    else if (c === he) {
      let l = g ?? 90;
      if (n & (F | Y)) {
        let b = n & F ? l : -l;
        h += `rx${b > 0 ? "+" : ""}${b}`;
      }
      if (n & (R | z)) {
        let b = n & R ? -l : l;
        h += `ry${b > 0 ? "+" : ""}${b}`;
      }
      n & (F | Y | R | z) || (h += `ry+${l}`);
      let m = o?.length === 2 ? y : 25;
      h += `p+${m ?? 25}`;
    }
    if (c !== he && n && (n & z ? h += `tx-${g ?? i}` : n & R && (h += `tx+${g ?? i}`), n & Y ? h += `ty-${p ?? g ?? i}` : n & F && (h += `ty+${p ?? g ?? i}`)), r) {
      let l = r === true ? 0.625 : typeof r == "number" && !isNaN(r) ? Math.max(0, r) : 0.625;
      h += `b+${l}`;
    }
    return Oe(h, t, s);
  }
  function Ne(e, t = "index") {
    let s = null;
    function c() {
      if (s) return s;
      if (t === "index" || e.length === 0) return null;
      let n = e.map((l) => {
        let m = l.getBoundingClientRect();
        return { x: m.left + m.width / 2, y: m.top + m.height / 2 };
      }), r = n.reduce((l, m) => ({ minX: Math.min(l.minX, m.x), maxX: Math.max(l.maxX, m.x), minY: Math.min(l.minY, m.y), maxY: Math.max(l.maxY, m.y) }), { minX: 1 / 0, maxX: -1 / 0, minY: 1 / 0, maxY: -1 / 0 }), o = (r.minX + r.maxX) / 2, g = (r.minY + r.maxY) / 2, y = n.map((l, m) => {
        switch (t) {
          case "linear":
            return Math.hypot(l.x - r.minX, l.y - r.minY);
          case "center":
            return Math.hypot(l.x - o, l.y - g);
          case "edges":
            return Math.min(Math.abs(l.x - r.minX), Math.abs(l.x - r.maxX), Math.abs(l.y - r.minY), Math.abs(l.y - r.maxY));
          case "random":
            return Math.random();
          default:
            return m;
        }
      }), p = Math.min(...y), i = Math.max(...y) - p || 1, a = y.map((l) => (l - p) / i);
      return e[0]?.isConnected && t !== "random" && (s = a), a;
    }
    return (n) => {
      let r = n ?? 50;
      if (n === void 0 || t === "index") return e.map((y, p) => [y, p * r]);
      let o = c(), g = Math.max(0, e.length - 1);
      return e.map((y, p) => [y, o ? o[p] * g * r : p * r]);
    };
  }
  function Ye(e, t, s, c) {
    let n = [];
    if (t === "item") return Array.from(e.children).forEach((i) => {
      i.__usalOGStyle = ge(i), n.push(i);
    }), [Ne(n, s), null];
    function r(i) {
      let a = document.createElement("span");
      return a.textContent = i, a;
    }
    function o(i) {
      if (!i?.trim()) return i ? document.createTextNode(i) : null;
      let a = document.createElement("span");
      return i.split(/(\s+)/).forEach((m) => {
        if (!m) return;
        if (/\s/.test(m)) {
          a.appendChild(document.createTextNode(m));
          return;
        }
        if (t === "word") {
          let u = r(m);
          S(u, { [X]: ne }), a.appendChild(u), n.push(u);
          return;
        }
        let b = document.createElement("span");
        S(b, { [X]: ne, whiteSpace: "nowrap" });
        let d;
        if (typeof Intl < "u" && Intl.Segmenter) {
          let u = new Intl.Segmenter(void 0, { granularity: "grapheme" });
          d = Array.from(u.segment(m), (I) => I.segment);
        } else d = m.match(/\p{RI}\p{RI}|(?:\p{Emoji}(?:\u200D\p{Emoji})*)|(?:\P{M}\p{M}*)|./gsu) || [m];
        d.forEach((u) => {
          let I = r(u);
          b.appendChild(I), n.push(I);
        }), a.appendChild(b);
      }), a;
    }
    let g = [], y = 0, p = null, h = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, null, false);
    for (; h.nextNode(); ) h.currentNode.textContent.trim() && (g.push(h.currentNode), y++);
    return g.length && (p = []), g.forEach((i) => {
      if (!i.parentNode || !i.isConnected) {
        y--, y === 0 && c();
        return;
      }
      let a = o(i.textContent);
      a && (a.__usalFragment = 1), p.push(a), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          try {
            i.parentNode && i.parentNode.replaceChild(a, i);
          } finally {
            y--, y === 0 && c();
          }
        });
      });
    }), [Ne(n, s), p];
  }
  function ze(e, t, s, c) {
    let n = t[D].trim(), r = n.startsWith("-"), o = n.replace(/[^\d\s,.]/g, "").trim(), g = [",", ".", " "].filter((d) => o.includes(d)), y = g.map((d) => ({ s: d, p: o.lastIndexOf(d) })).sort((d, u) => u.p - d.p), p, h = 0, i = "", a = "";
    if (g.length === 0) p = parseFloat(o);
    else if (g.length === 1) {
      let d = g[0], u = o.split(d).length - 1, I = o.lastIndexOf(d), _ = o.substring(0, I), O = o.substring(I + 1);
      !(d === " " || u > 1 || O.length === 3 && (d === "," || _ !== "0")) && O.length > 0 ? (a = d, h = O.length, p = parseFloat(o.replace(d, "."))) : (i = d, p = parseFloat(o.split(i).join("")));
    } else {
      a = y[0].s, i = y[1].s;
      let d = o.split(i).join("").replace(a, ".");
      p = parseFloat(d), h = o.substring(y[0].p + 1).replace(/\D/g, "").length;
    }
    isNaN(p) && (p = 0), r && p > 0 && (p = -p);
    let l = null, m = null;
    function b(d) {
      if (!l) if (d.nodeType === Node.TEXT_NODE) {
        let u = d.textContent, I = u.indexOf(t[D]);
        if (I !== -1) {
          let _ = u.substring(0, I), O = u.substring(I + t[D].length);
          m = document.createElement("span"), m.__usalFragment = 1, m.__usalOriginalText = u, _ && m.appendChild(document.createTextNode(_)), l = document.createElement("span"), l.textContent = n, m.appendChild(l), O && m.appendChild(document.createTextNode(O)), s.textWrappers = [m], requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              try {
                d.parentNode && d.parentNode.replaceChild(m, d);
              } finally {
                c();
              }
            });
          });
        }
      } else d.nodeType === Node.ELEMENT_NODE && Array.from(d.childNodes).forEach(b);
    }
    return b(e), l ? (s.countData = { value: p, decimals: h, span: l, thousandSep: i, decimalSep: a }, true) : (c(), false);
  }
  function We(e, t) {
    let { duration: s, easing: c } = t, { value: n, decimals: r, span: o, thousandSep: g, decimalSep: y } = e, p = 0, h = "idle", i = 1;
    function a(d) {
      switch (d) {
        case "linear":
          return (u) => u;
        case "step-start":
          return (u) => u > 0 ? 1 : 0;
        case "step-end":
          return (u) => u >= 1 ? 1 : 0;
        case "ease":
          return (u) => u === 0 ? 0 : u === 1 ? 1 : u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        case "ease-in":
          return (u) => u * u * u;
        case "ease-out":
          return (u) => 1 - Math.pow(1 - u, 3);
        case "ease-in-out":
          return (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        default: {
          let u = d?.match(/cubic-bezier\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/);
          if (u) {
            let [, _, O, x, w] = u.map(Number), N = (T) => 3 * (1 - T) * (1 - T) * T * _ + 3 * (1 - T) * T * T * x + T * T * T, E = (T) => 3 * (1 - T) * (1 - T) * T * O + 3 * (1 - T) * T * T * w + T * T * T;
            return (T) => {
              if (T <= 0) return 0;
              if (T >= 1) return 1;
              let Se = 0, Me = 1, v = T;
              for (let Ce = 0; Ce < 12; Ce++) {
                let xe = N(v) - T;
                if (Math.abs(xe) < 1e-4) break;
                xe > 0 ? Me = v : Se = v, v = (Se + Me) / 2;
              }
              return E(v);
            };
          }
          let I = d?.match(/steps\(\s*(\d+)/);
          if (I) {
            let _ = Math.max(1, parseInt(I[1], 10));
            return (O) => Math.min(1, Math.floor(O * _) / _);
          }
          return (_) => _ < 0.5 ? 4 * _ * _ * _ : 1 - Math.pow(-2 * _ + 2, 3) / 2;
        }
      }
    }
    let l = a(c);
    function m(d) {
      let u = d < 0, I = Math.abs(d), _ = (r > 0 ? I.toFixed(r) : Math.floor(I).toString()).split(".");
      if (g && _[0].length > 3) {
        let x = _[0].split("").reverse();
        _[0] = x.reduce((w, N, E) => E > 0 && E % 3 === 0 ? N + g + w : N + w, "");
      }
      let O = _.length > 1 && y ? _[0] + y + _[1] : _[0];
      return u ? "-" + O : O;
    }
    function b(d) {
      let u = Math.max(0, Math.min(1, d / s));
      if (u <= 0.06) o.textContent = m(0);
      else if (u >= 0.94) o.textContent = m(n);
      else {
        let I = (u - 0.05) / 0.9, _ = l(I), O = n * _;
        o.textContent = m(O);
      }
      (u >= 1 && i > 0 || u <= 0 && i < 0) && (h = "finished");
    }
    return { tick(d, u = false) {
      (u && h !== "paused" || h === "running") && (h = "running", p = p + (i > 0 ? d : -d), p = Math.max(0, Math.min(s, p)), b(p));
    }, play() {
      h === "finished" || h === "running" || (h = "running");
    }, pause() {
      h === "running" && (h = "paused");
    }, cancel() {
      p = s * 0.95, b(p), h = "finished";
    }, persist() {
    }, get playState() {
      return h;
    }, get currentTime() {
      return p;
    }, set currentTime(d) {
      p = Math.max(0, Math.min(s, d)), b(p);
    }, get playbackRate() {
      return i;
    }, set playbackRate(d) {
      i = d;
    } };
  }
  class Xe {
    reset() {
      this.rafId = null, this.lastTickTime = null, this.virtualTime = 0, this.animations = /* @__PURE__ */ new Map();
    }
    constructor(t) {
      this.data = t, this.reset();
    }
    timeToSayGoodbye() {
      return this.animations.size !== 0 ? false : (cancelAnimationFrame(this.rafId), this.reset(), this.data.resolve(), true);
    }
    cleanupAnimation(t) {
      t.forEach(([s, c]) => {
        let n = () => {
          this.animations.delete(s), this.timeToSayGoodbye();
        };
        this.data.countData ? (s.cancel(), n()) : Pe(this.data, c.element, c.originalStyle).then(() => {
          n();
        });
      });
    }
    prepare(t) {
      let s = [], c = [];
      for (let [n, r] of this.animations) {
        if (this.data.stop) {
          s.push([n, r]);
          continue;
        }
        n.tick?.(t, r.loop);
        let o = n.currentTime / r.duration;
        if (!r.loop && (o >= 0.95 || n.playState === "finished")) {
          s.push([n, r]);
          continue;
        } else !r.waiting && !r.pendingPlay && (o >= 0.95 && r.playbackRate > 0 || o <= 0.05 && r.playbackRate < 0) && (r.playbackRate < 0 ? n.currentTime = r.duration * 0.03 : n.currentTime = r.duration * 0.97, n.pause(), r.waiting = true);
        r.pendingPlay && this.virtualTime >= r.playAt && (r.pendingPlay = false, n.play()), c.push(r);
      }
      return { toCleanup: s, toAnimate: c };
    }
    animate(t) {
      if (t.length > 0 && t.every((s) => s.waiting)) {
        let s = t[0].loop === "jump", c = s ? 1 : -t[0].playbackRate, n = t.map((o) => o.staggerDelay), r = Math.max(...n);
        t.forEach((o) => {
          s && (o.animation.currentTime = o.duration * 0.03), o.animation.playbackRate = c, o.playbackRate = c, o.waiting = false;
          let g = o.staggerDelay;
          c < 0 && (g = r - o.staggerDelay), !o.hasStarted && o.initialDelay > 0 && (o.hasStarted = true, g += o.initialDelay), g === 0 ? o.animation.play() : (o.playAt = this.virtualTime + g, o.pendingPlay = true);
        });
      }
    }
    tick() {
      let t = performance.now(), s = Math.min(t - (this.lastTickTime ?? t), 16.67);
      this.virtualTime += s, this.lastTickTime = t;
      let { toCleanup: c, toAnimate: n } = this.prepare(s);
      this.cleanupAnimation(c), this.animate(n), this.timeToSayGoodbye() || (this.rafId = requestAnimationFrame(() => this.tick()));
    }
    add(t, s, c, n = 0, r = 0) {
      let o = Math.max(0, ((this.data.config[ue] ?? f.config.defaults.duration ?? 1e3) + 1) / 0.9), g = this.data.config[P] ?? f.config.defaults.easing, y = this.data.config[pe] ?? f.config.defaults.forwards ?? false, p = f.config.defaults.loop ?? "mirror", h = this.data.config[M] === true ? p : this.data.config[M], i = { duration: o, easing: g, fill: "forwards" }, a = [];
      this.data.config[$] && (h = h ?? p, i.easing = this.data.config[P] ?? "linear"), a = re(s, c), y && (c = a[a.length - 1]), i = { ...i, delay: 0, id: se() };
      let l = this.data.countData ? We(this.data.countData, i) : t.animate(a, i);
      l.persist(), l.currentTime = o * 0.03, l.pause(), this.animations.set(l, { animation: l, element: t, duration: o, staggerDelay: r, initialDelay: n, originalStyle: c, loop: h, playbackRate: -1, waiting: true, hasStarted: false });
    }
    letsGo() {
      let { element: t, config: s, targets: c, splitConfig: n } = this.data, r = Math.max(0, s[H] ?? f.config.defaults.delay ?? 0), o = t.__usalOGStyle, g = Math.max(0, n[H] ?? f.config.defaults.splitDelay ?? 0), y = c?.()?.length || (o ? 0 : 1);
      c ? c(g).forEach(([p, h]) => {
        let i = p.__usalOGStyle || o;
        i && (y--, this.add(p, this.data.splitConfig, i, r, parseInt(h)));
      }) : o && this.add(t, s, o, r), y === 0 && !this.rafId && this.tick();
    }
  }
  function Ae(e) {
    e.stop || (e.hasAnimated = true, e.processing = new Promise((t) => {
      e.resolve = t, e.controller.letsGo();
    }).then(() => {
      e.onfinish(), e.processing = null, e.stop = true;
    }));
  }
  function ae(e, t = null) {
    if (e.config[M] || e.processing !== null || e.hasAnimated && (e.config[de] ?? f.config.once)) return;
    let s = t ?? Ge(e.element);
    if (e.stop && s < 0.01) {
      ye(e);
      return;
    }
    let c = Math.max(0, Math.min(1, (e.config[fe] ?? f.config.defaults.threshold) / 100));
    s >= c && Ae(e);
  }
  let oe = (e) => new Promise((t) => {
    e.onfinish = () => {
      e.onfinish = () => {
      }, requestAnimationFrame(() => requestAnimationFrame(() => {
        e.targets && e.targets().forEach(([s]) => {
          s.__usalOGStyle && S(s, s.__usalOGStyle, true);
        }), e.textWrappers && e.textWrappers.forEach((s) => {
          if (s?.parentNode) {
            let c = document.createTextNode(s.__usalOriginalText ?? s.textContent);
            c.__usalFragment = 1, s.parentNode.replaceChild(c, s);
          }
        }), e.element.__usalOGStyle && S(e.element, e.element.__usalOGStyle, true), t();
      }));
    }, e.processing === null ? e.onfinish() : e.stop = true;
  });
  function le(e, t) {
    if (e.__usalProcessing) return;
    let s = e.getAttribute(L) || "";
    s = s.replace(/\/\/[^\n\r]*/g, "").replace(/\/\*.*?\*\//gs, "").trim().toLowerCase(), !e.__usalID && s !== "" && (e.__usalOGStyle = ge(e), e.__usalID = e.getAttribute(j) ?? se());
    let c = f.elements.get(e.__usalID);
    if (c) {
      s !== c.configString && (e.__usalProcessing = true, f.elements.delete(e.__usalID), t.unobserve(e), oe(c).then(() => {
        delete e.__usalProcessing, le(e, t);
      }));
      return;
    }
    if (s === "") return;
    let n = Ie(s), r = { element: e, config: n, splitConfig: [...n], configString: s, targets: null, state: null, stop: false, hasAnimated: false, processing: null, countData: null, onfinish: () => {
    }, controller: null, resolve: () => {
    }, textWrappers: null };
    f.elements.set(e.__usalID, r);
    let o = n[A]?.split(" ").find((g) => ["word", "letter", "item"].includes(g));
    r.processing = new Promise((g) => {
      let y = false;
      if (n[D]) ze(e, n, r, g);
      else if (o) {
        let p = Ie(n[A]), h = Te();
        r.splitConfig = n.map((l, m) => {
          let b = p[m], d = h[m];
          return Array.isArray(b) && Array.isArray(d) ? b.length > 0 ? b : l : b !== d ? b : l;
        });
        let [i, a] = Ye(e, o, r.splitConfig[K], g);
        r.targets = i, r.textWrappers = a, y = a === null;
      } else y = true;
      y && g();
    }).then(() => {
      r.stop ? r.onfinish() : (f.elements.set(e.__usalID, r), r.controller = new Xe(r), ye(r), requestAnimationFrame(async () => {
        if (r.stop) {
          r.onfinish();
          return;
        }
        n[M] ? Ae(r) : (ae(r), t.observe(e));
      })), r.processing = null;
    });
  }
  function Ue() {
    let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = 0, n = null, r = new IntersectionObserver((i) => {
      for (let a of i) {
        let l = f.elements.get(a.target.__usalID || a.target.getAttribute(j));
        l && ae(l, a.intersectionRatio);
      }
    }, { threshold: ke });
    function o(i = document.body, a = /* @__PURE__ */ new Set()) {
      if (!i || a.has(i)) return a;
      a.add(i);
      for (let l of i.querySelectorAll(Ee)) l.shadowRoot && !a.has(l.shadowRoot) && o(l.shadowRoot, a);
      return a;
    }
    function g(i) {
      let a = new MutationObserver(h);
      a.observe(i, { childList: true, subtree: true, attributes: true }), e.add(a);
      let l = new ResizeObserver(h);
      (i === document.body || i.host) && (l.observe(i === document.body ? i : i.host), t.add(l));
    }
    function y() {
      for (let [a, l] of f.elements) {
        if (!l || !l.element) {
          f.elements.delete(a);
          continue;
        }
        l.element.isConnected ? ae(l) : (f.elements.delete(a), r.unobserve(l.element), oe(l));
      }
      for (let a of s) a !== document.body && a.host && !a.host.isConnected && s.delete(a);
      let i = o();
      for (let a of i) {
        s.has(a) || (g(a), s.add(a));
        let l = a.querySelectorAll?.(De);
        for (let m of l) le(m, r);
      }
      c = Date.now();
    }
    function p(i) {
      if (i.type === "attributes") {
        let a = i.attributeName;
        return (a === L || a === j) && le(i.target, r), true;
      }
      if (i.target?.__usalFragment) return true;
      if (i.type === "childList") {
        let a = [...i.addedNodes, ...i.removedNodes];
        if (a.length > 0 && a.every((l) => !!l.__usalFragment)) return true;
      }
      return false;
    }
    function h(i) {
      if (!(Array.isArray(i) ? i : [i]).some((b) => !p(b))) return;
      let m = Date.now() - c;
      m >= f.config.observersDelay ? y() : (n && clearTimeout(n), n = setTimeout(() => {
        y();
      }, Math.max(0, f.config.observersDelay - m)));
    }
    return y(), () => {
      clearTimeout(n), e.forEach((i) => i.disconnect()), t.forEach((i) => i.disconnect()), r.disconnect(), e.clear(), t.clear(), s.clear();
    };
  }
  function U() {
    f.initialized || (f.initialized = true, f.observers = Ue());
  }
  let ce = { config(e = {}) {
    if (arguments.length === 0) return { ...f.config, defaults: { ...f.config.defaults } };
    if (!e || typeof e != "object") return C;
    let t = { ...e };
    return t.defaults && (t.defaults = { ...f.config.defaults, ...t.defaults }), Object.assign(f.config, t), C;
  }, async destroy() {
    return f.initialized ? (f.destroying != null || (f.destroyTimer && clearTimeout(f.destroyTimer), f.destroying = new Promise((e) => {
      f.destroyTimer = setTimeout(async () => {
        f.destroyTimer = null, f.observers();
        let t = Array.from(f.elements.values());
        await Promise.all(t.map((s) => oe(s))), f.elements.clear(), f.observers = () => {
        }, f.initialized = false, f.destroying = null, e();
      }, 50);
    })), f.destroying) : Promise.resolve();
  }, async restart() {
    return f.restarting != null || (f.destroyTimer && (clearTimeout(f.destroyTimer), f.destroyTimer = null), f.restartTimer && clearTimeout(f.restartTimer), f.restarting = new Promise((e) => {
      f.restartTimer = setTimeout(() => {
        f.restartTimer = null, C.destroy().then(() => new Promise((t) => {
          requestAnimationFrame(() => {
            document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
              U(), t(C);
            }, { once: true }) : (U(), t(C));
          });
        })).then(e).finally(() => {
          f.restarting = null;
        });
      }, 50);
    })), f.restarting;
  }, initialized: () => f.initialized, version: "2.0.1" }, C = function(t) {
    return arguments.length === 0 ? ce.config() : ce.config(t);
  };
  return Object.assign(C, ce), document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", U, { once: true }) : requestAnimationFrame(U), C;
})();
typeof globalThis < "u" && !globalThis.USAL && (globalThis.USAL = we);
var qe = we;
export { qe as default };
