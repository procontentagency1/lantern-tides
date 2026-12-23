/* The stage: the world is a stack of sheets, like the glass in an old animation film. The sheets themselves, from back to front, are in draw.js.
   There are three ways to show them (HOW, js/glass.js):
   'glass'  the graphics card paints the flat sheets itself, all of them, in every frame, into one picture. Only what needs a finer hand is painted on
            a canvas: the signs, which lie on top, and the broken kitchen.
   'film'   no graphics card. Each sheet is a picture a little wider than the screen that is only slid along. It is painted again when it no longer
            reaches the edge, when its key changes, or when what moves on it would be about a pixel out of place. Those that can wait take turns.
   'paper'  a card that may not read our pictures (the page was opened by double-click): as film, on canvases of its own. */
'use strict';
const STAGE = (() => {
  const sheets = [],
    by = {},
    root = $('stage');
  /* where(V): what the sheet holds, as { x0, x1, y0, y1, dx, dy } in world units, or null when there is nothing to show; dx, dy: how far it has been
               moved along, so that a sheet that follows the boat or the hills stays right without being painted
     paint(c, X0, Y0, X1, Y1): paint that piece of the world; c already counts in world units
     key(V): when this changes, paint now. every: seconds one picture may serve. drift(q, V): how many pixels it is wrong by, for things that move at
               a speed of their own. always(V): paint in every frame. margin: how much wider than the screen. res: pixels per unit; fine: or a part of those of the screen
     small: cheap, so it waits for nobody. loose: its size changes often, so it keeps a canvas that is a little too large. skew: how far it leans, by the
     card alone. flat: the brush of the card (GLASS) can paint it, yes or no or a function that says so now. own: a canvas on top of everything even so.
     figure: painted with the fine brush, and only as often as it says (always, every), for it is the hero or someone else (plain: with a little less care). indoor: goes on at full pace while a room is open. whole: paint all of it, not only what is seen. opaque: nothing shines through, which saves the card work. blend: how it is laid on */
  function sheet(name, o) {
    const el = o.el || document.createElement('canvas');
    if (!o.el) el.className = 'sheet';
    el.dataset.sheet = name;
    if (o.blend) el.style.mixBlendMode = o.blend;
    if (!GLASS || o.free || o.own) root.append(el);
    const q = {
      name,
      el,
      to: o.free || HOW !== 'film' ? null : el.getContext('bitmaprenderer', { alpha: !o.opaque }),
      g: null,
      margin: 0.12,
      shown: true,
      was: null,
      css: '',
      ...o,
    };
    sheets.push(q);
    return (by[name] = q);
  }
  if (GLASS) {
    GLASS.el.id = 'view';
    root.prepend(GLASS.el);
  }
  const flat = q => GLASS && (typeof q.flat === 'function' ? q.flat() : q.flat);
  function hide(q) {
    if (q.shown) q.el.style.display = 'none';
    q.shown = q.there = false;
  }
  /* Without a card, all sheets are painted here, one after the other, and handed over whole: a canvas that stands in the page itself would be copied by
     the browser in every frame, painted or not. With a card it is the other way round. There each handing over makes the game wait for the card, two or
     three milliseconds every time, and a canvas that stands in the page costs nothing */
  const brush = new OffscreenCanvas(1, 1);
  /* sizes grow in steps, so that a small change of zoom does not throw the memory away */
  const STEP = 32,
    fine = (q, V) => (q.res ? (q.res.call ? q.res() : q.res) : V.scale * (q.fine || 1));
  function paint(q, w, need, V, key) {
    const s = fine(q, V),
      all = q.whole,
      mx = q.margin * V.w,
      my = (q.marginY || 0) * V.h,
      c = all ? w.x1 - w.dx : Math.min(w.x1 - w.dx, need[2] + mx),
      d = all ? w.y1 - w.dy : Math.min(w.y1 - w.dy, need[3] + my);
    let a = all ? w.x0 - w.dx : Math.max(w.x0 - w.dx, need[0] - mx),
      b = all ? w.y0 - w.dy : Math.max(w.y0 - w.dy, need[1] - my);
    /* its corner stands on a pixel of the screen now, so what is painted stays sharp */
    a = Math.floor((a + w.dx - V.L) * s) / s + V.L - w.dx;
    b = Math.floor((b + w.dy - V.U) * s) / s + V.U - w.dy;
    let W = Math.ceil(((c - a) * s) / STEP) * STEP,
      H = Math.ceil(((d - b) * s) / STEP) * STEP;
    if (q.loose && q.was && q.el.width >= W && q.el.height >= H && q.el.width * q.el.height < 4 * W * H) {
      W = q.el.width;
      H = q.el.height;
    }
    const k = q.to ? brush : q.el,
      g = q.to ? brush.getContext('2d') : (q.g ??= q.el.getContext('2d', { alpha: !q.opaque }));
    if (k.width !== W || k.height !== H) {
      k.width = W;
      k.height = H;
    } else if (!q.to) g.clearRect(0, 0, W, H);
    g.save();
    g.setTransform(s, 0, 0, s, -(a + w.dx) * s, -(b + w.dy) * s);
    g.imageSmoothingQuality = 'medium';
    q.was = { a, b, c: a + W / s, d: b + H / s, s, key, t: V.t, x: V.L, y: V.U, dx: w.dx };
    const box = [a + w.dx, b + w.dy, a + w.dx + W / s, b + w.dy + H / s];
    q.paint(g, ...box);
    g.restore();
    if (q.W !== W || q.H !== H) {
      q.W = W;
      q.H = H;
      if (q.to) {
        q.el.width = W;
        q.el.height = H;
      }
      q.el.style.width = W + 'px';
      q.el.style.height = H + 'px';
    }
    if (q.to) q.to.transferFromImageBitmap(brush.transferToImageBitmap());
    q.el.v = (q.el.v || 0) + 1; // the card has an old copy
  }
  /* What stands in the world lands on whole pixels of the screen, or it would look soft. What rides on the boat may not: it would tremble as the boat rocks */
  function place(q, w, V) {
    const p = q.was,
      z = (V.scale / p.s) * V.px,
      k = V.scale * V.px,
      lean = q.skew ? q.skew() : 0,
      whole = !w.dy || w.dy === V.U ? devicePixelRatio || 1 : 1e3,
      x = Math.round((p.a + w.dx - V.L + lean * p.b) * k * whole) / whole,
      y = Math.round((p.b + w.dy - V.U) * k * whole) / whole,
      css = `matrix(${z.toFixed(5)},0,${(lean * z).toFixed(5)},${z.toFixed(5)},${x},${y})`;
    if (css !== q.css) q.el.style.transform = q.css = css;
    const on = q.indoor || !V.indoors; // else it is in the one picture of the world outside (draw.js)
    if (q.shown !== on) q.el.style.display = on ? '' : 'none';
    q.shown = on;
  }
  let now = null;
  function show(V) {
    const wait = [],
      crowd = [],
      slow = [1.9, 1.35, 1][effects];
    now = V;
    for (const q of sheets) if (!q.free) q.w = q.where(V);
    for (const q of sheets) {
      if (q.free) continue;
      const lazy = q.indoor || !V.indoors ? slow : slow * 2.5,
        w = q.w;
      if (!w) {
        hide(q);
        continue;
      }
      const n = (q.need = [
          Math.max(w.x0, V.L) - w.dx,
          Math.max(w.y0, V.U) - w.dy,
          Math.min(w.x1, V.R) - w.dx,
          Math.min(w.y1, V.B) - w.dy,
        ]),
        p = q.was,
        key = q.key ? q.key(V) : '';
      if (n[2] <= n[0] || n[3] <= n[1]) {
        hide(q);
        continue;
      }
      q.there = true;
      if (flat(q) || (GLASS && q.figure)) {
        q.was = null;
        if (q.plain && GLASS) crowd.push(q);
        continue;
      }
      const e = 0.6 / V.scale,
        z = p ? fine(q, V) / p.s : 1,
        out = !p || (!q.whole && (n[0] < p.a - e || n[1] < p.b - e || n[2] > p.c + e || n[3] > p.d + e));
      if (
        out ||
        key !== p.key ||
        z > 1.22 ||
        z < 0.75 ||
        (q.always?.(V) && (q.indoor || !V.indoors || V.t - p.t > 0.15))
      )
        paint(q, w, n, V, key);
      else {
        let due = Math.max(q.every ? (V.t - p.t) / (q.every * lazy) : 0, q.drift ? q.drift(p, V) / lazy : 0);
        if (Math.abs(z - 1) > 0.001 && V.steady) due = Math.max(due, 1); // zoomed: sharp again once the camera rests
        if (due >= 1) q.small ? paint(q, w, n, V, key) : wait.push([due, q, key]);
      }
    }
    /* a crowd takes turns: two of them in one frame, first those who move, then who has waited longest. All at once they cost more than the rest of the world */
    if (crowd.length) {
      const due = q => {
        const p = q.drawn;
        if (!p) return 99;
        const t = V.t - p.t;
        return q.always?.(V) || p.k !== V.scale ? 1 + t : t >= q.every * (q.pace?.() || 1) ? t : 0;
      };
      for (const q of crowd) q.due = due(q);
      crowd.sort((a, b) => b.due - a.due);
      crowd.forEach((q, i) => (q.turn = q.due > 0 && i < 2));
    }
    /* one of those that can wait in each frame; more only when they have waited long */
    wait.sort((a, b) => b[0] - a[0]);
    wait.forEach(([due, q, key], i) => (!i || due > 2.2) && paint(q, q.w, q.need, V, key));
    for (const q of sheets) if (!q.free && q.there && q.was && (!GLASS || q.own)) place(q, q.w, V);
    if (GLASS) compose(V);
  }
  /* the card puts the picture together */
  function compose(V) {
    /* While a room is open the world lies in the dark behind it, and fifteen pictures of it a second are enough: they are kept in one layer */
    const inner = sheets.indexOf(by.room),
      here = [V.L, V.U, V.scale, screenW, screenH, effects].join();
    if (V.shut && (outer.here !== here || V.t - outer.t > 0.066 || outer.im !== GLASS.layers().outer)) {
      outer.im = GLASS.layer('outer', screenW, screenH, c => layAll(c, V, 0, inner));
      outer.t = V.t;
      outer.here = here;
    }
    GLASS.paint(screenW, screenH, c => {
      if (V.shut) c.drawImage(outer.im, 0, 0);
      layAll(c, V, V.shut ? inner : 0, sheets.length);
    });
  }
  const outer = { here: '', t: 0, im: null };
  function layAll(c, V, from, to) {
    const k = V.scale;
    for (let i = from; i < to; i++) {
      const q = sheets[i];
      if (q.free || q.own || !q.there) continue;
      GLASS.careful(q.name, () => {
        c.save();
        c.setTransform(k, 0, 0, k, -V.L * k, -V.U * k);
        if (q.blend === 'multiply') {
          /* painted small, and in steps that ride on the boat, or its edges would crawl as the camera moves */
          const f = k * q.fine,
            x = Math.floor((V.L - q.w.dx) * f - 1) / f + q.w.dx,
            y = Math.floor((V.U - q.w.dy) * f - 1) / f + q.w.dy,
            W = Math.ceil(V.w * f) + 3,
            H = Math.ceil(V.h * f) + 3,
            im = GLASS.layer(q.name, W, H, g => {
              g.setTransform(f, 0, 0, f, -x * f, -y * f);
              q.paint(g, x, y, x + W / f, y + H / f);
            });
          c.globalCompositeOperation = 'multiply';
          c.drawImage(im, x, y, W / f, H / f);
        } else {
          if (q.blend) c.globalCompositeOperation = 'lighter';
          put(c, q, V.L, V.U, V.R, V.B);
        }
        c.restore();
      });
    }
  }
  /* one sheet, where it stands in the world now: painted on the spot if it is flat, or else the picture there is of it */
  function put(c, q, L, U, R, B) {
    const lean = q.skew ? q.skew() : 0,
      { dx, dy } = q.w,
      p = q.was;
    if (GLASS && q.figure) {
      const f = figure(q, now);
      c.drawImage(f.im, f.a + dx, f.b + dy, f.c - f.a, f.d - f.b);
    } else if (flat(q)) {
      if (lean) c.transform(1, 0, lean, 1, -lean * dy, 0);
      const w = q.w;
      q.paint(c, Math.max(L, w.x0) - 2, Math.max(U, w.y0) - 2, Math.min(R, w.x1) + 2, Math.min(B, w.y1) + 2);
    } else if (p) {
      c.transform(1, 0, lean, 1, dx, dy);
      c.drawImage(q.el, p.a, p.b, p.c - p.a, p.d - p.b);
    }
  }
  /* lay a sheet into another picture */
  function lay(c, name) {
    const q = by[name];
    if (!q.w) return;
    c.save();
    put(c, q, now.L - 90, now.U - 90, now.R + 90, now.B + 90);
    c.restore();
  }
  /* A figure has a picture of its own, painted with the fine brush. It starts at a whole dot of the screen and is laid on without being scaled */
  function figure(q, V) {
    const k = V.scale,
      { dx, dy } = q.w,
      [a, b, c, d] = q.plain ? [q.w.x0 - dx, q.w.y0 - dy, q.w.x1 - dx, q.w.y1 - dy] : q.need, // small ones whole, or they are painted anew as they come into view
      p = q.drawn,
      moves = q.always?.(V),
      out = !p || a < p.a - 0.01 || b < p.b - 0.01 || c > p.c + 0.01 || d > p.d + 0.01;
    if (q.plain && !out && p.im === GLASS.layers()[q.name] && !q.turn) return p;
    if (
      out ||
      moves ||
      q.turn ||
      p.k !== k ||
      p.im !== GLASS.layers()[q.name] ||
      V.t - p.t >= (q.every || 0) * [1.9, 1.35, 0][effects] // with all effects the hero never waits: a card has the strength
    ) {
      const x = Math.floor((a + dx - V.L) * k) / k + V.L,
        y = Math.floor((b + dy - V.U) * k) / k + V.U,
        W = Math.ceil((c + dx - x) * k) + 1,
        H = Math.ceil((d + dy - y) * k) + 1,
        im = GLASS.figure(
          q.name,
          W,
          H,
          g => {
            g.scale(k, k);
            g.translate(-x, -y);
            q.paint(g, x, y, x + W / k, y + H / k);
          },
          q.plain,
        );
      q.drawn = { im, k, t: V.t, a: x - dx, b: y - dy, c: x - dx + W / k, d: y - dy + H / k };
    }
    return q.drawn;
  }
  /* A phone may throw pictures away while the game is out of sight, so all of them are painted again when it comes back */
  const fresh = () => sheets.forEach(q => (q.was = q.drawn = null));
  document.addEventListener('visibilitychange', () => document.hidden || fresh());
  /* the whole view in one picture, for tests and for looking at (the screen itself is only put together by the graphics card) */
  function picture() {
    const k = document.createElement('canvas'),
      c = k.getContext('2d');
    k.width = screenW;
    k.height = screenH;
    const m = screenW / innerWidth;
    if (GLASS && now) compose(now); // what the card has shown it forgets at once
    for (const q of root.children) {
      const S = getComputedStyle(q);
      if (S.display === 'none') continue;
      c.globalAlpha = +S.opacity;
      c.globalCompositeOperation =
        { normal: 'source-over', 'plus-lighter': 'lighter' }[S.mixBlendMode] || S.mixBlendMode;
      if (q.tagName === 'CANVAS') {
        const M = new DOMMatrix(S.transform === 'none' ? '' : S.transform);
        c.setTransform(M.a * m, 0, M.c * m, M.d * m, M.e * m, M.f * m);
        q === canvas || q === GLASS?.el ? c.drawImage(q, 0, 0, innerWidth, innerHeight) : c.drawImage(q, 0, 0);
      } else {
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.fillStyle = S.backgroundColor;
        c.fillRect(0, 0, screenW, screenH);
      }
    }
    return k;
  }
  return { sheets, by, sheet, show, lay, fresh, picture };
})();
