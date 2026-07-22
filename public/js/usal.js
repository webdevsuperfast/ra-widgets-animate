var Ie = (() => {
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
    }, e.initialized = () => false, e.version = "2.0.0", e;
  }
  let d = { destroying: null, restarting: null, initialized: false, observers: () => {
  }, elements: /* @__PURE__ */ new Map(), config: { ...{ defaults: { animation: "fade", direction: "u", duration: 1e3, delay: 0, threshold: 10, splitDelay: 30, forwards: false, easing: "ease-out", blur: false, loop: "mirror" }, observersDelay: 50, once: false } } }, Ae = "*:not(:is(area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr,textarea,select,option,optgroup,script,style,title,iframe,object,video,audio,canvas,map,svg,math))", k = "data-usal", U = `${k}-id`, Ne = `[${k}]`, F = 0, z = 1, oe = 2, W = 3, le = 4, R = 5, X = 6, ce = 7, I = 8, C = 9, v = 10, S = 11, ue = 12, q = 13, E = 14, j = 15, M = 1, L = 2, x = 4, G = 8, P = "opacity", H = "transform", V = "filter", B = "perspective", $ = "display", K = "fontWeight", Z = "none", J = "inline-block", Se = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], we = 0, fe = 1, Ce = 2, de = 3, Ee = 4, Me = ["fade", "zoomin", "zoomout", "flip", "slide"], Q = () => `__usal${Date.now()}_${Math.random().toString(36).slice(2)}`;
  function xe(e) {
    let t = e.getBoundingClientRect(), s = window.innerHeight, c = window.innerWidth;
    if (t.bottom <= 0 || t.top >= s || t.right <= 0 || t.left >= c) return 0;
    let i = Math.min(t.bottom, s) - Math.max(t.top, 0), a = Math.min(t.right, c) - Math.max(t.left, 0);
    return i / t.height * (a / t.width);
  }
  function pe(e) {
    let t = window.getComputedStyle(e);
    return { [P]: t[P] || "1", [H]: t[H] || Z, [V]: t[V] || Z, [B]: t[B] || Z, [K]: t[K] || "400" };
  }
  function A(e, t, s = false) {
    if (!e) return;
    let { offset: c, composite: i, easing: a, ...l } = t;
    e.animate([l], { duration: 0, fill: "forwards", iterations: 1, id: Q() }), d.destroying == null && !s ? e.__usalFragment = 1 : (delete e.__usalFragment, delete e.__usalOGStyle, delete e.__usalID);
  }
  let De = (e, t, s) => new Promise((c) => {
    requestAnimationFrame(() => {
      if (!t) {
        c();
        return;
      }
      t.getAnimations().filter((i) => i.id && i.id.startsWith("__usal")).forEach((i) => {
        i.cancel(), i.effect = null, i.timeline = null, s && (e?.config?.[I] && !e.config[I].includes("item") && (s = { ...s, [$]: J }), A(t, s));
      }), c();
    });
  });
  function me(e) {
    if (e.config[S]) return;
    let t = e.element.__usalOGStyle;
    if (e.countData) {
      let s = e.countData.span;
      A(s, { [$]: "inline" });
    } else e.config[I] ? e.targets && e.targets().forEach(([s]) => {
      A(s, te(e.splitConfig || e.config, s.__usalOGStyle || t)[0]);
    }) : A(e.element, te(e.config, t)[0]);
    e.stop = false;
  }
  function ee(e, t, s, c) {
    let i = new RegExp(`${e}-\\[[^\\]]+\\]`), a = c.match(i);
    return a ? (t[s] = a[0].slice(e.length + 2, -1), c.replace(a[0], "")) : c;
  }
  let he = (e, t = null) => {
    let s = Me.indexOf(e);
    return s !== -1 ? s : t;
  }, ge = (e, t = null) => {
    if (!e) return t;
    let s = 0;
    for (let c of e) switch (c) {
      case "u":
        s |= M;
        break;
      case "d":
        s |= L;
        break;
      case "l":
        s |= x;
        break;
      case "r":
        s |= G;
        break;
    }
    return s > 0 ? s : t;
  };
  function ye() {
    let e = new Array(16).fill(null);
    return e[q] = [], e[j] = "index", e;
  }
  function be(e) {
    let t = ye();
    e = ee("count", t, C, e), e = ee("easing", t, R, e), e = ee("line", t, E, e);
    let s = e.split(/\s+/).filter(Boolean);
    for (let c of s) {
      let i = c.split("-"), a = i[0];
      if (t[F] === null && (t[F] = he(a), t[F] !== null)) {
        t[z] = ge(i[1]), t[q] = i.slice(1 + (t[z] ? 1 : 0)).filter((l) => !isNaN(l) && l !== "").map((l) => +l);
        continue;
      }
      switch (c) {
        case "once":
          t[ce] = true;
          break;
        case "forwards":
          t[ue] = true;
          break;
        case "linear":
        case "ease":
        case "ease-in":
        case "ease-out":
        case "ease-in-out":
        case "step-start":
        case "step-end":
          t[R] = c;
          break;
        default:
          switch (a) {
            case "split":
              i[1] && (t[I] = (t[I] ?? "") + " " + c.slice(6));
              break;
            case "blur":
              i[1] ? t[X] = +i[1] : t[X] = true;
              break;
            case "loop":
              i[1] === "mirror" || i[1] === "jump" ? t[S] = i[1] : t[S] = true;
              break;
            case "text":
              (i[1] === "shimmer" || i[1] === "fluid") && (t[v] = i[1]);
              break;
            case "duration":
              i[1] && (t[oe] = +i[1]);
              break;
            case "delay":
              i[1] && (t[W] = +i[1]), i[2] && (t[j] = i[2]);
              break;
            case "threshold":
              i[1] && (t[le] = +i[1]);
              break;
          }
      }
    }
    return t;
  }
  function Te(e, t, s = false) {
    let c = e.replace(/\s/g, "").toLowerCase();
    function i(n, o, p, y) {
      let f = o && ["x", "y", "z"].includes(o) ? o.toUpperCase() : n === "rotate" ? "Z" : "";
      return `${n}${f}(${p}${y})`;
    }
    function a(n) {
      let o = /(\w|\w\w)([+-]\d+(?:\.\d+)?)/g, p = "", y = null, f = null, g = null, u = null, T = null, O;
      for (; (O = o.exec(n)) !== null; ) {
        let [, D, Ge] = O, N = parseFloat(Ge), Pe = D[0], ae = D[1];
        switch (Pe) {
          case "t":
            p += " " + i("translate", ae, N, "%");
            break;
          case "r":
            p += " " + i("rotate", ae, N, "deg");
            break;
          case "s":
            p += " " + i("scale", ae, N, "");
            break;
          case "o":
            y = Math.max(0, Math.min(100, N)) / 100;
            break;
          case "b":
            f = `blur(${Math.max(0, N)}rem)`;
            break;
          case "g":
            u = `brightness(${Math.max(0, N) / 100})`;
            break;
          case "w":
            T = Math.max(0, N).toString();
            break;
          case "p":
            g = `${N}rem`;
            break;
        }
      }
      let _ = {};
      return p && (_[H] = p.trim()), y !== null && (_[P] = y), (f || u) && (_[V] = [f, u].filter(Boolean).join(" ")), T && (_[K] = T), g && (_[B] = g), _;
    }
    let l = /* @__PURE__ */ new Map();
    if (c.split("|").forEach((n, o) => {
      let p = n.match(/^(\d+)/), y = o === 0 ? 0 : p ? Math.max(0, Math.min(100, parseInt(p[1]))) : 100;
      l.set(y, a(n.replace(/^\d+/, "")));
    }), Object.keys(l.get(0)).length === 0 && l.set(0, t), l.size === 1) l.set(100, t);
    else {
      let n = [...l.keys()];
      if (l.size >= 3) {
        let p = Math.min(...n);
        l.set(0, l.get(p));
      }
      let o = Math.max(...n);
      l.set(100, l.get(o));
    }
    let m = Array.from(l.entries()).filter(([n, o]) => Object.keys(o).length > 0).sort((n, o) => n[0] - o[0]), b = m.map(([n, o]) => ({ offset: (5 + n * 0.9) / 100, ...o, ...s && { display: "inline-block" } })), h = { ...m[0][1], ...s && { display: "inline-block" } }, r = { ...m[m.length - 1][1], ...s && { display: "inline-block" } };
    return [{ offset: 0, ...h }, ...b, { offset: 1, ...r }];
  }
  function te(e, t) {
    if (!t) return;
    let s = e[I] && !e[I]?.includes("item");
    if (e[v] === "shimmer" ? e[E] = "o+50g+100|50o+100g+130|o+50g+100" : e[v] === "fluid" && (e[E] = "w+100|50w+900|w+100"), e[E]) return Te(e[E], t, s);
    let c = e[F] ?? he(d.config.defaults.animation, we), i = e[z] ?? ge(d.config.defaults.direction, 1), a = e[X] ?? d.config.defaults.blur, l = e[q], m = l?.at(0), b = l?.at(-1), h = l?.at(1), r = "o+0";
    c === Ee && (r = `o+${parseFloat(t[P]) * 100}`);
    let n = s ? 50 : 15, o = (b ?? n) / 100;
    if (c === fe || c === Ce) r += `s+${1 + (c === fe ? -o : o)}`, m = null, h = l?.length === 2 ? null : h;
    else if (c === de) {
      let p = m ?? 90;
      if (i & (M | L)) {
        let f = i & M ? p : -p;
        r += `rx${f > 0 ? "+" : ""}${f}`;
      }
      if (i & (x | G)) {
        let f = i & x ? -p : p;
        r += `ry${f > 0 ? "+" : ""}${f}`;
      }
      i & (M | L | x | G) || (r += `ry+${p}`);
      let y = l?.length === 2 ? b : 25;
      r += `p+${y ?? 25}`;
    }
    if (c !== de && i && (i & G ? r += `tx-${m ?? n}` : i & x && (r += `tx+${m ?? n}`), i & L ? r += `ty-${h ?? m ?? n}` : i & M && (r += `ty+${h ?? m ?? n}`)), a) {
      let p = a === true ? 0.625 : typeof a == "number" && !isNaN(a) ? Math.max(0, a) : 0.625;
      r += `b+${p}`;
    }
    return Te(r, t, s);
  }
  function _e(e, t = "index") {
    let s = e.map((r) => {
      let n = r.getBoundingClientRect();
      return { target: r, x: n.left + n.width / 2, y: n.top + n.height / 2 };
    }), c = s.reduce((r, n) => ({ minX: Math.min(r.minX, n.x), maxX: Math.max(r.maxX, n.x), minY: Math.min(r.minY, n.y), maxY: Math.max(r.maxY, n.y) }), { minX: 1 / 0, maxX: -1 / 0, minY: 1 / 0, maxY: -1 / 0 }), i = (c.minX + c.maxX) / 2, a = (c.minY + c.maxY) / 2, l = s.map((r, n) => {
      let o;
      switch (t) {
        case "linear":
          o = Math.hypot(r.x, r.y);
          break;
        case "center":
          o = Math.hypot(r.x - i, r.y - a);
          break;
        case "edges":
          o = Math.min(Math.abs(r.x - c.minX), Math.abs(r.x - c.maxX), Math.abs(r.y - c.minY), Math.abs(r.y - c.maxY));
          break;
        case "random":
          o = Math.random();
          break;
        default:
          o = n;
      }
      return o;
    }), m = Math.min(...l), h = Math.max(...l) - m || 1;
    return (r = 50) => s.map((n, o) => {
      let p = (l[o] - m) / h, y;
      return t === "index" ? y = o * r : y = p * (e.length - 1) * r, [n.target, y];
    });
  }
  function ke(e, t, s, c) {
    let i = [];
    if (t === "item") return Array.from(e.children).forEach((n) => {
      n.__usalOGStyle = pe(n), i.push(n);
    }), [_e(i, s), null];
    function a(n) {
      let o = document.createElement("span");
      return o.textContent = n, o;
    }
    function l(n) {
      if (!n?.trim()) return n ? document.createTextNode(n) : null;
      let o = document.createElement("span");
      return n.split(/(\s+)/).forEach((y) => {
        if (!y) return;
        if (/\s/.test(y)) {
          o.appendChild(document.createTextNode(y));
          return;
        }
        if (t === "word") {
          let u = a(y);
          A(u, { [$]: J }), o.appendChild(u), i.push(u);
          return;
        }
        let f = document.createElement("span");
        A(f, { [$]: J, whiteSpace: "nowrap" });
        let g;
        if (typeof Intl < "u" && Intl.Segmenter) {
          let u = new Intl.Segmenter(void 0, { granularity: "grapheme" });
          g = Array.from(u.segment(y), (T) => T.segment);
        } else g = y.match(/\p{RI}\p{RI}|(?:\p{Emoji}(?:\u200D\p{Emoji})*)|(?:\P{M}\p{M}*)|./gsu) || [y];
        g.forEach((u) => {
          let T = a(u);
          f.appendChild(T), i.push(T);
        }), o.appendChild(f);
      }), o;
    }
    let m = [], b = 0, h = null, r = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, null, false);
    for (; r.nextNode(); ) r.currentNode.textContent.trim() && (m.push(r.currentNode), b++);
    return m.length && (h = []), m.forEach((n) => {
      if (!n.parentNode || !n.isConnected) {
        b--, b === 0 && c();
        return;
      }
      let o = l(n.textContent);
      h.push(o), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          try {
            n.parentNode && n.parentNode.replaceChild(o, n);
          } finally {
            b--, b === 0 && c();
          }
        });
      });
    }), [_e(i, s), h];
  }
  function Fe(e, t, s, c) {
    let i = t[C].trim(), a = i.replace(/[^\d\s,.]/g, ""), l = [",", ".", " "].filter((f) => a.includes(f)), m = l.map((f) => ({ s: f, p: a.lastIndexOf(f) })).sort((f, g) => g.p - f.p), b, h = 0, r = "", n = "";
    if (l.length === 0) b = parseFloat(a);
    else if (l.length === 1) {
      let f = l[0], g = a.substring(a.lastIndexOf(f) + 1);
      g.length <= 3 && g.length > 0 && f !== " " ? (n = f, h = g.length, b = parseFloat(a.replace(f, "."))) : (r = f, b = parseFloat(a.replace(new RegExp(`\\${r}`, "g"), "")));
    } else {
      n = m[0].s, r = m[1].s;
      let f = a.replace(new RegExp(`\\${r}`, "g"), "").replace(n, ".");
      b = parseFloat(f), h = a.substring(m[0].p + 1).replace(/\D/g, "").length;
    }
    let o = null, p = null;
    function y(f) {
      if (!o) if (f.nodeType === Node.TEXT_NODE) {
        let g = f.textContent, u = g.indexOf(t[C]);
        if (u !== -1) {
          let T = g.substring(0, u), O = g.substring(u + t[C].length);
          p = document.createElement("span"), T && p.appendChild(document.createTextNode(T)), o = document.createElement("span"), o.textContent = i, p.appendChild(o), O && p.appendChild(document.createTextNode(O)), s.textWrappers = [p], requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              try {
                f.parentNode && f.parentNode.replaceChild(p, f);
              } finally {
                c();
              }
            });
          });
        }
      } else f.nodeType === Node.ELEMENT_NODE && Array.from(f.childNodes).forEach(y);
    }
    return y(e), o ? (s.countData = { value: b, decimals: h, span: o, thousandSep: r, decimalSep: n }, true) : (c(), false);
  }
  function Re(e, t) {
    let { duration: s, easing: c } = t, { value: i, decimals: a, span: l, thousandSep: m, decimalSep: b } = e, h = 0, r = "idle", n = 1;
    function o(g) {
      switch (g) {
        case "linear":
          return (u) => u;
        case "ease":
          return (u) => u === 0 ? 0 : u === 1 ? 1 : u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        case "ease-in":
          return (u) => u * u * u;
        case "ease-out":
          return (u) => 1 - Math.pow(1 - u, 3);
        case "ease-in-out":
          return (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        default:
          return (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      }
    }
    let p = o(c);
    function y(g) {
      let u = (a > 0 ? g.toFixed(a) : Math.floor(g).toString()).split(".");
      if (m && u[0].length > 3) {
        let T = u[0].split("").reverse();
        u[0] = T.reduce((O, _, D) => D > 0 && D % 3 === 0 ? _ + m + O : _ + O, "");
      }
      return u.length > 1 && b ? u[0] + b + u[1] : u[0];
    }
    function f(g) {
      let u = Math.max(0, Math.min(1, g / s));
      if (u <= 0.06) l.textContent = y(0);
      else if (u >= 0.94) l.textContent = y(i);
      else {
        let T = (u - 0.05) / 0.9, O = p(T), _ = i * O;
        l.textContent = y(_);
      }
      (u >= 1 && n > 0 || u <= 0 && n < 0) && (r = "finished");
    }
    return { tick(g, u = false) {
      (u && r !== "paused" || r === "running") && (r = "running", h = h + (n > 0 ? g : -g), h = Math.max(0, Math.min(s, h)), f(h));
    }, play() {
      r === "finished" || r === "running" || (r = "running");
    }, pause() {
      r === "running" && (r = "paused");
    }, cancel() {
      h = s * 0.95, f(h), r = "finished";
    }, persist() {
    }, get playState() {
      return r;
    }, get currentTime() {
      return h;
    }, set currentTime(g) {
      h = Math.max(0, Math.min(s, g)), f(h);
    }, get playbackRate() {
      return n;
    }, set playbackRate(g) {
      n = g;
    } };
  }
  class ve {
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
        let i = () => {
          this.animations.delete(s), this.timeToSayGoodbye();
        };
        this.data.countData ? (s.cancel(), i()) : De(this.data, c.element, c.originalStyle).then(() => {
          i();
        });
      });
    }
    prepare(t) {
      let s = [], c = [];
      for (let [i, a] of this.animations) {
        if (this.data.stop) {
          s.push([i, a]);
          continue;
        }
        i.tick?.(t, a.loop);
        let l = i.currentTime / a.duration;
        if (!a.loop && (l >= 0.95 || i.playState === "finished")) {
          s.push([i, a]);
          continue;
        } else !a.waiting && !a.pendingPlay && (l >= 0.95 && a.playbackRate > 0 || l <= 0.05 && a.playbackRate < 0) && (a.playbackRate < 0 ? i.currentTime = a.duration * 0.03 : i.currentTime = a.duration * 0.97, i.pause(), a.waiting = true);
        a.pendingPlay && this.virtualTime >= a.playAt && (a.pendingPlay = false, i.play()), c.push(a);
      }
      return { toCleanup: s, toAnimate: c };
    }
    animate(t) {
      if (t.length > 0 && t.every((s) => s.waiting)) {
        let s = t[0].loop === "jump", c = s ? 1 : -t[0].playbackRate, i = t.map((l) => l.staggerDelay), a = Math.max(...i);
        t.forEach((l) => {
          s && (l.animation.currentTime = l.duration * 0.03), l.animation.playbackRate = c, l.playbackRate = c, l.waiting = false;
          let m = l.staggerDelay;
          c < 0 && (m = a - l.staggerDelay), !l.hasStarted && l.initialDelay > 0 && (l.hasStarted = true, m += l.initialDelay), m === 0 ? l.animation.play() : (l.playAt = this.virtualTime + m, l.pendingPlay = true);
        });
      }
    }
    tick() {
      let t = performance.now(), s = Math.min(t - (this.lastTickTime ?? t), 16.67);
      this.virtualTime += s, this.lastTickTime = t;
      let { toCleanup: c, toAnimate: i } = this.prepare(s);
      this.cleanupAnimation(c), this.animate(i), this.timeToSayGoodbye() || (this.rafId = requestAnimationFrame(() => this.tick()));
    }
    add(t, s, c, i = 0, a = 0) {
      let l = Math.max(0, ((this.data.config[oe] ?? d.config.defaults.duration ?? 1e3) + 1) / 0.9), m = this.data.config[R] ?? d.config.defaults.easing, b = this.data.config[ue] ?? d.config.defaults.forwards ?? false, h = d.config.defaults.loop ?? "mirror", r = this.data.config[S] === true ? h : this.data.config[S], n = { duration: l, easing: m, fill: "forwards" }, o = [];
      this.data.config[v] && (r = r ?? h, n.easing = this.data.config[R] ?? "linear"), o = te(s, c), b && (c = o[o.length - 1]), n = { ...n, delay: 0, id: Q() };
      let p = this.data.countData ? Re(this.data.countData, n) : t.animate(o, n);
      p.persist(), p.currentTime = l * 0.03, p.pause(), this.animations.set(p, { animation: p, element: t, duration: l, staggerDelay: a, initialDelay: i, originalStyle: c, loop: r, playbackRate: -1, waiting: true, hasStarted: false });
    }
    letsGo() {
      let { element: t, config: s, targets: c, splitConfig: i } = this.data, a = Math.max(0, s[W] ?? d.config.defaults.delay ?? 0), l = t.__usalOGStyle, m = Math.max(0, i[W] ?? d.config.defaults.splitDelay ?? 0), b = c?.()?.length || (l ? 0 : 1);
      c ? c(m).forEach(([h, r]) => {
        let n = h.__usalOGStyle || l;
        n && (b--, this.add(h, this.data.splitConfig, n, a, parseInt(r)));
      }) : l && this.add(t, s, l, a), b === 0 && !this.rafId && this.tick();
    }
  }
  function Oe(e) {
    e.stop || (e.hasAnimated = true, e.processing = new Promise((t) => {
      e.resolve = t, e.controller.letsGo();
    }).then(() => {
      e.onfinish(), e.processing = null, e.stop = true;
    }));
  }
  function ne(e, t = null) {
    if (e.config[S] || e.processing !== null || e.hasAnimated && (e.config[ce] ?? d.config.once)) return;
    let s = t ?? xe(e.element);
    if (e.stop && s < 0.01) {
      me(e);
      return;
    }
    let c = Math.max(0, Math.min(1, (e.config[le] ?? d.config.defaults.threshold) / 100));
    s >= c && Oe(e);
  }
  let se = (e) => new Promise((t) => {
    e.onfinish = () => {
      e.onfinish = () => {
      }, requestAnimationFrame(() => requestAnimationFrame(() => {
        e.targets && e.targets().forEach(([s]) => {
          s.__usalOGStyle && A(s, s.__usalOGStyle, true);
        }), e.textWrappers && e.textWrappers.forEach((s) => {
          s?.parentNode && s.parentNode.replaceChild(document.createTextNode(s.textContent), s);
        }), e.element.__usalOGStyle && A(e.element, e.element.__usalOGStyle, true), t();
      }));
    }, e.processing === null ? e.onfinish() : e.stop = true;
  });
  function ie(e, t) {
    if (e.__usalProcessing) return;
    let s = e.getAttribute(k) || "";
    s = s.replace(/\/\/[^\n\r]*/g, "").replace(/\/\*.*?\*\//gs, "").trim().toLowerCase(), !e.__usalID && s !== "" && (e.__usalOGStyle = pe(e), e.__usalID = e.getAttribute(U) ?? Q());
    let c = d.elements.get(e.__usalID);
    if (c) {
      s !== c.configString && (e.__usalProcessing = true, d.elements.delete(e.__usalID), t.unobserve(e), se(c).then(() => {
        delete e.__usalProcessing, ie(e, t);
      }));
      return;
    }
    if (s === "") return;
    e.__usalFragment = 1;
    let i = be(s), a = { element: e, config: i, splitConfig: [...i], configString: s, targets: null, state: null, stop: false, hasAnimated: false, processing: null, countData: null, onfinish: () => {
    }, controller: null, resolve: () => {
    }, textWrappers: null };
    d.elements.set(e.__usalID, { configString: s });
    let l = i[I]?.split(" ").find((m) => ["word", "letter", "item"].includes(m));
    a.processing = new Promise((m) => {
      let b = false;
      if (i[C]) Fe(e, i, a, m);
      else if (l) {
        let h = be(i[I]), r = ye();
        a.splitConfig = i.map((p, y) => {
          let f = h[y], g = r[y];
          return Array.isArray(f) && Array.isArray(g) ? f.length > 0 ? f : p : f !== g ? f : p;
        });
        let [n, o] = ke(e, l, a.splitConfig[j], m);
        a.targets = n, a.textWrappers = o, b = o === null;
      } else b = true;
      b && m();
    }).then(() => {
      a.stop ? a.onfinish() : (d.elements.set(e.__usalID, a), a.controller = new ve(a), me(a), requestAnimationFrame(async () => {
        i[S] ? Oe(a) : (ne(a), t.observe(e));
      })), a.processing = null;
    });
  }
  function Le() {
    let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = 0, i = null, a = new IntersectionObserver((r) => {
      for (let n of r) {
        let o = d.elements.get(n.target.__usalID || n.target.getAttribute(U));
        o && ne(o, n.intersectionRatio);
      }
    }, { threshold: Se });
    function l(r = document.body, n = /* @__PURE__ */ new Set()) {
      if (n.has(r)) return n;
      n.add(r);
      for (let o of r.querySelectorAll(Ae)) o.shadowRoot && !n.has(o.shadowRoot) && l(o.shadowRoot, n);
      return n;
    }
    function m(r) {
      let n = new MutationObserver(h);
      n.observe(r, { childList: true, subtree: true, attributes: true }), e.add(n);
      let o = new ResizeObserver(h);
      (r === document.body || r.host) && (o.observe(r === document.body ? r : r.host), t.add(o));
    }
    function b() {
      for (let [n, o] of d.elements) {
        if (!o || !o.element) {
          d.elements.delete(n);
          continue;
        }
        o.element.isConnected ? ne(o) : (a.unobserve(o.element), se(o).then(() => {
          d.elements.delete(n);
        }));
      }
      let r = l();
      for (let n of r) {
        s.has(n) || (m(n), s.add(n));
        let o = n.querySelectorAll?.(Ne);
        for (let p of o) ie(p, a);
      }
      c = Date.now();
    }
    function h(r) {
      let n = Array.isArray(r) ? r : [r], o = (f) => !!f.__usalFragment, p = null;
      for (let f of n) {
        if (f.type === "attributes") {
          let g = f.attributeName;
          (g === k || g === U) && (ie(f.target, a), p = true);
        }
        p === null && (o(f.target) && (p = true), f.type === "childList" && [...f.addedNodes, ...f.removedNodes].some(o) && (p = true));
      }
      if (p) return;
      let y = Date.now() - c;
      y >= d.config.observersDelay ? b() : (i && clearTimeout(i), i = setTimeout(() => {
        b();
      }, Math.max(0, d.config.observersDelay - y)));
    }
    return b(), () => {
      clearTimeout(i), e.forEach((r) => r.disconnect()), t.forEach((r) => r.disconnect()), a.disconnect(), e.clear(), t.clear(), s.clear();
    };
  }
  function Y() {
    d.initialized || (d.initialized = true, d.observers = Le());
  }
  let re = { config(e = {}) {
    return arguments.length === 0 ? { ...d.config } : (e.defaults && (e.defaults = { ...d.config.defaults, ...e.defaults }), Object.assign(d.config, e), w);
  }, async destroy() {
    return d.initialized ? (d.destroying != null || (d.destroyTimer && clearTimeout(d.destroyTimer), d.destroying = new Promise((e) => {
      d.destroyTimer = setTimeout(async () => {
        d.destroyTimer = null, d.observers();
        let t = Array.from(d.elements.values());
        await Promise.all(t.map((s) => se(s))), d.elements.clear(), d.observers = () => {
        }, d.initialized = false, d.destroying = null, e();
      }, 50);
    })), d.destroying) : Promise.resolve();
  }, async restart() {
    return d.restarting != null || (d.destroyTimer && (clearTimeout(d.destroyTimer), d.destroyTimer = null), d.restartTimer && clearTimeout(d.restartTimer), d.restarting = new Promise((e) => {
      d.restartTimer = setTimeout(() => {
        d.restartTimer = null, w.destroy().then(() => new Promise((t) => {
          requestAnimationFrame(() => {
            document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
              Y(), t(w);
            }, { once: true }) : (Y(), t(w));
          });
        })).then(e).finally(() => {
          d.restarting = null;
        });
      }, 50);
    })), d.restarting;
  }, initialized: () => d.initialized, version: "2.0.0" }, w = function(t) {
    return arguments.length === 0 ? re.config() : re.config(t);
  };
  return Object.assign(w, re), document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Y, { once: true }) : requestAnimationFrame(Y), w;
})();
typeof globalThis < "u" && !globalThis.USAL && (globalThis.USAL = Ie);
var Ye = Ie;
export { Ye as default };
