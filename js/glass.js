/* A brush for the graphics card. It answers to the same words as the 2d context of a canvas (drawImage, fillRect, save, translate ...), so the functions
   that paint sky, sea, and boat can paint with either. What it is asked for becomes a list of quads, and the card lays them all in one go: nothing is
   kept, copied, or waited for, and everything may move in every frame.
   It is made of two brushes. The broad one paints the world: pictures, rectangles, ellipses, simple shapes and lines, clips that are upright rectangles,
   and gradients that run straight down. The fine one (GLASS.figure) paints the hero: any outline, bent or hollow, any clip, any gradient, with edges
   as soft as those of a canvas. Neither can write; words stay on a small canvas of their own.
   GLASS is null where there is no card, or where the page may not read its own pictures (opened by double-click). js/stage.js then goes the old way.
   ?gl=off in the address turns it off, ?gl=on asks for it even where the card is only imitated (tests), ?glmax=2048 imitates an old card. */
'use strict';
const wantGl = new URLSearchParams(location.search).get('gl');
/* 'glass': the card paints. 'paper': there is a card, but it may not read our pictures. 'film': no card at all */
let HOW = 'film',
  CARD = ''; // its name, for Settings: a laptop may have two, and a browser may use none
const GLASS = (() => {
  if (wantGl === 'off') return null;
  const el = document.createElement('canvas'),
    gl = el.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: 'high-performance', // where there are two cards, please the strong one
      failIfMajorPerformanceCaveat: wantGl !== 'on', // a card that is only imitated is slower than none
    });
  if (!gl) return null;
  /* some browsers offer a card made of software without saying so, where there is none or it is switched off. It would be far slower than film */
  const about = gl.getExtension('WEBGL_debug_renderer_info'),
    card = String(gl.getParameter(about ? about.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  CARD = (/^ANGLE \([^,]*, (.*?)(?: \(0x| Direct3D|, |\)$)/.exec(card)?.[1] || card).slice(0, 60);
  if (wantGl !== 'on' && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(card)) {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
  HOW = 'paper';
  if (location.protocol === 'file:') {
    gl.getExtension('WEBGL_lose_context')?.loseContext(); // it was only a question
    return null;
  }

  /* ---------- the card's side ---------- */
  /* One corner of a quad: place, place in the picture (x under -1: no picture, only colour), where it lies in the shape and how large that is (for
     soft edges; a width below 0 means ellipse), colour, and a second colour laid over the picture where it is solid */
  const FLOATS = 10,
    MOST = 16000,
    VERT = `#version 300 es
in vec2 p; in vec2 t; in vec4 e; in vec4 c; in vec4 w;
uniform vec3 size; out vec2 uv; out vec4 edge; out vec4 col; out vec4 wash;
void main() { uv = t; edge = e; col = c; wash = w; gl_Position = vec4(p.x * size.x - 1., (p.y * size.y - 1.) * size.z, 0., 1.); }`,
    FRAG = `#version 300 es
precision highp float;
in vec2 uv; in vec4 edge; in vec4 col; in vec4 wash; uniform sampler2D pic; out vec4 o;
void main() {
  vec4 q = texture(pic, uv, -.5);
  if (uv.x < -1.) q = vec4(1.);
  q *= col.a;
  q.rgb *= col.rgb;
  q.rgb = mix(q.rgb, wash.rgb * q.a, wash.a);
  if (edge.z > 0.) { vec2 d = clamp(edge.zw - abs(edge.xy) + .5, 0., 1.); q *= d.x * d.y; }
  else if (edge.z < 0.) { vec2 r = vec2(-edge.z, edge.w), n = edge.xy / r; q *= clamp(.5 - (dot(n, n) - 1.) / max(length(2. * n / r), 1e-4), 0., 1.); }
  o = q;
}`;
  /* most of the picture is plain pictures, and for those the card has a shorter way */
  const PLAIN_VERT = VERT.replace('col = c;', 'col = vec4(c.rgb * c.a, c.a);'),
    PLAIN_FRAG = `#version 300 es
precision mediump float;
in highp vec2 uv; in vec4 col; uniform sampler2D pic; out vec4 o;
void main() { o = texture(pic, uv, -.5) * col; }`;
  const F = new Float32Array(MOST * 4 * FLOATS),
    I = new Uint32Array(F.buffer);
  let full, // { program, size }
    plain,
    buffer,
    samplers,
    textures = new WeakMap(),
    parts = new WeakMap(), // pictures too large for this card, in pieces
    layers = {},
    blank,
    lost = false,
    limit = 4096;
  function setUp() {
    const shader = (type, text) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, text);
      gl.compileShader(s);
      return s;
    };
    const build = (vert, frag) => {
      const program = gl.createProgram();
      gl.attachShader(program, shader(gl.VERTEX_SHADER, vert));
      gl.attachShader(program, shader(gl.FRAGMENT_SHADER, frag));
      ['p', 't', 'e', 'c', 'w'].forEach((n, i) => gl.bindAttribLocation(program, i, n));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('glass: ' + gl.getProgramInfoLog(program));
      return { program, size: gl.getUniformLocation(program, 'size') };
    };
    full = build(VERT, FRAG);
    plain = build(PLAIN_VERT, PLAIN_FRAG);
    gl.bindBuffer(gl.ARRAY_BUFFER, (buffer = gl.createBuffer()));
    [
      [2, gl.FLOAT, 0],
      [2, gl.FLOAT, 8],
      [4, gl.FLOAT, 16],
      [4, gl.UNSIGNED_BYTE, 32],
      [4, gl.UNSIGNED_BYTE, 36],
    ].forEach(([n, type, from], i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, type, type !== gl.FLOAT, FLOATS * 4, from);
    });
    const index = new Uint16Array(MOST * 6);
    for (let i = 0; i < MOST; i++)
      index.set(
        [0, 1, 2, 2, 1, 3].map(v => v + i * 4),
        i * 6,
      );
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
    /* 'low' takes the picture as it is, 'medium' smaller copies of it where it is shown much smaller: like the 2d context */
    samplers = [gl.LINEAR, gl.LINEAR_MIPMAP_NEAREST].map(min => {
      const s = gl.createSampler();
      gl.samplerParameteri(s, gl.TEXTURE_MIN_FILTER, min);
      gl.samplerParameteri(s, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.samplerParameteri(s, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.samplerParameteri(s, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return s;
    });
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    limit = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), +new URLSearchParams(location.search).get('glmax') || 1e9);
    textures = new WeakMap();
    parts = new WeakMap();
    layers = {};
    gl.bindTexture(gl.TEXTURE_2D, (blank = gl.createTexture()));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  }
  try {
    setUp();
  } catch (e) {
    console.warn(e.message);
    return null;
  }
  HOW = 'glass';
  el.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    lost = true;
  });
  el.addEventListener('webglcontextrestored', () => {
    lost = false;
    setUp();
  });
  /* The picture as the card has it. A canvas that was painted anew says so by counting up its v */
  function textureOf(im, from = im) {
    if (im.layer) return im;
    let q = textures.get(im);
    if (q && q.v === im.v) return q;
    if (!q) textures.set(im, (q = { tex: gl.createTexture() }));
    gl.bindTexture(gl.TEXTURE_2D, q.tex);
    const drawn = im instanceof HTMLImageElement || !!im.piece;
    if (drawn) while (gl.getError() && !gl.isContextLost()); // what went wrong before is not the fault of this one
    if (q.w === im.width && q.h === im.height)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, from);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, from);
    q.w = im.width;
    q.h = im.height;
    q.v = im.v;
    /* smaller copies only of what was drawn by hand; a canvas already has the size it is shown in */
    q.mip = drawn;
    if (q.mip) {
      /* a card short of memory refuses, and would then show black: half the size is better than nothing */
      for (let k = 2; k <= 8 && gl.getError() === gl.OUT_OF_MEMORY; k *= 2) {
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.ceil(im.width / k));
        c.height = Math.max(1, Math.ceil(im.height / k));
        c.getContext('2d').drawImage(from, 0, 0, c.width, c.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      }
      gl.generateMipmap(gl.TEXTURE_2D);
    }
    GLASS_COUNT.largest = Math.max(GLASS_COUNT.largest || 0, im.width, im.height);
    GLASS_COUNT.uploads++;
    return q;
  }

  /* Many older phones take no picture wider or higher than 4096 and show black instead. Such a picture is cut into pieces that overlap by LAP, so that
     anything small lies whole in one of them. Gives [[piece, source x, y, w, h, place x, y, w, h] …] for one drawImage */
  const LAP = 512;
  function inPieces(im, sx, sy, sw, sh, x, y, w, h) {
    let P = parts.get(im);
    if (!P) parts.set(im, (P = new Map()));
    /* where to cut one direction: [start of the piece, from, to] */
    const cuts = (a, len, all) => {
      if (all <= limit) return [[0, a, a + len]];
      const L = [],
        step = limit - LAP;
      for (let p = a; p < a + len - 1e-6;) {
        const o = Math.max(0, Math.floor(p / step)) * step,
          e = Math.min(a + len, o + limit);
        L.push([o, p, e]);
        p = e;
      }
      return L;
    };
    const out = [];
    for (const [oy, y0, y1] of cuts(sy, sh, im.height))
      for (const [ox, x0, x1] of cuts(sx, sw, im.width)) {
        const key = ox + ' ' + oy;
        let c = P.get(key);
        if (!c) {
          c = document.createElement('canvas');
          c.width = Math.min(limit, im.width - ox);
          c.height = Math.min(limit, im.height - oy);
          c.getContext('2d').drawImage(im, -ox, -oy);
          c.piece = true;
          P.set(key, c);
        }
        out.push([c, x0 - ox, y0 - oy, x1 - x0, y1 - y0, x + ((x0 - sx) / sw) * w, y + ((y0 - sy) / sh) * h, ((x1 - x0) / sw) * w, ((y1 - y0) / sh) * h]); // prettier-ignore
      }
    return out;
  }

  /* ---------- the brush ---------- */
  const colours = new Map(),
    probe = document.createElement('canvas').getContext('2d');
  /* any CSS colour as [r, g, b, a], 0 to 255 */
  function colour(s) {
    let q = colours.get(s);
    if (q) return q;
    probe.fillStyle = '#000';
    probe.fillStyle = s;
    const v = probe.fillStyle;
    q =
      v[0] === '#'
        ? [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)).concat(255)
        : v
            .match(/[\d.]+/g)
            .map(Number)
            .map((n, i) => (i === 3 ? n * 255 : n));
    if (colours.size > 4000) colours.clear();
    colours.set(s, q);
    return q;
  }
  const pack = (q, a) =>
    ((Math.max(0, Math.min(255, q[3] * a + 0.5)) << 24) | ((q[2] + 0.5) << 16) | ((q[1] + 0.5) << 8) | (q[0] + 0.5)) >>>
    0;
  const WHITE = [255, 255, 255, 255];
  let n = 0, // quads so far
    target = null; // { w, h, runs, from, frame }
  const targets = [];
  /* what may go to the card in one call: same picture, same way of laying on, same clip */
  function run(tex, mip, kind = 0, guard = pen.guard, short = false) {
    const T = target,
      last = T.runs[T.runs.length - 1],
      blend = pen.globalCompositeOperation;
    if (
      last &&
      last.short === short &&
      last.kind === kind &&
      last.guard === guard &&
      last.blend === blend &&
      last.clip === pen.box &&
      (!tex || !last.tex || (last.tex === tex && last.mip === mip))
    ) {
      if (tex && !last.tex) {
        last.tex = tex;
        last.mip = mip;
      }
      return;
    }
    T.runs.push({ tex, mip, blend, clip: pen.box, kind, guard, short, at: n });
  }
  function corner(k, x, y, u, v, ex, ey, hw, hh, c, w) {
    F[k] = x;
    F[k + 1] = y;
    F[k + 2] = u;
    F[k + 3] = v;
    F[k + 4] = ex;
    F[k + 5] = ey;
    F[k + 6] = hw;
    F[k + 7] = hh;
    I[k + 8] = c;
    I[k + 9] = w;
  }
  const room = () => {
    if (n >= MOST) pour(true);
  };
  /* a piece of a picture, or of plain colour, with its corners at (x, y) and (x + w, y + h) in the numbers of the painter; c0, c1: colour above and below */
  function quad(x, y, w, h, u0, v0, u1, v1, c0, c1, w0 = 0, w1 = 0) {
    const M = pen.m,
      ax = M[0] * x + M[2] * y + M[4],
      ay = M[1] * x + M[3] * y + M[5],
      bx = M[0] * w,
      by = M[1] * w,
      dx = M[2] * h,
      dy = M[3] * h;
    if (unseen(ax, ay, bx, by, dx, dy)) return false;
    const k = n++ * 4 * FLOATS;
    corner(k, ax, ay, u0, v0, 0, 0, 0, 0, c0, w0);
    corner(k + FLOATS, ax + bx, ay + by, u1, v0, 0, 0, 0, 0, c0, w0);
    corner(k + 2 * FLOATS, ax + dx, ay + dy, u0, v1, 0, 0, 0, 0, c1, w1);
    corner(k + 3 * FLOATS, ax + bx + dx, ay + by + dy, u1, v1, 0, 0, 0, 0, c1, w1);
    return true;
  }
  function unseen(ax, ay, bx, by, dx, dy) {
    const q = pen.box,
      x0 = ax + Math.min(0, bx) + Math.min(0, dx),
      x1 = ax + Math.max(0, bx) + Math.max(0, dx),
      y0 = ay + Math.min(0, by) + Math.min(0, dy),
      y1 = ay + Math.max(0, by) + Math.max(0, dy);
    return !(x1 > q[0] && x0 < q[2] && y1 > q[1] && y0 < q[3]);
  }
  /* a rectangle or ellipse with soft edges, in the numbers of the painter: its middle, and half its width and height */
  function shape(cx, cy, hw, hh, c, round, turn) {
    const M = pen.m,
      s = turn ? Math.sin(turn) : 0,
      k0 = turn ? Math.cos(turn) : 1,
      X = [M[0] * k0 + M[2] * s, M[1] * k0 + M[3] * s],
      Y = [M[2] * k0 - M[0] * s, M[3] * k0 - M[1] * s],
      sx = Math.hypot(...X) || 1e-6,
      sy = Math.hypot(...Y) || 1e-6,
      W = Math.abs(hw) * sx,
      H = Math.abs(hh) * sy,
      ew = W + 1,
      eh = H + 1,
      ux = (X[0] / sx) * ew,
      uy = (X[1] / sx) * ew,
      vx = (Y[0] / sy) * eh,
      vy = (Y[1] / sy) * eh,
      ox = M[0] * cx + M[2] * cy + M[4],
      oy = M[1] * cx + M[3] * cy + M[5];
    if (W < 1e-3 || H < 1e-3 || unseen(ox - ux - vx, oy - uy - vy, 2 * ux, 2 * uy, 2 * vx, 2 * vy)) return;
    room();
    run(null);
    const k = n++ * 4 * FLOATS,
      e = round ? -W : W;
    corner(k, ox - ux - vx, oy - uy - vy, -9, 0, -ew, -eh, e, H, c, 0);
    corner(k + FLOATS, ox + ux - vx, oy + uy - vy, -9, 0, ew, -eh, e, H, c, 0);
    corner(k + 2 * FLOATS, ox - ux + vx, oy - uy + vy, -9, 0, -ew, eh, e, H, c, 0);
    corner(k + 3 * FLOATS, ox + ux + vx, oy + uy + vy, -9, 0, ew, eh, e, H, c, 0);
  }
  class Fade {
    constructor(x0, y0, x1, y1) {
      Object.assign(this, { x0, y0, x1, y1, stops: [] });
    }
    addColorStop(t, c) {
      this.stops.push([t, colour(c)]);
    }
    at(y) {
      return this.tone((y - this.y0) / (this.y1 - this.y0));
    }
    tone(t) {
      const S = this.stops;
      if (t <= S[0][0]) return S[0][1];
      for (let i = 1; i < S.length; i++)
        if (t <= S[i][0]) {
          const k = (t - S[i - 1][0]) / (S[i][0] - S[i - 1][0]);
          return S[i][1].map((v, j) => S[i - 1][1][j] + (v - S[i - 1][1][j]) * k);
        }
      return S[S.length - 1][1];
    }
    /* the heights between y and y + h where the colour bends */
    cuts(y, h) {
      const L = this.stops.map(([t]) => this.y0 + t * (this.y1 - this.y0)).filter(v => v > y && v < y + h);
      return [y, ...L.sort((a, b) => a - b), y + h];
    }
  }
  const veiled = () => !!pen.veil && pen.globalCompositeOperation !== 'lighter',
    dim = q => (veiled() ? q.map((v, i) => (i < 3 ? v + ((pen.veil[i] - v) * pen.veil[3]) / 255 : v)) : q);
  const plainFill = () => {
    if (typeof pen.fillStyle !== 'string') throw new Error('glass: a gradient fills only rectangles');
    return pack(dim(colour(pen.fillStyle)), pen.globalAlpha);
  };
  const KEPT = [
    'globalAlpha',
    'globalCompositeOperation',
    'fillStyle',
    'strokeStyle',
    'lineWidth',
    'lineCap',
    'lineJoin',
    'imageSmoothingQuality',
    'box',
    'guard',
    'dash',
  ];
  const saved = [];
  let path = []; // shapes: { ell: [...] }, { rect: [...] }, or { L: [points], shut }
  const line = () => {
    const q = path[path.length - 1];
    return q && q.L && !q.shut ? q.L : (path.push({ L: [] }), path[path.length - 1].L);
  };
  const pen = {
    glass: true,
    m: [1, 0, 0, 1, 0, 0],
    box: [0, 0, 1, 1],
    canvas: { width: 1, height: 1 },
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    guard: 0, // which clips of the fine brush hold
    dash: [],
    imageSmoothingQuality: 'medium',
    /* for whole pictures: [colour of the top, of the bottom] to multiply by, and to lay over. Set it, draw, set it back to null */
    tint: null,
    wash: null,
    /* a thin colour over everything that is painted, as [r, g, b, a], 0 to 255 (the veil over the land, js/draw.js). What shines is left alone */
    veil: null,
    save() {
      saved.push([this.m.slice(), ...KEPT.map(k => this[k])]);
    },
    restore() {
      const q = saved.pop(),
        held = this.guard;
      this.m = q[0];
      KEPT.forEach((k, i) => (this[k] = q[i + 1]));
      if (held !== this.guard) unclip(held & ~this.guard);
    },
    setTransform(a, b, c, d, e, f) {
      this.m = typeof a === 'object' ? [a.a, a.b, a.c, a.d, a.e, a.f] : [a, b, c, d, e, f];
    },
    getTransform() {
      const [a, b, c, d, e, f] = this.m;
      return { a, b, c, d, e, f };
    },
    transform(a, b, c, d, e, f) {
      const M = this.m;
      this.m = [
        M[0] * a + M[2] * b,
        M[1] * a + M[3] * b,
        M[0] * c + M[2] * d,
        M[1] * c + M[3] * d,
        M[0] * e + M[2] * f + M[4],
        M[1] * e + M[3] * f + M[5],
      ];
    },
    translate(x, y) {
      this.transform(1, 0, 0, 1, x, y);
    },
    scale(x, y) {
      this.transform(x, 0, 0, y, 0, 0);
    },
    rotate(t) {
      const s = Math.sin(t),
        c = Math.cos(t);
      this.transform(c, s, -s, c, 0, 0);
    },
    createLinearGradient(x0, y0, x1, y1) {
      if (x0 !== x1 && !target.fine) throw new Error('glass: gradients run straight down');
      return new Fade(x0, y0, x1, y1);
    },
    fillRect(x, y, w, h) {
      if (this.fillStyle instanceof Fade && target.fine) {
        const kept = [lines, last, shutAt];
        this.beginPath();
        this.rect(x, y, w, h);
        this.fill();
        [lines, last, shutAt] = kept;
        return;
      }
      if (this.fillStyle instanceof Fade) {
        const Y = this.fillStyle.cuts(y, h);
        room();
        run(null);
        for (let i = 1; i < Y.length; i++) {
          room();
          const [a, b] = [Y[i - 1], Y[i]].map(v => pack(dim(this.fillStyle.at(v)), this.globalAlpha));
          quad(x, Y[i - 1], w, Y[i] - Y[i - 1], -9, 0, -9, 0, a, b);
        }
        return;
      }
      shape(x + w / 2, y + h / 2, w / 2, h / 2, plainFill());
    },
    drawImage(im, ...a) {
      if (this.globalAlpha <= 0.002) return;
      let sx = 0,
        sy = 0,
        sw = im.width,
        sh = im.height,
        x,
        y,
        w,
        h;
      if (a.length > 4) [sx, sy, sw, sh, x, y, w, h] = a;
      else [x, y, w = sw, h = sh] = a;
      const M = this.m;
      if (unseen(M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5], M[0] * w, M[1] * w, M[2] * h, M[3] * h))
        return;
      if (!im.layer && (im.width > limit || im.height > limit)) {
        for (const p of inPieces(im, sx, sy, sw, sh, x, y, w, h)) this.drawImage(...p);
        return;
      }
      room();
      const q = textureOf(im);
      run(q.tex, q.mip && this.imageSmoothingQuality !== 'low', 0, pen.guard, !target.fine && !this.wash && !veiled());
      const W = im.width,
        H = im.height,
        u0 = sx / W,
        u1 = (sx + sw) / W,
        c = pack(WHITE, this.globalAlpha),
        v = veiled() ? pack(this.veil, 1) : 0;
      if (!this.tint && !this.wash) return quad(x, y, w, h, u0, sy / H, u1, (sy + sh) / H, c, c, v, v);
      /* tint and wash are gradients over the whole height of the picture */
      const G = this.tint || this.wash,
        Y = G.cuts(sy, sh);
      for (let i = 1; i < Y.length; i++) {
        room();
        const [t0, t1] = [Y[i - 1], Y[i]],
          col = v => (this.tint ? pack([...this.tint.at(v).slice(0, 3), 255], this.globalAlpha) : c),
          over = v => (this.wash ? pack(this.wash.at(v), 1) : 0),
          k = h / sh;
        quad(x, y + (t0 - sy) * k, w, (t1 - t0) * k, u0, t0 / H, u1, t1 / H, col(t0), col(t1), over(t0), over(t1));
      }
    },
    /* a mirror in moving water: the rows of a picture from its foot upward, laid downward from y; side(d) and strength(d): how far the water at depth d
       pushes it aside, and how clear it still is. step: depth of one strip; by: rows of the picture that fit in one unit of depth */
    mirror(im, x, y, w, deep, step, by, side, strength) {
      const q = textureOf(im),
        H = im.height,
        M = this.m,
        A = this.globalAlpha;
      let d0 = 0,
        s0 = side(0),
        a0 = strength(0);
      room();
      run(q.tex, false, 0, 0, true);
      while (d0 < deep && H - d0 * by > 0) {
        const d1 = Math.min(deep, d0 + step, H / by),
          s1 = side(d1),
          a1 = strength(d1),
          c0 = pack(WHITE, a0 * A),
          c1 = pack(WHITE, a1 * A),
          v0 = 1 - (d0 * by) / H,
          v1 = 1 - (d1 * by) / H,
          Y0 = M[3] * (y + d0) + M[5],
          Y1 = M[3] * (y + d1) + M[5];
        if (Y1 > pen.box[1] && Y0 < pen.box[3]) {
          room();
          const k = n++ * 4 * FLOATS,
            X = v => M[0] * v + M[4];
          corner(k, X(x + s0), Y0, 0, v0, 0, 0, 0, 0, c0, 0);
          corner(k + FLOATS, X(x + w + s0), Y0, 1, v0, 0, 0, 0, 0, c0, 0);
          corner(k + 2 * FLOATS, X(x + s1), Y1, 0, v1, 0, 0, 0, 0, c1, 0);
          corner(k + 3 * FLOATS, X(x + w + s1), Y1, 1, v1, 0, 0, 0, 0, c1, 0);
        }
        if (d1 <= d0) break;
        [d0, s0, a0] = [d1, s1, a1];
      }
    },
  };
  const BROAD = {
    beginPath() {
      path = [];
    },
    moveTo(x, y) {
      path.push({ L: [[x, y]] });
    },
    lineTo(x, y) {
      line().push([x, y]);
    },
    quadraticCurveTo(a, b, x, y) {
      const L = line(),
        [px, py] = L[L.length - 1];
      for (let i = 1; i <= 8; i++) {
        const t = i / 8,
          s = 1 - t;
        L.push([s * s * px + 2 * s * t * a + t * t * x, s * s * py + 2 * s * t * b + t * t * y]);
      }
    },
    ellipse(x, y, rx, ry, turn, from, to) {
      if (to - from >= 6.28) return void path.push({ ell: [x, y, rx, ry, turn] });
      const L = line();
      for (let i = 0; i <= 10; i++) {
        const t = from + ((to - from) * i) / 10;
        L.push([x + Math.cos(t) * rx, y + Math.sin(t) * ry]);
      }
    },
    arc(x, y, r, from, to) {
      pen.ellipse(x, y, r, r, 0, from, to);
    },
    rect(x, y, w, h) {
      path.push({ rect: [x, y, w, h] });
    },
    roundRect(x, y, w, h, r) {
      this.moveTo(x + r, y);
      for (const [a, b, c, d, e, f] of [
        [x + w - r, y, x + w, y, x + w, y + r],
        [x + w, y + h - r, x + w, y + h, x + w - r, y + h],
        [x + r, y + h, x, y + h, x, y + h - r],
        [x, y + r, x, y, x + r, y],
      ])
        (this.lineTo(a, b), this.quadraticCurveTo(c, d, e, f));
    },
    closePath() {
      const q = path[path.length - 1];
      if (q && q.L) {
        q.L.push(q.L[0]);
        q.shut = true;
      }
    },
    fill() {
      const c = plainFill(),
        M = pen.m;
      for (const q of path) {
        if (q.ell) shape(q.ell[0], q.ell[1], q.ell[2], q.ell[3], c, true, q.ell[4]);
        else if (q.rect) pen.fillRect(...q.rect);
        else {
          /* a fan of triangles: right for everything that bulges outward */
          const P = q.L.map(([x, y]) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]);
          for (let i = 2; i < P.length; i += 2) {
            room();
            run(null);
            const k = n++ * 4 * FLOATS,
              D = P[Math.min(i + 1, P.length - 1)];
            corner(k, ...P[i - 1], -9, 0, 0, 0, 0, 0, c, 0);
            corner(k + FLOATS, ...P[0], -9, 0, 0, 0, 0, 0, c, 0);
            corner(k + 2 * FLOATS, ...P[i], -9, 0, 0, 0, 0, 0, c, 0);
            corner(k + 3 * FLOATS, ...D, -9, 0, 0, 0, 0, 0, c, 0);
          }
        }
      }
    },
    stroke() {
      const c = pack(dim(colour(pen.strokeStyle)), pen.globalAlpha);
      for (let { L, rect, ell } of path) {
        if (rect) {
          const [x, y, w, h] = rect;
          L = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; // prettier-ignore
        } else if (ell) {
          const [x, y, rx, ry, turn = 0] = ell,
            s = Math.sin(turn),
            k = Math.cos(turn);
          L = Array.from({ length: 33 }, (_, i) => {
            const a = Math.cos((i / 32) * 2 * Math.PI) * rx,
              b = Math.sin((i / 32) * 2 * Math.PI) * ry;
            return [x + a * k - b * s, y + a * s + b * k];
          });
        }
        if (L)
          for (let i = 1; i < L.length; i++) {
            const [[a, b], [x, y]] = [L[i - 1], L[i]],
              l = Math.hypot(x - a, y - b),
              cap = pen.lineCap === 'round' && (i === 1 || i === L.length - 1) ? pen.lineWidth * 0.3 : 0.1;
            shape((a + x) / 2, (b + y) / 2, l / 2 + cap, pen.lineWidth / 2, c, false, Math.atan2(y - b, x - a));
          }
      }
    },
    /* only upright rectangles */
    clip() {
      const q = path.length === 1 && path[0].rect,
        M = pen.m;
      if (!q || Math.abs(M[1]) + Math.abs(M[2]) > 1e-6) throw new Error('glass: only an upright rectangle can clip');
      const X = [M[0] * q[0] + M[4], M[0] * (q[0] + q[2]) + M[4]].map(Math.round).sort((a, b) => a - b),
        Y = [M[3] * q[1] + M[5], M[3] * (q[1] + q[3]) + M[5]].map(Math.round).sort((a, b) => a - b),
        B = pen.box;
      pen.box = [Math.max(B[0], X[0]), Math.max(B[1], Y[0]), Math.min(B[2], X[1]), Math.min(B[3], Y[1])];
    },
  };

  /* ---------- the fine brush ----------
     A shape is not cut into triangles; it is counted. A fan of triangles from its first corner adds one to a hidden number (the stencil) under every
     point it covers, or takes one away where it runs backward. What is not at nought afterwards lies inside, whatever the outline does. Then one
     rectangle is laid over all of it that only sticks there, and sets the numbers back. The three highest bits say which clips a point lies in. */
  const BITS = [128, 64, 32],
    IN = 224,
    COUNT = 31;
  /* kinds of a run: 0 paint inside the clips, 1 count, 2 lay on what was counted, 3 make a clip of it (guard: its bit), 4 end that clip */
  function stencil(kind, guard) {
    const show = kind === 0 || kind === 2;
    gl.colorMask(show, show, show, show);
    if (kind < 2) {
      gl.stencilFunc(gl.EQUAL, guard, IN);
      gl.stencilMask(COUNT);
      if (kind) {
        gl.stencilOpSeparate(gl.FRONT, gl.KEEP, gl.KEEP, gl.INCR_WRAP);
        gl.stencilOpSeparate(gl.BACK, gl.KEEP, gl.KEEP, gl.DECR_WRAP);
      } else gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
    } else if (kind === 4) {
      gl.stencilFunc(gl.ALWAYS, 0, 255);
      gl.stencilMask(guard);
      gl.stencilOp(gl.ZERO, gl.ZERO, gl.ZERO);
    } else {
      gl.stencilFunc(gl.NOTEQUAL, kind === 3 ? guard : 0, COUNT);
      gl.stencilMask(kind === 3 ? guard | COUNT : COUNT);
      gl.stencilOp(gl.KEEP, gl.KEEP, kind === 3 ? gl.REPLACE : gl.ZERO);
    }
  }
  /* here a path is a list of lines through points of the picture, each [x, y, x, y ...], as a canvas keeps it: turned and scaled when it is drawn */
  let lines = [],
    last = null,
    shutAt = new Set();
  const at = (x, y) => [pen.m[0] * x + pen.m[2] * y + pen.m[4], pen.m[1] * x + pen.m[3] * y + pen.m[5]],
    begin = p => (lines.push((last = [...p])), last);
  function fan(P, c) {
    for (let i = 4; i < P.length; i += 4) {
      const k = n++ * 4 * FLOATS,
        d = i + 2 < P.length ? i + 2 : i;
      corner(k, P[i - 2], P[i - 1], -9, 0, 0, 0, 0, 0, c, 0);
      corner(k + FLOATS, P[0], P[1], -9, 0, 0, 0, 0, 0, c, 0);
      corner(k + 2 * FLOATS, P[i], P[i + 1], -9, 0, 0, 0, 0, 0, c, 0);
      corner(k + 3 * FLOATS, P[d], P[d + 1], -9, 0, 0, 0, 0, 0, c, 0);
    }
  }
  /* does it bulge outward everywhere, once round? Then the fan alone is right */
  function bulges(P) {
    let sign = 0,
      turns = 0,
      dir = 0,
      px = P[0] - P[P.length - 2],
      py = P[1] - P[P.length - 1];
    for (let i = 0; i < P.length; i += 2) {
      const j = (i + 2) % P.length,
        x = P[j] - P[i],
        y = P[j + 1] - P[i + 1],
        k = px * y - py * x;
      if (Math.abs(x) + Math.abs(y) < 1e-6) continue;
      if (Math.abs(k) > 1e-3) {
        if (sign && k > 0 !== sign > 0) return false;
        sign = k;
      }
      const d = Math.sign(x);
      if (d && d !== dir) {
        if (dir) turns++;
        dir = d;
      }
      px = x;
      py = y;
    }
    return turns < 3;
  }
  const bounds = L => {
    let a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9;
    for (const P of L)
      for (let i = 0; i < P.length; i += 2) {
        a = Math.min(a, P[i]);
        b = Math.min(b, P[i + 1]);
        c = Math.max(c, P[i]);
        d = Math.max(d, P[i + 1]);
      }
    return [a - 1, b - 1, c + 1, d + 1];
  };
  /* the rectangle that is laid over what was counted, as four corners with a colour for the first two and the last two */
  function sheet4(a, b, c, d, c0, c1) {
    room();
    const k = n++ * 4 * FLOATS;
    corner(k, a[0], a[1], -9, 0, 0, 0, 0, 0, c0, 0);
    corner(k + FLOATS, b[0], b[1], -9, 0, 0, 0, 0, 0, c0, 0);
    corner(k + 2 * FLOATS, c[0], c[1], -9, 0, 0, 0, 0, 0, c1, 0);
    corner(k + 3 * FLOATS, d[0], d[1], -9, 0, 0, 0, 0, 0, c1, 0);
  }
  const over = ([a, b, c, d], q = 0) => sheet4([a, b], [c, b], [a, d], [c, d], q, q);
  function count(L) {
    run(null, false, 1);
    for (const P of L) {
      roomFor(P.length / 4);
      fan(P, 0);
    }
  }
  const roomFor = k => {
    if (n + k + 2 > MOST) pour(true);
  };
  /* lay a colour or a gradient over what was counted */
  function cover(B, style) {
    run(null, false, 2);
    if (!(style instanceof Fade)) return over(B, pack(colour(style), pen.globalAlpha));
    /* in strips across its direction, one for each piece between two of its colours */
    const back = inverse(pen.m),
      dx = style.x1 - style.x0,
      dy = style.y1 - style.y0,
      l = dx * dx + dy * dy || 1e-9;
    let t0 = 1e9,
      t1 = -1e9,
      s0 = 1e9,
      s1 = -1e9;
    for (const [x, y] of [
      [B[0], B[1]],
      [B[2], B[1]],
      [B[0], B[3]],
      [B[2], B[3]],
    ]) {
      const ux = back[0] * x + back[2] * y + back[4] - style.x0,
        uy = back[1] * x + back[3] * y + back[5] - style.y0,
        t = (ux * dx + uy * dy) / l,
        q = (uy * dx - ux * dy) / l;
      t0 = Math.min(t0, t);
      t1 = Math.max(t1, t);
      s0 = Math.min(s0, q);
      s1 = Math.max(s1, q);
    }
    const T = [t0, ...style.stops.map(q => q[0]).filter(t => t > t0 && t < t1), t1],
      p = (t, q) => at(style.x0 + t * dx - q * dy, style.y0 + t * dy + q * dx),
      c = t => pack(style.tone(t), pen.globalAlpha);
    for (let i = 1; i < T.length; i++)
      sheet4(p(T[i - 1], s0), p(T[i - 1], s1), p(T[i], s0), p(T[i], s1), c(T[i - 1]), c(T[i]));
  }
  const inverse = ([a, b, c, d, e, f]) => {
    const k = 1 / (a * d - b * c || 1e-9);
    return [d * k, -b * k, -c * k, a * k, (c * f - d * e) * k, (b * e - a * f) * k];
  };
  const held = {}; // where each clip lies, so no more than that is set back
  function unclip(bits) {
    for (const b of BITS)
      if (bits & b && held[b]) {
        run(null, false, 4, b);
        over(held[b]);
      }
  }
  /* how many short lines a curve of this length needs */
  const steps = l => Math.max(3, Math.min(20, Math.ceil(Math.sqrt(l) * 0.9)));
  /* A line with its width: one piece for each short stretch, all running the same way round, and discs where it ends or turns sharply. It is the part
     the hero asks for most, so it makes no lists: qx, qy are the points in the numbers of the painter, dx, dy the ways from each to the next */
  let qx = new Float64Array(1024),
    qy = new Float64Array(1024),
    dx = new Float64Array(1024),
    dy = new Float64Array(1024),
    jx = 0,
    jy = 0;
  const reach = [0, 0, 0, 0];
  /* where two pieces meet they share their corners, unless the turn is sharp: there a disc rounds it */
  function joint(i, j, h, round) {
    const dot = dx[i] * dx[j] + dy[i] * dy[j];
    if (round ? dot < 0.94 : dot < -0.98) return false;
    const k = h / (1 + dot);
    jx = -(dy[i] + dy[j]) * k;
    jy = (dx[i] + dx[j]) * k;
    return true;
  }
  function piece(ax, ay, ux, uy, bx, by, vx, vy, c) {
    const M = pen.m,
      k = n++ * 4 * FLOATS;
    let x0 = 1e9,
      y0 = 1e9,
      x1 = -1e9,
      y1 = -1e9;
    for (let i = 0; i < 4; i++) {
      const q = i % 2 ? -1 : 1,
        px = i < 2 ? ax + q * ux : bx + q * vx,
        py = i < 2 ? ay + q * uy : by + q * vy,
        x = M[0] * px + M[2] * py + M[4],
        y = M[1] * px + M[3] * py + M[5];
      corner(k + i * FLOATS, x, y, -9, 0, 0, 0, 0, 0, c, 0);
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    grow(x0, y0, x1, y1);
  }
  function grow(x0, y0, x1, y1) {
    if (x0 - 1 < reach[0]) reach[0] = x0 - 1;
    if (y0 - 1 < reach[1]) reach[1] = y0 - 1;
    if (x1 + 1 > reach[2]) reach[2] = x1 + 1;
    if (y1 + 1 > reach[3]) reach[3] = y1 + 1;
  }
  function disc(x, y, h, c, solid) {
    if (solid) return shape(x, y, h, h, c, true);
    const k = Math.max(8, steps(Math.hypot(pen.m[0], pen.m[1]) * h * 14)),
      P = [];
    for (let i = 0; i < k; i++) P.push(...at(x + Math.cos((i / k) * 6.2832) * h, y + Math.sin((i / k) * 6.2832) * h));
    roomFor(k);
    fan(P, 0);
    grow(...bounds([P]));
  }
  function outline(c, solid) {
    const back = inverse(pen.m),
      h = pen.lineWidth / 2,
      round = pen.lineJoin === 'round',
      caps = pen.lineCap === 'round';
    reach[0] = reach[1] = 1e9;
    reach[2] = reach[3] = -1e9;
    for (const P of pen.dash.length ? dashed(back) : lines) {
      let m = 0;
      if (P.length / 2 > qx.length) [qx, qy, dx, dy] = [0, 0, 0, 0].map(() => new Float64Array(P.length));
      for (let i = 0; i < P.length; i += 2) {
        const x = back[0] * P[i] + back[2] * P[i + 1] + back[4],
          y = back[1] * P[i] + back[3] * P[i + 1] + back[5];
        if (m && Math.abs(x - qx[m - 1]) + Math.abs(y - qy[m - 1]) < 1e-4) continue;
        qx[m] = x;
        qy[m++] = y;
      }
      const loop = m > 2 && shutAt.has(P);
      if (loop && Math.abs(qx[0] - qx[m - 1]) + Math.abs(qy[0] - qy[m - 1]) < 1e-4) m--;
      if (m < 2) {
        if (m && caps && P.length > 2) disc(qx[0], qy[0], h, c, solid);
        continue;
      }
      const N = loop ? m : m - 1;
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % m,
          x = qx[j] - qx[i],
          y = qy[j] - qy[i],
          l = Math.sqrt(x * x + y * y);
        dx[i] = x / l;
        dy[i] = y / l;
      }
      let ux = -dy[0] * h,
        uy = dx[0] * h,
        lastX = -dy[N - 1] * h,
        lastY = dx[N - 1] * h;
      if (loop)
        if (joint(N - 1, 0, h, round)) {
          ux = lastX = jx;
          uy = lastY = jy;
        } else if (round) disc(qx[0], qy[0], h, c, solid);
      roomFor(N);
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % m;
        let vx = lastX,
          vy = lastY,
          wx = 0,
          wy = 0,
          sharp = false;
        if (i < N - 1)
          if (joint(i, i + 1, h, round)) {
            vx = wx = jx;
            vy = wy = jy;
          } else {
            vx = -dy[i] * h;
            vy = dx[i] * h;
            wx = -dy[i + 1] * h;
            wy = dx[i + 1] * h;
            sharp = round;
          }
        roomFor(1);
        piece(qx[i], qy[i], ux, uy, qx[j], qy[j], vx, vy, c);
        if (sharp) disc(qx[j], qy[j], h, c, solid);
        ux = wx;
        uy = wy;
      }
      if (!loop && caps) {
        disc(qx[0], qy[0], h, c, solid);
        disc(qx[m - 1], qy[m - 1], h, c, solid);
      }
    }
  }
  function dashed(back) {
    const out = [],
      k = 1 / (Math.sqrt(Math.abs(back[0] * back[3] - back[1] * back[2])) || 1),
      D = pen.dash.map(v => v * k);
    for (const P of lines) {
      let i = 0,
        left = D[0],
        part = [P[0], P[1]];
      for (let j = 2; j < P.length; j += 2) {
        let [x, y] = [P[j - 2], P[j - 1]],
          l = Math.hypot(P[j] - x, P[j + 1] - y);
        while (l > left) {
          x += ((P[j] - x) * left) / l;
          y += ((P[j + 1] - y) * left) / l;
          l -= left;
          part.push(x, y);
          if (i % 2 === 0) out.push(part);
          part = [x, y];
          left = D[++i % D.length];
        }
        left -= l;
        part.push(P[j], P[j + 1]);
      }
      if (i % 2 === 0) out.push(part);
    }
    return out;
  }
  const FINE = {
    beginPath() {
      lines = [];
      last = null;
      shutAt = new Set();
    },
    moveTo(x, y) {
      begin(at(x, y));
    },
    lineTo(x, y) {
      if (last) last.push(...at(x, y));
      else begin(at(x, y));
    },
    quadraticCurveTo(a, b, x, y) {
      const P = last || begin(at(a, b)),
        X = P[P.length - 2],
        Y = P[P.length - 1],
        [ax, ay] = at(a, b),
        [ex, ey] = at(x, y),
        k = steps(Math.hypot(ax - X, ay - Y) + Math.hypot(ex - ax, ey - ay));
      for (let i = 1; i <= k; i++) {
        const t = i / k,
          s = 1 - t;
        P.push(s * s * X + 2 * s * t * ax + t * t * ex, s * s * Y + 2 * s * t * ay + t * t * ey);
      }
    },
    bezierCurveTo(a, b, c, d, x, y) {
      const P = last || begin(at(a, b)),
        X = P[P.length - 2],
        Y = P[P.length - 1],
        [ax, ay] = at(a, b),
        [bx, by] = at(c, d),
        [ex, ey] = at(x, y),
        k = steps(Math.hypot(ax - X, ay - Y) + Math.hypot(bx - ax, by - ay) + Math.hypot(ex - bx, ey - by));
      for (let i = 1; i <= k; i++) {
        const t = i / k,
          s = 1 - t,
          p = s * s * s,
          q = 3 * s * s * t,
          r = 3 * s * t * t,
          u = t * t * t;
        P.push(p * X + q * ax + r * bx + u * ex, p * Y + q * ay + r * by + u * ey);
      }
    },
    ellipse(x, y, rx, ry, turn, from, to) {
      let span = to - from;
      if (span < 0) span = (span % 6.283185307) + 6.283185307;
      span = Math.min(span, 6.283185307);
      const size = Math.hypot(pen.m[0], pen.m[1]) * Math.max(rx, ry),
        k = Math.max(3, Math.ceil(steps(size * 14) * (span / 6.283185307))),
        s = Math.sin(turn),
        c = Math.cos(turn);
      for (let i = 0; i <= k; i++) {
        const t = from + (span * i) / k,
          u = Math.cos(t) * rx,
          v = Math.sin(t) * ry,
          p = at(x + u * c - v * s, y + u * s + v * c);
        if (last) last.push(...p);
        else begin(p);
      }
      if (span > 6.2831) shutAt.add(last);
    },
    arc(x, y, r, from, to) {
      this.ellipse(x, y, r, r, 0, from, to);
    },
    rect(x, y, w, h) {
      begin(at(x, y)).push(...at(x + w, y), ...at(x + w, y + h), ...at(x, y + h));
      this.closePath();
    },
    roundRect(x, y, w, h, r) {
      this.moveTo(x + r, y);
      for (const [a, b, c, d, e, f] of [
        [x + w - r, y, x + w, y, x + w, y + r],
        [x + w, y + h - r, x + w, y + h, x + w - r, y + h],
        [x + r, y + h, x, y + h, x, y + h - r],
        [x, y + r, x, y, x + r, y],
      ])
        (this.lineTo(a, b), this.quadraticCurveTo(c, d, e, f));
    },
    closePath() {
      if (!last) return;
      const [x, y] = last;
      shutAt.add(last);
      last.push(x, y);
      last = null;
      begin([x, y]);
    },
    setLineDash(d) {
      pen.dash = d;
    },
    fill() {
      const L = lines.filter(P => P.length > 4);
      if (!L.length || pen.globalAlpha <= 0.002) return;
      if (L.length === 1 && typeof pen.fillStyle === 'string' && bulges(L[0])) {
        roomFor(L[0].length / 4);
        run(null);
        return fan(L[0], plainFill());
      }
      count(L);
      cover(bounds(L), pen.fillStyle);
    },
    stroke() {
      if (pen.globalAlpha <= 0.002) return;
      const c = typeof pen.strokeStyle === 'string' ? pack(colour(pen.strokeStyle), pen.globalAlpha) : 0;
      if (c >>> 24 === 255) {
        run(null);
        return outline(c, true);
      }
      /* what shines through may not be laid on twice where the pieces meet */
      run(null, false, 1);
      outline(0, false);
      if (reach[2] > reach[0]) cover(reach.slice(), pen.strokeStyle);
    },
    clip() {
      const L = lines.filter(P => P.length > 4),
        bit = BITS.find(b => !(pen.guard & b));
      if (!bit) throw new Error('glass: only three clips inside each other');
      count(L);
      run(null, false, 3, bit);
      held[bit] = L.length && bounds(L);
      if (L.length) over(held[bit]);
      pen.guard |= bit;
    },
  };

  /* ---------- where it paints ---------- */
  function open(w, h, frame, fine) {
    targets.push([target, pen.m, pen.canvas, KEPT.map(k => pen[k])]);
    target = { w, h, frame, fine, runs: [], from: n };
    Object.assign(pen, fine ? FINE : BROAD);
    pen.guard = 0;
    pen.dash = [];
    pen.canvas = { width: w, height: h };
    pen.box = [0, 0, w, h];
    pen.m = [1, 0, 0, 1, 0, 0];
    pen.globalAlpha = 1;
    pen.globalCompositeOperation = 'source-over';
    pen.imageSmoothingQuality = 'medium';
  }
  /* hand all quads of this target to the card */
  function pour(more) {
    const T = target;
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.frame);
    gl.viewport(0, 0, T.w, T.h);
    if (!T.clean) {
      gl.disable(gl.SCISSOR_TEST);
      gl.clearColor(0, 0, 0, 0);
      if (T.fine) gl.stencilMask(255);
      gl.clear(gl.COLOR_BUFFER_BIT | (T.fine ? gl.STENCIL_BUFFER_BIT : 0));
      T.clean = true;
    }
    if (n > T.from) {
      gl.bindTexture(gl.TEXTURE_2D, blank); // a layer may not be read while it is painted
      for (const q of [plain, full]) {
        gl.useProgram(q.program);
        gl.uniform3f(q.size, 2 / T.w, 2 / T.h, T.frame ? 1 : -1);
      }
      gl.bufferData(gl.ARRAY_BUFFER, F.subarray(T.from * 4 * FLOATS, n * 4 * FLOATS), gl.STREAM_DRAW);
      let blend = '',
        clip = null,
        tex = null,
        mip = null,
        way = '',
        short = false;
      if (T.fine) gl.enable(gl.STENCIL_TEST);
      T.runs.forEach((r, i) => {
        const to = i + 1 < T.runs.length ? T.runs[i + 1].at : n;
        if (to <= r.at) return;
        if (r.short !== short) gl.useProgram(((short = r.short) ? plain : full).program);
        if (r.blend !== blend) {
          blend = r.blend;
          if (blend === 'source-over') gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          else if (blend === 'lighter') gl.blendFunc(gl.ONE, gl.ONE);
          else if (blend === 'multiply')
            gl.blendFunc(gl.DST_COLOR, gl.ZERO); // right for solid pictures only, and the light is one
          else if (blend === 'destination-out') gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
          else throw new Error('glass: cannot lay on as ' + blend);
        }
        if (r.clip !== clip) {
          clip = r.clip;
          const [a, b, c, d] = clip,
            H = Math.max(0, d - b);
          gl.enable(gl.SCISSOR_TEST);
          gl.scissor(a, T.frame ? b : T.h - d, Math.max(0, c - a), H);
        }
        if (T.fine && r.kind + ' ' + r.guard !== way) {
          way = r.kind + ' ' + r.guard;
          stencil(r.kind, r.guard);
        }
        if (r.tex && r.tex !== tex) gl.bindTexture(gl.TEXTURE_2D, (tex = r.tex));
        if (r.tex && r.mip !== mip) gl.bindSampler(0, samplers[(mip = r.mip) ? 1 : 0]);
        gl.drawElements(gl.TRIANGLES, (to - r.at) * 6, gl.UNSIGNED_SHORT, (r.at - T.from) * 12);
        GLASS_COUNT.calls++;
      });
      gl.disable(gl.SCISSOR_TEST);
      if (T.fine) {
        gl.disable(gl.STENCIL_TEST);
        gl.colorMask(true, true, true, true);
      }
      GLASS_COUNT.quads += n - T.from;
    }
    n = T.from;
    T.runs = more ? [{ ...T.runs[T.runs.length - 1], at: n }] : [];
  }
  function shut() {
    let k;
    pour(false);
    [target, pen.m, pen.canvas, k] = targets.pop();
    KEPT.forEach((q, i) => (pen[q] = k[i]));
    Object.assign(pen, target?.fine ? FINE : BROAD);
  }
  /* A picture that is painted on the way, at its own size, and then laid on like any other. Ask for it before the brush needs it */
  function layer(name, w, h, f) {
    w = Math.max(1, Math.min(limit, Math.ceil(w)));
    h = Math.max(1, Math.min(limit, Math.ceil(h)));
    let q = layers[name];
    if (!q) {
      q = layers[name] = { layer: true, tex: gl.createTexture(), frame: gl.createFramebuffer(), mip: false };
    }
    if (q.width !== w || q.height !== h) {
      gl.bindTexture(gl.TEXTURE_2D, q.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, q.frame);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, q.tex, 0);
      q.width = w;
      q.height = h;
    }
    open(w, h, q.frame);
    f(pen);
    shut();
    return q;
  }
  /* the same for the fine brush: painted at twice its size with four points in each dot, so every edge has sixteen steps, like that of a canvas */
  function figure(name, w, h, f, plain) {
    const z = w * h < 6e5 && !plain ? 2 : 1,
      most = gl.getParameter(gl.MAX_SAMPLES),
      q = layer(name, w * z, h * z, () => {});
    if (q.softW !== q.width || q.softH !== q.height) {
      q.soft ??= gl.createFramebuffer();
      q.colour ??= gl.createRenderbuffer();
      q.stencil ??= gl.createRenderbuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, q.soft);
      for (const [b, type, at] of [
        [q.colour, gl.RGBA8, gl.COLOR_ATTACHMENT0],
        [q.stencil, gl.DEPTH24_STENCIL8, gl.DEPTH_STENCIL_ATTACHMENT],
      ]) {
        gl.bindRenderbuffer(gl.RENDERBUFFER, b);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, Math.min(most, z > 1 ? 4 : 8), type, q.width, q.height);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, at, gl.RENDERBUFFER, b);
      }
      q.softW = q.width;
      q.softH = q.height;
    }
    open(q.width, q.height, q.soft, true);
    pen.m = [z, 0, 0, z, 0, 0];
    f(pen);
    shut();
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, q.soft);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, q.frame);
    gl.blitFramebuffer(0, 0, q.width, q.height, 0, 0, q.width, q.height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_STENCIL_ATTACHMENT]);
    return q;
  }
  /* One thing that cannot be painted may never darken the whole picture: it is left out, the brush goes back to how it was before, and the rest goes on.
     The error is thrown again outside the picture, once for each kind, so tests and the console see it */
  const told = new Set();
  function careful(name, f) {
    const t = targets.length,
      s = saved.length;
    try {
      f();
    } catch (e) {
      while (targets.length > t) shut();
      if (saved.length > s) {
        const q = saved[s];
        saved.length = s;
        pen.m = q[0];
        KEPT.forEach((k, i) => (pen[k] = q[i + 1]));
      }
      pen.tint = pen.wash = pen.veil = null;
      if (told.has(name + e.message)) return;
      told.add(name + e.message);
      setTimeout(() => {
        throw e;
      });
    }
  }
  const lostNow = () => lost || gl.isContextLost();
  function paint(w, h, f) {
    if (lostNow()) return;
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
    }
    open(w, h, null);
    f(pen);
    shut();
  }
  return {
    el,
    pen,
    layer,
    figure,
    paint,
    careful,
    lost: lostNow,
    /* from: the same picture, unpacked beforehand on another thread, so the game does not wait for it */
    load(im, from) {
      if (lost) return;
      if (im.width <= limit && im.height <= limit) return void textureOf(im, from);
      for (const [p] of inPieces(im, 0, 0, im.width, im.height, 0, 0, 1, 1)) textureOf(p);
    },
    /* after a loss every layer is empty */
    layers: () => layers,
    limit: () => limit,
    /* for tests: the dots of one piece of a picture, as this card paints it, from the top */
    proof(im, x, y, w, h) {
      paint(w, h, c => {
        c.fillStyle = '#fff';
        c.fillRect(0, 0, w, h);
        c.drawImage(im, x, y, w, h, 0, 0, w, h);
      });
      const up = new Uint8Array(w * h * 4),
        d = new Uint8Array(w * h * 4);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, up);
      for (let i = 0; i < h; i++) d.set(up.subarray(i * w * 4, (i + 1) * w * 4), (h - 1 - i) * w * 4);
      return d;
    },
  };
})();
/* for the speed test and the tests: what the card was asked for since somebody last set it back to nothing */
const GLASS_COUNT = { calls: 0, quads: 0, uploads: 0 };
