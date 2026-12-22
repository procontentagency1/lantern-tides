/* The stage: the world is a stack of pictures, like the sheets of glass in an old animation film. Each sheet is painted once, a little wider than the
   screen, and from then on the graphics card only slides it. A sheet is painted again when it no longer reaches the edge of the screen, when its key
   changes, or when what moves on it would be about a pixel out of place. Sheets that can wait take turns, so no frame has to paint everything.
   The sheets themselves, from back to front, are in draw.js. */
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
     card alone. indoor: goes on at full pace while a room is open. whole: paint all of it, not only what is seen. opaque: nothing shines through, which saves the card work. blend: how it is laid on */
  function sheet(name, o) {
    const el = o.el || document.createElement('canvas');
    if (!o.el) el.className = 'sheet';
    el.dataset.sheet = name;
    if (o.blend) el.style.mixBlendMode = o.blend;
    root.append(el);
    const q = {
      name,
      el,
      to: o.free ? null : el.getContext('bitmaprenderer', { alpha: !o.opaque }),
      margin: 0.12,
      shown: true,
      was: null,
      css: '',
      ...o,
    };
    sheets.push(q);
    return (by[name] = q);
  }
  function hide(q) {
    if (q.shown) q.el.style.display = 'none';
    q.shown = q.there = false;
  }
  /* All sheets are painted here, one after the other, and handed over whole. A canvas that stands in the page itself would be copied by the browser in
     every frame, painted or not; a picture that was handed over is not */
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
    const g = brush.getContext('2d');
    if (brush.width !== W || brush.height !== H) {
      brush.width = W;
      brush.height = H;
    }
    g.save();
    g.setTransform(s, 0, 0, s, -(a + w.dx) * s, -(b + w.dy) * s);
    g.imageSmoothingQuality = 'medium';
    q.was = { a, b, c: a + W / s, d: b + H / s, s, key, t: V.t, x: V.L, y: V.U, dx: w.dx };
    q.paint(g, a + w.dx, b + w.dy, a + w.dx + W / s, b + w.dy + H / s);
    g.restore();
    if (q.el.width !== W || q.el.height !== H) {
      q.el.width = W;
      q.el.height = H;
      q.el.style.width = W + 'px';
      q.el.style.height = H + 'px';
    }
    q.to.transferFromImageBitmap(brush.transferToImageBitmap());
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
  function show(V) {
    const wait = [],
      slow = [1.9, 1.35, 1][effects];
    for (const q of sheets) {
      if (q.free) continue;
      const lazy = q.indoor || !V.indoors ? slow : slow * 2.5,
        w = (q.w = q.where(V));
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
    /* one of those that can wait in each frame; more only when they have waited long */
    wait.sort((a, b) => b[0] - a[0]);
    wait.forEach(([due, q, key], i) => (!i || due > 2.2) && paint(q, q.w, q.need, V, key));
    for (const q of sheets)
      if (!q.free && q.w && q.was && q.need[2] > q.need[0] && q.need[3] > q.need[1]) place(q, q.w, V);
  }
  /* lay a sheet into another picture, where it stands in the world now */
  function lay(c, name) {
    const q = by[name],
      p = q.was;
    if (!p || !q.there) return;
    const lean = q.skew ? q.skew() : 0;
    c.save();
    c.transform(1, 0, lean, 1, q.w.dx, q.w.dy);
    c.drawImage(q.el, p.a, p.b, p.c - p.a, p.d - p.b);
    c.restore();
  }
  /* A phone may throw pictures away while the game is out of sight, so all of them are painted again when it comes back */
  const fresh = () => sheets.forEach(q => (q.was = null));
  document.addEventListener('visibilitychange', () => document.hidden || fresh());
  /* the whole view in one picture, for tests and for looking at (the screen itself is only put together by the graphics card) */
  function picture() {
    const k = document.createElement('canvas'),
      c = k.getContext('2d');
    k.width = screenW;
    k.height = screenH;
    const m = screenW / innerWidth;
    for (const q of root.children) {
      const S = getComputedStyle(q);
      if (S.display === 'none') continue;
      c.globalAlpha = +S.opacity;
      c.globalCompositeOperation =
        { normal: 'source-over', 'plus-lighter': 'lighter' }[S.mixBlendMode] || S.mixBlendMode;
      if (q.tagName === 'CANVAS') {
        const M = new DOMMatrix(S.transform === 'none' ? '' : S.transform);
        c.setTransform(M.a * m, 0, M.c * m, M.d * m, M.e * m, M.f * m);
        q === canvas ? c.drawImage(q, 0, 0, innerWidth, innerHeight) : c.drawImage(q, 0, 0);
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
