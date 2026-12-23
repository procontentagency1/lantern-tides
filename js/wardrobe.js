/* WARDROBE: what other people wear on the body of the hero. One skeleton, one way of drawing (js/hero.js), and every garment, haircut, hat, and thing
   in the hand is made once, here, on its joints. A person is one row (PEOPLE in art/kit/people.py) that names what he wears; anyone can wear anything.

   Two ideas do all the work. Round things are placed by angle: th 0 is the front of the body, PI the back, so they turn with it. And cloth is a
   panel(): a strip round the body from the waist down, that hangs, swings, and folds; a skirt, the tails of a coat, and an apron are the same strip.
   Lines and shades are the hero's: LINE around, a line half as thin inside, one flat shade from the left, because the light comes from the upper right. */
const WARDROBE = L => {
  const { LINE, LW, HAIR, HAIR2, HAIR3, SKIN2, cl, mix, sm, mixed, wear, tin } = L,
    { PI, sin, cos, abs, min, max, hypot, sqrt } = Math,
    hatKind = wear.hat ? wear.hat[0] : '',
    bare = hatKind !== 'straw' && hatKind !== 'cap',
    s = L.state;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  /* a line through points, soft at each of them */
  const soft = (c, V, go) => {
    if (go) c.lineTo(...V[0]);
    else c.moveTo(...V[0]);
    for (let i = 1; i < V.length - 1; i++)
      c.quadraticCurveTo(...V[i], ...(i < V.length - 2 ? mid(V[i], V[i + 1]) : V[i + 1]));
    if (V.length === 2) c.lineTo(...V[1]);
  };
  const outline = (c, path, fill, w = LW) => {
    path();
    c.strokeStyle = LINE;
    c.lineWidth = w;
    c.stroke();
    path();
    c.fillStyle = fill;
    c.fill();
  };
  const inside = (c, path, f) => {
    c.save();
    path();
    c.clip();
    f();
    c.restore();
  };
  const line = (c, w, col, f, a = 1) => {
    c.globalAlpha = a;
    c.lineWidth = w;
    c.strokeStyle = col;
    c.beginPath();
    f();
    c.stroke();
    c.globalAlpha = 1;
  };
  const dot = (c, x, y, r, col, w = 0.5) => {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fillStyle = col;
    c.fill();
    if (w) {
      c.strokeStyle = LINE;
      c.lineWidth = w;
      c.stroke();
    }
  };

  /* ---------- how someone stands ---------- */
  const rest = (o, i, f, l, u, d, g, w) => {
    o[`h${i}f`] = f;
    o[`h${i}l`] = l;
    o[`h${i}u`] = u;
    o['d' + i] = d;
    o['g' + i] = g;
    if (w != null) o['w' + i] = w;
  };
  /* the same, with a true elbow in the sleeve: x = out to the side, c = the hand is closed round something */
  const bent = (o, i, f, l, u, x, c, g = 0.9) => {
    rest(o, i, f, l, u, 0.7, g, 0);
    o['b' + i] = 1;
    o['e' + i] = x;
    o['c' + i] = c;
  };
  const STAND = {
    hips(o) {
      bent(o, 0, 1.5, -11 * wide, 47.5, 1, 0, 0.7);
      bent(o, 1, 1.5, 11 * wide, 47.5, 1, 0, 0.7);
      o.hl -= 0.5;
    },
    hip(o) {
      bent(o, 1, 1.5, 11 * wide, 48, 1, 0, 0.7);
      o.hl -= 0.9;
      o.roll -= 0.03;
    },
    behind(o) {
      rest(o, 0, -7, -3, 48, 0.4, 0.5);
      rest(o, 1, -7, 3, 47, 0.4, 0.5);
      o.lean -= 0.02;
      o.bend -= 0.03;
    },
    /* both hands on the handle, the weight hangs from them */
    basket(o, b) {
      bent(o, 1, 8.5, 2.6, 50 + b * 0.3, 0.35, 1);
      bent(o, 0, 9.5, -1.8, 50.4 + b * 0.3, 0.35, 1);
    },
    /* one hand closed round the stems, the other under it */
    flowers(o, b) {
      bent(o, 1, 9, 1.6, 48.4 + b * 0.35, 0.3, 1);
      bent(o, 0, 10, -1.6, 51.6 + b * 0.35, 0.3, 1);
    },
    /* a hand at each side */
    boat(o, b) {
      bent(o, 1, 11, 7.4, 53 + b * 0.35, 0.5, 1, 0.75);
      bent(o, 0, 11, -7.4, 53 + b * 0.35, 0.5, 1, 0.75);
    },
    /* held to the chest under the forearm */
    book(o, b) {
      bent(o, 0, 8, 3.2, 54.5 + b * 0.35, 0.25, 1, 0.75);
    },
    wrench(o, b, walks) {
      if (!walks) bent(o, 1, 1.5, 11 * wide, 47.5, 1, 0, 0.7);
      bent(o, 0, 8, -9.5, 51, 0.3, 1, 0.95);
      o.roll += 0.02;
    },
    hammer(o, b, walks) {
      STAND.wrench(o, b, walks);
    },
    /* a hand on the hip, the other holds it upright, like somebody who is about to say something */
    ladle(o, b, walks) {
      STAND.wrench(o, b, walks);
    },
    /* carried low in both hands, so that nothing spills */
    bowl(o, b) {
      bent(o, 1, 10, 3.4, 50 + b * 0.3, 0.5, 1);
      bent(o, 0, 10.6, -3.4, 50 + b * 0.3, 0.5, 1);
    },
    /* upright beside him, its bristles on the ground */
    broom(o) {
      bent(o, 0, 7, -11, 52, 0.4, 1, 0.95);
    },
    /* it hangs from one hand */
    can(o) {
      bent(o, 0, 3.5, -13.5, 42.5, 0.15, 1, 0.95);
      o.roll -= 0.025;
    },
    /* against the belly, a hand at each side, and he leans back a little against the weight */
    crate(o, b) {
      bent(o, 1, 11.5, 12.6, 47 + b * 0.3, 0.7, 1, 0.8);
      bent(o, 0, 11.5, -12.6, 47 + b * 0.3, 0.7, 1, 0.8);
      o.lean -= 0.07;
    },
    /* a warm mug in both hands */
    cup(o, b) {
      bent(o, 1, 9.5, 3.7, 56.4 + b * 0.4, 0.5, 1, 0.8);
      bent(o, 0, 9.5, -3.7, 56 + b * 0.4, 0.5, 1, 0.8);
    },
  };
  const wide = 0.5 + 0.5 * (wear.girth || 1);
  function stand(o, b) {
    const how = STAND[wear.hold || wear.stand]; // what is held decides how it is held
    if (how) how(o, b);
    if (wear.stoop) {
      o.lean += wear.stoop * 0.5;
      o.bend += wear.stoop * 0.8;
      o.neck -= wear.stoop * 0.5;
      o.hf -= wear.stoop * 14;
    }
  }

  /* who has something in both hands keeps it there while walking, and it rides a little on every step */
  function carry(o, bob) {
    if (wear.hold) STAND[wear.hold](o, bob, true);
  }

  /* ---------- on the chest: drawn in the numbers of the trunk, t from the belt (0) to the neck (1) ---------- */
  function cloth(c, T) {
    if (!wear.stripes) return;
    for (let i = 0; i < 7; i++) {
      const t = 0.07 + i * 0.125;
      line(c, 1.15, wear.stripes[0], () => {
        c.moveTo(-T.wL(t) + T.off(t), T.Y(t));
        c.quadraticCurveTo(T.off(t), T.Y(t) + 1.5, T.wR(t) + T.off(t), T.Y(t));
      });
    }
  }
  let waist = null; // where the belt is, left for the skirt
  function chest(c, T) {
    const at = (th, t) => {
      const a = cl(T.yaw + th, -PI / 2, PI / 2),
        m = (T.wR(t) - T.wL(t)) / 2,
        r = (T.wR(t) + T.wL(t)) / 2;
      return [T.off(t) + m + r * sin(a), T.Y(t)];
    };
    waist = [-T.wL(0), T.wR(0)];
    if (wear.apron && wear.apron[2] === 'bib' && T.C > 0) {
      const V = [
          [-0.74, 0],
          [-0.66, 0.3],
          [-0.6, 0.62],
          [-0.5, 0.675],
          [0, 0.655],
          [0.5, 0.675],
          [0.6, 0.62],
          [0.66, 0.3],
          [0.74, 0],
        ].map(q => at(...q)),
        path = () => {
          c.beginPath();
          soft(c, V);
          c.closePath();
        };
      for (const g of [-1, 1])
        for (const [w, col] of [
          [2.1, LINE],
          [1.3, wear.apron[0]],
        ])
          line(c, w, col, () => {
            c.moveTo(...at(g * 0.44, 0.63));
            c.quadraticCurveTo(...at(g * 0.46, 0.8), ...at(g * 0.4, 0.97));
          });
      outline(c, path, wear.apron[0], LW * 0.8);
      inside(c, path, () => {
        c.fillStyle = wear.apron[1];
        c.globalAlpha = 0.55;
        c.beginPath();
        soft(c, [at(-0.8, 0), at(-0.8, 0.7), at(-0.36, 0.7), at(-0.4, 0.3), at(-0.34, 0)]);
        c.fill();
        c.globalAlpha = 1;
      });
      line(c, 0.35, wear.apron[1], () => {
        c.moveTo(...at(-0.45, 0.59));
        c.quadraticCurveTo(...at(0, 0.57), ...at(0.45, 0.59));
      });
    }
  }

  /* ---------- cloth that hangs ---------- */
  /* a: { l, r } how far the cloth reaches left and right at a height v (0 the belt, 1 the hem), y at the belt and at the hem */
  function panel(c, S, from, to, y1, [lit, dark], o = {}) {
    const lo = -PI / 2 - S.yaw,
      hi = PI / 2 - S.yaw,
      grow = o.grow || 0,
      A = v => cl(mix(from[0], from[1], v), lo, hi),
      B = v => cl(mix(to[0], to[1], v), lo, hi);
    if (B(1) - A(1) < 0.12) return;
    const at = (th, v) => {
      const l = S.l(v) - grow,
        r = S.r(v) + grow;
      return [(l + r) / 2 + ((r - l) / 2) * sin(S.yaw + th), mix(S.y, y1, v) + v * v * 1.5 * cos(S.yaw + th)];
    };
    const n = Math.max(2, Math.round((B(1) - A(1)) / 0.5)),
      hem = [];
    for (let i = 0; i <= n; i++) hem.push(mix(A(1), B(1), i / n));
    const path = () => {
      c.beginPath();
      soft(
        c,
        [0, 0.2, 0.4, 0.6, 0.8, o.round ? 0.92 : 1].map(v => at(A(v), v)),
      );
      const Q = hem.map(th => at(th, 1));
      if (o.round) c.quadraticCurveTo(...at(A(1), 1), ...mid(Q[0], Q[1]));
      for (let i = o.round ? 1 : 0; i < n - (o.round ? 1 : 0); i++) {
        const m = mid(Q[i], Q[i + 1]);
        c.quadraticCurveTo(
          m[0],
          m[1] + (o.round ? 0.2 : 0.95),
          ...(o.round ? mid(Q[i + 1], Q[Math.min(n, i + 2)]) : Q[i + 1]),
        );
      }
      if (o.round) c.quadraticCurveTo(...at(B(1), 1), ...at(B(0.92), 0.92));
      soft(
        c,
        [o.round ? 0.92 : 1, 0.8, 0.6, 0.4, 0.2, 0].map(v => at(B(v), v)),
        true,
      );
      c.closePath();
    };
    outline(c, path, lit, o.round ? LW * 0.8 : LW);
    inside(c, path, () => {
      /* the side away from the light, wider toward the hem */
      c.fillStyle = dark;
      c.globalAlpha = 0.62;
      c.beginPath();
      const w = v => at(min(B(v), max(A(v), lo) + (o.round ? 0.2 : 0.62) + 0.12 * v), v);
      soft(c, [[S.l(0) - 9, S.y - 2], ...[0, 0.25, 0.5, 0.75, 1, 1.1].map(w), [S.l(1) - 9, y1 + 4]]);
      c.fill();
      c.globalAlpha = 1;
      /* folds stand in the hem and run out on the way up */
      const F = o.folds || 7;
      for (let i = 0; i < F; i++) {
        const th = ((i + 0.5) / F) * 2 * PI - PI,
          k = cos(S.yaw + th);
        if (k < 0.12 || th < A(1) + 0.15 || th > B(1) - 0.15) continue;
        const top = 0.28 + 0.24 * ((i * 5) % 3) * 0.5,
          p = at(th, 1),
          a = at(th - 0.13, 1),
          b = at(th + 0.12, 1),
          q = at(th * 0.94, top),
          m = at(th * 0.98, (1 + top) / 2);
        c.fillStyle = dark;
        c.globalAlpha = 0.6 * sm(k * 2);
        c.beginPath();
        c.moveTo(a[0], a[1] + 1.5);
        c.quadraticCurveTo(m[0] - 0.5, m[1], ...q);
        c.quadraticCurveTo(m[0] + 0.7, m[1], b[0], b[1] + 1.5);
        c.fill();
        line(
          c,
          0.42,
          LINE,
          () => {
            c.moveTo(p[0] + 0.5, p[1] + 0.8);
            c.quadraticCurveTo(m[0] + 0.45, m[1], mix(q[0], m[0], 0.4), mix(q[1], m[1], 0.4));
          },
          0.85 * sm(k * 2),
        );
      }
      if (o.trim)
        line(
          c,
          0.5,
          dark,
          () => {
            const V = hem.map(th => at(th, 0.94));
            soft(c, V);
          },
          0.9,
        );
    });
    return at;
  }
  function below(c, B) {
    const w = waist || [-9, 9],
      { pel, G, C, S, yaw } = B,
      len = wear.skirt ? wear.skirt[2] : wear.coat ? wear.coat[2] : 24,
      y = pel[1] - 2,
      y1 = pel[1] + len;
    const wind = s().calm ? 0 : s().wind * 3 + sin(s().t * 1.3) * 0.25;
    if (wear.skirt || wear.coat || wear.apron) {
      /* the hem goes where the legs go, but no narrower than cloth falls by itself */
      const X = G.map(q => {
          const t = cl((y1 - q.k[1]) / (q.F[1] - q.k[1] || 1), -0.6, 1);
          return t > 0 ? mix(q.k[0], q.F[0], t) : mix(q.k[0], q.a[0], -t);
        }),
        full = wear.skirt ? 12.4 : 9.6,
        hl = min(min(...X) - 5.6, pel[0] - full * (wear.girth || 1)) - wind,
        hr = max(max(...X) + 5.6, pel[0] + full * (wear.girth || 1)) - wind,
        hip = v => 1.5 * sin(PI * min(1, v * 1.25)) * (wear.skirt ? 1 : 0.6),
        fall = v => v ** 0.92,
        T = {
          yaw,
          y,
          l: v => mix(pel[0] + w[0] + 0.3, hl, fall(v)) - hip(v),
          r: v => mix(pel[0] + w[1] - 0.3, hr, fall(v)) + hip(v),
        };
      if (wear.skirt) panel(c, T, [-9, -9], [9, 9], y1, wear.skirt, { trim: 1 });
      if (wear.coat) {
        // open in front: two tails, and the trousers show between them
        const side = [-1, 1].sort((a, b) => cos(yaw + a) - cos(yaw + b)),
          turn = yaw < 0 ? 0 : -2 * PI;
        if (C < 0)
          panel(c, T, [0.18 + turn, 0.42 + turn], [2 * PI - 0.2 + turn, 2 * PI - 0.46 + turn], y1, wear.coat, {
            folds: 5,
          });
        else
          for (const g of side)
            g < 0
              ? panel(c, T, [-PI, -PI], [-0.2, -0.46], y1, wear.coat, { folds: 5 })
              : panel(c, T, [0.18, 0.42], [PI, PI], y1, wear.coat, { folds: 5 });
      }
      if (wear.apron && C > -0.2) {
        const at = panel(c, { ...T }, [-0.95, -0.86], [0.95, 0.86], pel[1] + len * 0.74, wear.apron, {
          round: 1,
          grow: 0.25,
          folds: 9,
        });
        if (at) {
          const V = [-0.42, -0.4, 0, 0.4, 0.42].map((th, i) => at(th, [0.32, 0.6, 0.68, 0.6, 0.32][i]));
          line(c, 0.42, LINE, () => (soft(c, V), c.moveTo(...V[4]), c.lineTo(...V[0])), 0.8);
        }
      }
      /* the band round the waist, with a bow behind */
      const band = wear.sash || (wear.apron ? wear.apron : wear.skirt ? wear.skirt : null);
      if (band) {
        const h = wear.sash ? 3.4 : 2.2,
          l = pel[0] + w[0] - 0.1,
          r = pel[0] + w[1] + 0.1,
          path = () => {
            c.beginPath();
            c.moveTo(l, y - h + 1);
            c.quadraticCurveTo(pel[0], y - h + 2.2, r, y - h + 1);
            c.quadraticCurveTo(r + 0.5, y - h / 2 + 1, r + 0.1, y + 1);
            c.quadraticCurveTo(pel[0], y + 2.2, l - 0.1, y + 1);
            c.quadraticCurveTo(l - 0.5, y - h / 2 + 1, l, y - h + 1);
          };
        outline(c, path, band[0], LW * 0.7);
        inside(c, path, () => {
          c.fillStyle = band[1];
          c.globalAlpha = 0.6;
          c.fillRect(l - 1, y - 5, 4.6, 9);
          c.globalAlpha = 1;
        });
        if (C < -0.3)
          for (const g of [-1, 1]) {
            const x = pel[0],
              loop = () => {
                c.beginPath();
                c.moveTo(x, y);
                c.bezierCurveTo(x + g * 3, y - 5, x + g * 7.5, y - 3.4, x + g * 6.6, y + 0.4);
                c.bezierCurveTo(x + g * 5.6, y + 3, x + g * 2, y + 2, x, y);
              };
            line(c, 2.6, LINE, () => (c.moveTo(x, y), c.quadraticCurveTo(x + g * 2, y + 6, x + g * 3.4, y + 11)));
            line(c, 1.7, band[0], () => (c.moveTo(x, y), c.quadraticCurveTo(x + g * 2, y + 6, x + g * 3.4, y + 11)));
            outline(c, loop, band[0], LW * 0.7);
          }
      }
    }
    if (wear.hold && C > -0.2) HOLD[wear.hold](c, B);
  }

  /* ---------- round neck and shoulders ---------- */
  function around(c, B) {
    const { nk, A, S, C } = B;
    if (wear.shawl) {
      const [lit, dark] = wear.shawl,
        [a, b] = [...A].sort((p, q) => p.a[0] - q.a[0]).map(q => q.a),
        x = nk[0] + S * 5,
        tip = [x, nk[1] + 14.5],
        path = () => {
          c.beginPath();
          c.moveTo(nk[0] - 4.6, nk[1] - 0.6);
          c.bezierCurveTo(a[0] + 1, a[1] - 3.6, a[0] - 3.6, a[1] - 2.6, a[0] - 4.7, a[1] + 3);
          c.quadraticCurveTo(a[0] - 5.4, a[1] + 7, a[0] - 5.2, a[1] + 11.4);
          c.quadraticCurveTo(a[0] + 1, a[1] + 15.4, tip[0] - 1.2, tip[1] - 1);
          c.lineTo(tip[0] + 1.2, tip[1] - 1);
          c.quadraticCurveTo(b[0] - 1, b[1] + 15.4, b[0] + 5.2, b[1] + 11.4);
          c.quadraticCurveTo(b[0] + 5.4, b[1] + 7, b[0] + 4.7, b[1] + 3);
          c.bezierCurveTo(b[0] + 3.6, b[1] - 2.6, b[0] - 1, b[1] - 3.6, nk[0] + 4.6, nk[1] - 0.6);
          c.quadraticCurveTo(x, nk[1] + 5.5, nk[0] - 4.6, nk[1] - 0.6);
          c.closePath();
        };
      /* the fringe hangs from the edge */
      const edge = (p, q, m, t) => {
        const u = 1 - t;
        return [u * u * p[0] + 2 * u * t * m[0] + t * t * q[0], u * u * p[1] + 2 * u * t * m[1] + t * t * q[1]];
      };
      for (const [p, m] of [
        [
          [a[0] - 5.2, a[1] + 11.4],
          [a[0] + 1, a[1] + 15.4],
        ],
        [
          [b[0] + 5.2, b[1] + 11.4],
          [b[0] - 1, b[1] + 15.4],
        ],
      ])
        for (const [w, col] of [
          [1.05, LINE],
          [0.5, lit],
        ])
          for (let i = 0; i <= 8; i++) {
            const q = edge(p, tip, m, i / 8.6);
            line(c, w, col, () => (c.moveTo(q[0], q[1] - 0.6), c.lineTo(q[0] + 0.2, q[1] + 1.9)));
          }
      outline(c, path, lit);
      inside(c, path, () => {
        c.fillStyle = dark;
        c.globalAlpha = 0.6;
        c.beginPath();
        c.moveTo(a[0] - 8, a[1] - 5);
        c.quadraticCurveTo(a[0] - 0.4, a[1] + 2, a[0] - 0.8, a[1] + 16);
        c.lineTo(a[0] - 8, a[1] + 16);
        c.fill();
        c.beginPath();
        c.moveTo(x - 5, nk[1] + 1);
        c.quadraticCurveTo(x - 2.4, nk[1] + 8, tip[0], tip[1]);
        c.quadraticCurveTo(x - 5, nk[1] + 9, x - 8, nk[1] + 1);
        c.fill();
        c.globalAlpha = 1;
      });
      /* folds fall from the shoulders to the brooch */
      for (const [p, k] of [
        [a, 1],
        [b, -1],
      ])
        for (const [dx, dy, e] of [
          [-1, -1.6, 0],
          [-3, 3.4, 1.4],
        ])
          line(
            c,
            0.42,
            LINE,
            () => {
              c.moveTo(p[0] + dx * k, p[1] + dy);
              c.quadraticCurveTo(mix(p[0], x, 0.4), p[1] + dy + 4.6 + e, x - k * 2.2, nk[1] + 7.4 + e);
            },
            0.7,
          );
      if (C > 0) {
        dot(c, x, nk[1] + 8.4, 1.7, '#e9c678');
        dot(c, x + 0.3, nk[1] + 8.1, 0.6, '#fff3cf', 0);
      }
    }
    if (wear.scarf && C > -0.3) {
      const [lit, dark] = wear.scarf,
        x = nk[0] + S * 1.6,
        y = nk[1] - 1,
        k = [x + 1.4 + S * 2.6, y + 4],
        tail = (dx, dy, w) => () => {
          c.beginPath();
          c.moveTo(k[0] - 0.8, k[1]);
          c.quadraticCurveTo(k[0] + dx * 0.3 - w, k[1] + dy * 0.6, k[0] + dx - w * 0.9, k[1] + dy - 0.6);
          c.lineTo(k[0] + dx + w, k[1] + dy + 0.4);
          c.quadraticCurveTo(k[0] + dx * 0.6 + w, k[1] + dy * 0.4, k[0] + 1, k[1]);
          c.closePath();
        },
        ring = () => {
          c.beginPath();
          c.moveTo(x - 6.4, y - 1.4);
          c.bezierCurveTo(x - 7.4, y + 1.6, x - 4, y + 5.4, x, y + 5.6);
          c.bezierCurveTo(x + 4, y + 5.4, x + 7.4, y + 1.6, x + 6.4, y - 1.4);
          c.quadraticCurveTo(x, y + 3.4, x - 6.4, y - 1.4);
          c.closePath();
        };
      outline(c, tail(-2, 8, 1.5), mixed(lit, dark, 0.45), LW * 0.8);
      outline(c, tail(2.6, 7, 1.5), lit, LW * 0.8);
      outline(c, ring, lit, LW * 0.8);
      inside(c, ring, () => {
        c.fillStyle = dark;
        c.globalAlpha = 0.6;
        c.beginPath();
        c.moveTo(x - 8, y - 2);
        c.quadraticCurveTo(x - 3, y + 3.4, x + 2, y + 6.6);
        c.lineTo(x - 8, y + 7);
        c.fill();
        c.globalAlpha = 1;
      });
      line(c, 0.36, LINE, () => (c.moveTo(x - 4.4, y + 1.6), c.quadraticCurveTo(x - 1, y + 4, k[0], k[1] - 0.8)), 0.7);
      dot(c, k[0], k[1], 1.55, lit, 0.55);
    }
    if (wear.bow && C > 0) {
      const [lit, dark] = wear.bow,
        x = nk[0] + S * 3.4,
        y = nk[1] + 4.2;
      for (const g of [-1, 1]) {
        const wing = () => {
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(x + g * 2, y - 2.2, x + g * 3.7, y - 1.9);
          c.quadraticCurveTo(x + g * 4.2, y, x + g * 3.7, y + 1.9);
          c.quadraticCurveTo(x + g * 2, y + 2, x, y);
        };
        outline(c, wing, g < 0 ? mixed(lit, dark, 0.5) : lit, LW * 0.75);
      }
      dot(c, x, y, 1, lit, 0.45);
    }
  }
  /* a sleeve down to the wrist, laid over the painted forearm: from the elbow e along f */
  function sleeve(c, a, e, f, far, thick) {
    const lit = far ? L.dim(L.SLEEVE) : L.SLEEVE,
      dark = far ? L.dim(L.SLEEVE2) : L.SLEEVE2,
      path = () => {
        c.beginPath();
        c.moveTo(-1.6, -3.5);
        c.quadraticCurveTo(3, -3.4, 6.1, -2.7);
        c.quadraticCurveTo(6.7, 0, 6.1, 2.7);
        c.quadraticCurveTo(3, 3.5, -1.6, 3.5);
        c.arc(-0.4, 0, 3.6, PI * 0.6, PI * 1.4);
        c.closePath();
      };
    c.save();
    c.translate(e[0], e[1]);
    /* the elbow is round on its outer side */
    const u = Math.atan2(e[1] - a[1], e[0] - a[0]),
      bend = sin(f - u) > 0 ? -PI / 2 : PI / 2;
    c.beginPath();
    c.arc(0, 0, 3.5 * thick, u + bend, f + bend, bend > 0);
    c.strokeStyle = LINE;
    c.lineWidth = LW;
    c.stroke();
    c.rotate(f);
    c.scale(1, thick);
    c.beginPath();
    c.moveTo(0, -3.4);
    c.quadraticCurveTo(3, -3.4, 6.1, -2.7);
    c.quadraticCurveTo(6.7, 0, 6.1, 2.7);
    c.quadraticCurveTo(3, 3.5, 0, 3.4);
    c.strokeStyle = LINE;
    c.lineWidth = LW;
    c.stroke();
    path();
    c.fillStyle = lit;
    c.fill();
    inside(c, path, () => {
      c.fillStyle = dark;
      c.globalAlpha = 0.55;
      c.fillRect(-5, cos(f) > 0.3 ? 1 : -4, 12, 3); // the underside; hanging, the side away from the light
      c.globalAlpha = 1;
    });
    line(c, 0.4, LINE, () => (c.moveTo(4.5, -2.9), c.quadraticCurveTo(5, 0, 4.5, 2.9)), 0.8);
    line(c, 0.36, LINE, () => (c.moveTo(-0.6, 2.2), c.quadraticCurveTo(0.6, 0.6, 0.2, -1)), 0.7);
    c.restore();
  }

  /* ---------- the head ---------- */
  /* cut: how a head of hair is cut. R: how far it stands out, top: how high, nape: how far down behind, brow: the hairline, [angle round the head, height],
     from his left to his right; sharp: it falls in points. low(er) numbers are higher up: 0 is the height of the eyes */
  const CUTS = {
    crop: { R: 9.9, top: -14.6, nape: 0.5, brow: [[-1.5, 1.6], [-1.22, -2.6], [-0.95, -5.6], [-0.4, -7], [0.2, -6.5], [0.7, -6.9], [1.1, -4.6], [1.28, -1.8], [1.5, 1.6]] }, // prettier-ignore
    side: { R: 10.6, top: -16, nape: 2.6, part: 0.62, brow: [[-1.5, 2.2], [-1.24, -1.2], [-1.02, -3.4], [-0.6, -4], [-0.1, -5.6], [0.35, -7.6], [0.62, -9.4], [0.8, -7], [1.1, -4], [1.3, -0.6], [1.5, 2.2]] }, // prettier-ignore
    bun: { R: 10.2, top: -15, nape: 1.4, bun: 1, brow: [[-1.5, 2.4], [-1.26, -1.6], [-0.98, -4.6], [-0.5, -6.8], [0, -8.2], [0.5, -6.8], [0.98, -4.6], [1.26, -1.6], [1.5, 2.4]] }, // prettier-ignore
    braid: { R: 10.6, top: -15.4, nape: 3, part: 0.1, braid: 1, brow: [[-1.5, 5], [-1.3, 1.4], [-1.05, -1.6], [-0.62, -5], [-0.2, -7.4], [0.1, -9.4], [0.36, -7.4], [0.72, -4.8], [1.08, -1.6], [1.3, 1.4], [1.5, 5]] }, // prettier-ignore
    bob: { R: 11.4, top: -15.6, nape: 5.6, full: 1, brow: [[-1.5, 9.4], [-1.18, 8.8], [-1.06, 3], [-1, -2.6], [-0.6, -3.4], [-0.2, -3.9], [0.2, -3.7], [0.6, -3.5], [1, -2.6], [1.06, 3], [1.18, 8.8], [1.5, 9.4]] }, // prettier-ignore
    mop: { R: 11, top: -16.6, nape: 3.4, sharp: 1, wild: 1, brow: [[-1.5, 3.4], [-1.25, -2], [-1.05, 0.2], [-0.8, -4.6], [-0.56, -1.8], [-0.3, -5.6], [0, -2.4], [0.24, -5.8], [0.52, -2.2], [0.74, -5], [1, -0.4], [1.22, -2.4], [1.5, 3]] }, // prettier-ignore
  };
  const cut = CUTS[wear.cut] || CUTS.crop,
    covers = !!cut.full;
  /* the outline of the whole head of hair */
  /* tufts, each its own size: from, to the tip */
  const TUFTS = [
    [-10.4, -8.6, -13.4, -8.2],
    [-8.6, -12.4, -11.6, -13.6],
    [-4.6, -15, -6.4, -18.2],
    [0.4, -15.8, -0.4, -19.8],
    [4.8, -14.6, 6.2, -18.4],
    [8.2, -11.4, 11, -14.2],
    [10.2, -7, 13, -9],
  ];
  const crown = (c, yaw, flow, up) => {
    const S = sin(yaw),
      R = cut.R,
      x = -S * 1.5,
      ny = 3.2 + cut.nape,
      w = cut.full ? 0.98 : 0.8,
      t = cut.top,
      drop = -up * 1.6;
    c.moveTo(x - R * w, ny);
    c.bezierCurveTo(x - R * (cut.full ? 1.14 : 1.02), ny - 3, x - R - 0.5, -1.5, x - R - 0.1, -5);
    if (cut.wild) {
      c.quadraticCurveTo(x - R - 0.4, -6, x - 13.4, -7.6);
      for (const [a, b, p, q] of TUFTS) {
        c.lineTo(x + p, q);
        c.quadraticCurveTo(x + mix(a, p, 0.45) + 0.8, mix(b, q, 0.35), x + a, b);
      }
      c.lineTo(x + R, -4.4);
    } else {
      c.bezierCurveTo(x - R + 0.3, t * 0.78, x - R * 0.6, t, x + 0.4, t);
      c.bezierCurveTo(x + R * 0.66, t, x + R - 0.2, t * 0.78, x + R + 0.1, -5);
    }
    c.bezierCurveTo(x + R + 0.5, -1.5, x + R * (cut.full ? 1.14 : 1.02), ny - 3, x + R * w, ny);
    /* the lower edge, behind the neck: locks */
    const n = cut.full ? 3 : 5;
    for (let i = 0; i < n; i++) {
      const a = x + R * w * (1 - (2 * (i + 0.55)) / n),
        b = x + R * w * (1 - (2 * (i + 1)) / n),
        d = cut.full ? 0.7 : 1.5 + ((i * 7) % 3) * 0.3;
      c.quadraticCurveTo(a + 1.2, ny + d * 0.5, a + flow * 0.3, ny + d + drop);
      c.quadraticCurveTo(mix(a, b, 0.6), ny + d * 0.5, b, ny + (i === n - 1 ? 0 : 0.4));
    }
    c.closePath();
  };
  /* the same tufts from the side and from behind, standing out of the shell that js/hero.js draws there */
  function tufts(c, yaw) {
    const x = sin(yaw) * 0.6;
    c.beginPath();
    c.moveTo(x - 9.4, -4.4);
    for (const [a, b, p, q] of TUFTS) {
      c.lineTo(x + p * 0.94, q + 0.4);
      c.quadraticCurveTo(x + mix(a, p, 0.45) * 0.94 + 0.8, mix(b, q, 0.35), x + a * 0.92, b + 0.6);
    }
    c.lineTo(x + 9.4, -4.4);
    c.closePath();
  }
  function hairBack(c, yaw, flow, up) {
    if (cut.bun) bun(c, -sin(yaw) * 7.4, cut.top - 1.6 + (hatKind === 'kerchief' ? 0 : 0.6));
    outline(c, () => (c.beginPath(), crown(c, yaw, flow, up)), HAIR);
    inside(
      c,
      () => (c.beginPath(), crown(c, yaw, flow, up)),
      () => {
        c.fillStyle = HAIR2; // what lies behind the neck is in the shade
        c.fillRect(-20, 0, 40, 30);
      },
    );
  }
  function bun(c, x, y) {
    const path = () => {
      c.beginPath();
      c.moveTo(x - 5.6, y + 1.4);
      c.bezierCurveTo(x - 6.6, y - 4, x - 2.8, y - 6.4, x + 0.4, y - 6.2);
      c.bezierCurveTo(x + 4.4, y - 6, x + 6.6, y - 2.6, x + 5.4, y + 1.6);
      c.quadraticCurveTo(x, y + 6, x - 5.6, y + 1.4);
    };
    outline(c, path, HAIR);
    inside(c, path, () => {
      c.fillStyle = HAIR2;
      c.beginPath();
      c.moveTo(x - 8, y - 6);
      c.quadraticCurveTo(x - 3.4, y - 2, x - 1.6, y + 5);
      c.lineTo(x - 8, y + 5);
      c.fill();
    });
    line(
      c,
      0.42,
      LINE,
      () => (c.moveTo(x - 3.4, y + 1.8), c.bezierCurveTo(x - 4, y - 3, x + 1.4, y - 5.4, x + 3.2, y - 1.8)),
      0.7,
    );
    line(
      c,
      0.42,
      LINE,
      () => (c.moveTo(x + 2.8, y + 1.6), c.bezierCurveTo(x + 2.6, y - 1.6, x - 0.6, y - 2.4, x - 1.2, y + 0.4)),
      0.7,
    );
    line(c, 0.6, HAIR3, () => (c.moveTo(x + 1.4, y - 5), c.quadraticCurveTo(x + 4.6, y - 4, x + 4.8, y - 0.8)), 0.9);
  }
  /* over the forehead: from the top of the head down to the hairline, every lock at its own angle */
  function fringe(c, yaw, flow) {
    const S = sin(yaw),
      turn = yaw * 0.9,
      at = (th, y, r = cut.R - 0.4) => [
        r * sin(cl(turn + th, -PI / 2, PI / 2)) - S * 0.6 + (cut.sharp ? flow * 0.12 * (1 + y / 8) : 0),
        y,
      ],
      V = cut.brow.map(q => at(...q)),
      brow = () => {
        if (!cut.sharp) return soft(c, V, true);
        c.lineTo(...V[0]);
        for (let i = 1; i < V.length; i++) {
          const down = V[i][1] > V[i - 1][1],
            a = V[i - 1],
            b = V[i];
          c.quadraticCurveTo(mix(a[0], b[0], down ? 0.35 : 0.62), mix(a[1], b[1], down ? 0.72 : 0.32), ...b);
        }
      },
      path = () => {
        c.beginPath();
        c.moveTo(-24, -26);
        c.lineTo(-24, V[0][1]);
        brow();
        c.lineTo(24, V[V.length - 1][1]);
        c.lineTo(24, -26);
        c.closePath();
      };
    /* its shadow on the forehead */
    c.save();
    c.beginPath();
    crown(c, yaw, flow, 0);
    c.clip();
    c.save();
    c.translate(-0.5, 1.1);
    path();
    c.fillStyle = SKIN2;
    c.globalAlpha = 0.75;
    c.save();
    c.beginPath();
    c.rect(-8.3 + S, -12, 16.6, 13);
    c.clip();
    path();
    c.fill();
    c.restore();
    c.restore();
    path();
    c.fillStyle = HAIR;
    c.globalAlpha = 1;
    c.fill();
    path();
    c.clip();
    /* away from the light */
    c.fillStyle = HAIR2;
    c.beginPath();
    c.moveTo(-20, -26);
    c.lineTo(-5.4, -24);
    c.bezierCurveTo(-9, -13, -9.4, -6, -7.6, 12);
    c.lineTo(-20, 12);
    c.fill();
    if (!bare) {
      // the brim throws its shade
      c.beginPath();
      c.moveTo(-20, -26);
      c.lineTo(20, -26);
      c.lineTo(20, -7);
      c.quadraticCurveTo(0, -9.6, -20, -7);
      c.fill();
    }
    /* strands run from the crown, or from the parting, to the hairline */
    const root = cut.part != null ? at(cut.part, cut.top + 2.4, 9) : [-S * 1.2 + 0.6, cut.top + 1.4];
    for (let i = 1; i < V.length - 1; i++) {
      const [th, y] = cut.brow[i];
      if (cos(turn + th) < 0.1) continue;
      const e = at(th * 0.97, y - 0.5),
        b = [mix(root[0], e[0], 0.72) + (e[0] - root[0]) * 0.22, mix(root[1], e[1], 0.3)],
        t = [mix(root[0], b[0], 0.7), mix(root[1], b[1], 0.7)];
      line(c, 0.42, mixed(HAIR2, LINE, 0.45), () => (c.moveTo(...t), c.quadraticCurveTo(...b, ...e)), 0.6);
      if (e[0] > -2 && i % 2)
        line(c, 0.7, HAIR3, () => (c.moveTo(mix(t[0], b[0], 0.7) + 0.9, mix(t[1], b[1], 0.7)), c.quadraticCurveTo(b[0] + 0.9, b[1] + 1, mix(b[0], e[0], 0.7) + 0.8, mix(b[1], e[1], 0.6))), 0.9); // prettier-ignore
    }
    if (bare && !cut.wild)
      // the light on top of the head
      line(c, 1.5, HAIR3, () => (c.moveTo(0.6 - S * 2, cut.top + 3.4), c.quadraticCurveTo(5.6 - S * 2, cut.top + 3.6, 7.4 - S * 1.6, cut.top + 7.6)), 0.55); // prettier-ignore
    c.restore();
    /* the hairline itself */
    c.save();
    c.beginPath();
    crown(c, yaw, flow, 0);
    c.clip();
    line(c, 0.5, LINE, () => {
      c.moveTo(...V[0]);
      brow();
    });
    c.restore();
    if (cut.braid) braid(c, at(-1.3, 5), -1, flow);
  }
  function braid(c, p, g, flow) {
    const n = 7,
      B = [];
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      B.push([
        p[0] + g * (2.6 * sin(t * 2.6) - 0.6 - 1.4 * t) + flow * t * 1.2,
        p[1] + 1.4 + i * 2.75,
        2.05 - 0.6 * t * t,
      ]);
    }
    const e = B[n - 1];
    const tuft = () => {
      c.beginPath();
      c.moveTo(e[0] - 1.2, e[1] + 1.6);
      c.quadraticCurveTo(e[0] - 2.4, e[1] + 4.6, e[0] - 0.4, e[1] + 7.4);
      c.quadraticCurveTo(e[0] + 2.6, e[1] + 4.8, e[0] + 1.2, e[1] + 1.6);
      c.closePath();
    };
    outline(c, tuft, HAIR, LW * 0.9);
    for (let i = n - 1; i >= 0; i--) {
      const [x, y, r] = B[i];
      const lobe = () => {
        c.beginPath();
        c.moveTo(x - r, y - 1.2);
        c.quadraticCurveTo(x - r * 1.15, y + 1.2, x, y + 2.1);
        c.quadraticCurveTo(x + r * 1.15, y + 1.2, x + r, y - 1.2);
        c.quadraticCurveTo(x, y - 3.2, x - r, y - 1.2);
      };
      outline(c, lobe, HAIR, LW * 0.7);
      line(
        c,
        0.7,
        HAIR2,
        () => (c.moveTo(x - r * 0.7, y - 0.8), c.quadraticCurveTo(x - r * 0.7, y + 1, x - 0.1, y + 1.9)),
        0.8,
      );
      line(
        c,
        0.5,
        HAIR3,
        () => (c.moveTo(x + r * 0.3, y - 1.2), c.quadraticCurveTo(x + r * 0.75, y + 0.2, x + r * 0.3, y + 1.4)),
        0.9,
      );
    }
    line(c, 2.4, LINE, () => (c.moveTo(e[0] - 1.2, e[1] + 2.5), c.lineTo(e[0] + 1.2, e[1] + 2.5)));
    line(
      c,
      1.5,
      wear.hat ? L.BANDC || '#3d7f80' : '#c4513f',
      () => (c.moveTo(e[0] - 1.2, e[1] + 2.5), c.lineTo(e[0] + 1.2, e[1] + 2.5)),
    );
  }
  function hairBehind(c, yaw, flow) {
    if (cut.bun) bun(c, -sin(yaw) * 7.4, -9);
    if (cut.braid) braid(c, [-sin(yaw) * 9, 5], 0, flow);
  }

  /* what grows on the face, and what sits on the nose. X(angle, height) is the place on the turned face */
  function beard(c, X, k) {
    if (wear.beard) {
      const P = [];
      for (const [t, y] of [[-1.5, -1], [-1.3, 2.6], [-1.06, 5], [-0.7, 5.4], [-0.36, 4.5], [0.05, 4.3], [0.46, 4.5], [0.8, 5.4], [1.12, 5], [1.34, 2.6], [1.5, -1]]) P.push([X(t, y), y]); // prettier-ignore
      c.beginPath();
      c.moveTo(-14, -1);
      soft(c, P, true);
      c.lineTo(14, -1);
      c.lineTo(14, 12);
      c.lineTo(-14, 12);
      c.closePath();
      c.fillStyle = HAIR;
      c.fill();
      c.beginPath();
      c.moveTo(-14, 0);
      c.quadraticCurveTo(X(-0.9, 5), 7, X(-0.1, 9), 12);
      c.lineTo(-14, 12);
      c.fillStyle = HAIR2;
      c.fill();
      /* bare skin round the mouth */
      c.beginPath();
      c.ellipse(X(0.03, 6.4), 6.5, 2.9 * k, 1.5, 0, 0, 7);
      c.fillStyle = L.SKIN;
      c.fill();
    }
  }
  const eyesAt = (X, yaw, Q) =>
    ['eyeL', 'eyeR'].map(n => {
      const [px, py] = Q[n],
        t = Math.asin(cl(px / 8.5, -1, 1));
      return { x: X(t, py), y: py, v: cos(yaw + t) / cos(t) };
    });
  function lashes(X, yaw, Q, c, eyes = eyesAt(X, yaw, Q)) {
    if (wear.lashes)
      eyes.forEach((e, i) => {
        const g = i ? 1 : -1,
          k = cl(e.v, 0.5, 1.1);
        if (e.v < 0.3) return;
        line(c, 0.62, LINE, () => {
          c.moveTo(e.x - g * 1.5 * k, e.y - 2);
          c.bezierCurveTo(e.x - g * 0.3 * k, e.y - 3.1, e.x + g * 1.5 * k, e.y - 2.6, e.x + g * 2.5 * k, e.y - 1.2);
        });
      });
  }
  function features(c, X, yaw, Q, lift = 0) {
    const C = cos(yaw);
    if (wear.freckles) {
      c.fillStyle = SKIN2;
      for (const [t, y] of [
        [-0.62, 2.6],
        [-0.44, 3.3],
        [-0.76, 3.5],
        [0.6, 2.6],
        [0.78, 3.3],
        [0.92, 2.5],
      ]) {
        // prettier-ignore
        if (cos(yaw + t) < 0.3) continue;
        c.beginPath();
        c.arc(X(t, y), y, 0.27, 0, 7);
        c.fill();
      }
    }
    const eyes = eyesAt(X, yaw, Q);
    lashes(X, yaw, Q, c, eyes);
    /* brows and mouth say who someone is: mood 0 calm, 1 cheerful, -1 careful; bushy brows for the old */
    const mood = wear.mood ?? 0.6,
      ink = mixed(HAIR2, LINE, wear.hair === 'grey' ? 0.1 : 0.5);
    eyes.forEach((e, i) => {
      const g = i ? 1 : -1,
        k = cl(e.v, 0.5, 1.1),
        y = e.y - 4.5 - mood * 0.4 + lift;
      if (e.v < 0.3) return;
      line(c, wear.brow || 0.62, ink, () => {
        c.moveTo(e.x - g * 1.4 * k, y + (mood < 0 ? -0.5 : 0.1));
        c.quadraticCurveTo(e.x + g * 0.2 * k, y - 0.7, e.x + g * 1.9 * k, y + 0.5);
      });
    });
    if (C > 0.1) {
      const y = 6 + (wear.beard ? 0.3 : 0),
        x = X(0.03, y),
        k = cl(C * 1.2, 0.5, 1);
      if (mood > 0.8) {
        // an open smile
        c.beginPath();
        c.moveTo(x - 1.9 * k, y - 0.6);
        c.quadraticCurveTo(x, y - 0.1, x + 1.9 * k, y - 0.6);
        c.quadraticCurveTo(x + 1.2 * k, y + 1.5, x, y + 1.5);
        c.quadraticCurveTo(x - 1.2 * k, y + 1.5, x - 1.9 * k, y - 0.6);
        c.fillStyle = '#8c3b38';
        c.fill();
        c.strokeStyle = LINE;
        c.lineWidth = 0.4;
        c.stroke();
      } else if (!wear.moustache)
        line(c, 0.5, LINE, () => {
          c.moveTo(x - 1.7 * k, y - 0.4 * mood);
          c.quadraticCurveTo(x, y + 1.1 * mood, x + 1.7 * k, y - 0.4 * mood);
        });
    }
    if (wear.moustache && C > 0.1) {
      const x = X(0.06, 4.8),
        k = cl(C * 1.2, 0.5, 1),
        path = () => {
          c.beginPath();
          c.moveTo(x, 3.6);
          c.bezierCurveTo(x + 2.4 * k, 3, x + 5.4 * k, 4.2, x + 6 * k, 6.8);
          c.bezierCurveTo(x + 4 * k, 7.2, x + 1.6 * k, 6.8, x, 5.8);
          c.bezierCurveTo(x - 1.6 * k, 6.8, x - 4 * k, 7.2, x - 6 * k, 6.8);
          c.bezierCurveTo(x - 5.4 * k, 4.2, x - 2.4 * k, 3, x, 3.6);
        };
      outline(c, path, HAIR, 0.8);
      inside(c, path, () => {
        c.fillStyle = HAIR2;
        c.globalAlpha = 0.7;
        c.beginPath();
        c.moveTo(x - 7, 7.6);
        c.quadraticCurveTo(x - 3.4 * k, 5, x, 5.4);
        c.lineTo(x, 8);
        c.fill();
        c.globalAlpha = 1;
      });
      line(c, 0.36, LINE, () => (c.moveTo(x, 3.9), c.lineTo(x, 5.5)), 0.6);
    }
    if (wear.glasses) {
      const G = eyes.map(e => ({ ...e, r: 3.1 * cl(e.v, 0.45, 1) }));
      for (const g of G) {
        c.beginPath();
        c.ellipse(g.x, g.y + 0.3, g.r, 3.1, 0, 0, 7);
        c.fillStyle = 'rgba(255,255,255,.2)';
        c.fill();
        c.strokeStyle = '#5a4330';
        c.lineWidth = 0.6;
        c.stroke();
      }
      line(c, 0.6, '#5a4330', () => {
        c.moveTo(G[0].x + G[0].r, -0.2);
        c.quadraticCurveTo((G[0].x + G[1].x) / 2, -1, G[1].x - G[1].r, -0.2);
        c.moveTo(G[0].x - G[0].r, -0.2);
        c.lineTo(X(-1.3, 0), -0.9);
        c.moveTo(G[1].x + G[1].r, -0.2);
        c.lineTo(X(1.3, 0), -0.9);
      });
    }
  }
  function earring(c) {
    if (wear.ring) dot(c, 1, 4.2, 0.85, wear.ring, 0.4);
  }

  /* ---------- hats ---------- */
  function hatBack(c) {
    if (hatKind === 'straw') L.spr(c, 'hatBack');
  }
  function hat(c, yaw, above, straw) {
    if (hatKind === 'straw') return above ? straw() : L.spr(c, 'hatFront');
    if (!hatKind) return;
    const [, lit, dark] = wear.hat,
      S = sin(yaw);
    if (hatKind === 'cap') {
      const x = -S * 1.4,
        d = S * 5,
        crown = () => {
          c.beginPath();
          c.moveTo(x - 11.2, -6.4);
          c.bezierCurveTo(x - 15.6, -9.4, x - 13, -18.4, x - 1, -19);
          c.bezierCurveTo(x + 9, -19.6, x + 16, -13, x + 11.4, -6.4);
          c.quadraticCurveTo(x, -10.4, x - 11.2, -6.4);
          c.closePath();
        },
        visor = () => {
          c.beginPath();
          c.moveTo(d - 9.4, -8);
          c.quadraticCurveTo(d - 11, -5.6, d - 9.8, -4.6);
          c.quadraticCurveTo(d, -7.4, d + 9.8, -4.6);
          c.quadraticCurveTo(d + 11, -5.6, d + 9.4, -8);
          c.quadraticCurveTo(d, -11.6, d - 9.4, -8);
          c.closePath();
        };
      outline(c, crown, lit);
      inside(c, crown, () => {
        c.fillStyle = dark;
        c.beginPath();
        c.moveTo(-20, -22);
        c.lineTo(x - 5, -20);
        c.bezierCurveTo(x - 10.4, -16, x - 10.6, -10, x - 7.6, -5);
        c.lineTo(-20, -4);
        c.fill();
        c.globalAlpha = 0.6; // the crown folds over the band
        c.beginPath();
        c.moveTo(x - 13, -7.6);
        c.quadraticCurveTo(x, -12.6, x + 13, -7.6);
        c.lineTo(x + 13, -4);
        c.lineTo(x - 13, -4);
        c.fill();
        c.globalAlpha = 1;
        for (const [th, b] of [[-0.9, -2.4], [-0.1, -0.4], [0.75, 2]]) // prettier-ignore
          line(c, 0.42, LINE, () => (c.moveTo(x + 0.4, -18.6), c.quadraticCurveTo(x + 12 * sin(th + yaw * 0.6) + b, -15.6, x + 11.4 * sin(th + yaw * 0.6), -9)), 0.65); // prettier-ignore
        line(
          c,
          1.2,
          mixed(lit, '#ffffff', 0.3),
          () => (c.moveTo(x + 5, -17.2), c.quadraticCurveTo(x + 10.6, -15, x + 11.4, -11)),
          0.7,
        );
      });
      dot(c, x + 0.4, -19, 1.15, lit, 0.5);
      if (!above) {
        outline(c, visor, mixed(lit, dark, 0.35));
        inside(c, visor, () => {
          c.fillStyle = dark;
          c.globalAlpha = 0.8;
          c.beginPath();
          c.moveTo(d - 12, -4);
          c.quadraticCurveTo(d - 6, -9, d + 3, -9.6);
          c.lineTo(d - 12, -13);
          c.fill();
          c.globalAlpha = 1;
        });
        line(
          c,
          0.4,
          mixed(lit, '#ffffff', 0.35),
          () => (c.moveTo(d + 1.6, -7), c.quadraticCurveTo(d + 6, -6.8, d + 8.8, -5.8)),
          0.8,
        );
      }
    }
    if (hatKind === 'kerchief') {
      /* a cloth folded to a band and tied on top */
      const x = -S * 1.5,
        R = cut.R + 0.35,
        k = [x + 3.4 + S * 3, -14.6],
        band = () => {
          c.beginPath();
          c.moveTo(x - R, -3.6);
          c.bezierCurveTo(x - R - 0.2, -12, x - 6, -15.9, x + 0.4, -15.9);
          c.bezierCurveTo(x + 6.6, -15.9, x + R + 0.2, -12, x + R, -3.6);
          c.quadraticCurveTo(x + R - 1.4, -9, x + 5 + S, -10.6);
          c.quadraticCurveTo(x + S * 2, -11.8, x - 5 + S, -10.6);
          c.quadraticCurveTo(x - R + 1.4, -9, x - R, -3.6);
          c.closePath();
        };
      outline(c, band, lit);
      inside(c, band, () => {
        c.fillStyle = dark;
        c.globalAlpha = 0.75;
        c.beginPath();
        c.moveTo(-18, -20);
        c.lineTo(x - 4, -17);
        c.quadraticCurveTo(x - 7.6, -12, x - 7, -4);
        c.lineTo(-18, -2);
        c.fill();
        c.globalAlpha = 1;
        line(c, 0.4, LINE, () => (c.moveTo(k[0] - 1, k[1] + 0.6), c.quadraticCurveTo(x - 4, -13.6, x - 9, -8)), 0.65);
        line(c, 0.4, LINE, () => (c.moveTo(k[0] + 1, k[1] + 1), c.quadraticCurveTo(x + 7, -12.4, x + 9.6, -7.4)), 0.65);
      });
      if (!above) {
        for (const [dx, dy, w] of [
          [-4.6, -4.4, 1],
          [4.8, -3.4, 1],
        ]) {
          // prettier-ignore
          const ear = () => {
            c.beginPath();
            c.moveTo(k[0] - dx * 0.1, k[1] + 1);
            c.quadraticCurveTo(k[0] + dx * 0.2, k[1] + dy * 0.9, k[0] + dx, k[1] + dy);
            c.quadraticCurveTo(k[0] + dx * 1.1, k[1] + dy * 0.2 * w, k[0] + dx * 0.15, k[1] + 1.6);
            c.closePath();
          };
          outline(c, ear, dx < 0 ? mixed(lit, dark, 0.45) : lit, LW * 0.8);
        }
        dot(c, k[0], k[1] + 0.6, 1.7, lit, 0.55);
      }
    }
  }

  /* ---------- in the hands ---------- */
  /* a thing belongs to the hand that keeps it (0). While the other hand is there too it lies between them; when that one waves, the
     thing stays. off = how far from the keeping hand its middle is */
  const middle = ({ A, C }, off) => {
    const p = A.find(q => q.i === 0).h,
      q = A.find(q => q.i === 1).h,
      k = sm((Math.hypot(p[0] - q[0], p[1] - q[1]) - 2 * off - 3) / 7);
    return [mix((p[0] + q[0]) / 2, p[0] + off * C, k), mix((p[1] + q[1]) / 2, p[1], k)];
  };
  const HOLD = {
    basket(c, B) {
      const [x, y] = middle(B, 2),
        t = y + 8.6,
        body = () => {
          c.beginPath();
          c.moveTo(x - 9, t);
          c.quadraticCurveTo(x - 8.6, t + 7, x - 6.4, t + 9.4);
          c.quadraticCurveTo(x, t + 11, x + 6.4, t + 9.4);
          c.quadraticCurveTo(x + 8.6, t + 7, x + 9, t);
          c.closePath();
        },
        arch = () => (c.moveTo(x - 7.8, t + 1), c.bezierCurveTo(x - 7, y - 2.4, x - 3, y - 1.4, x, y - 1.4), c.bezierCurveTo(x + 3, y - 1.4, x + 7, y - 2.4, x + 7.8, t + 1)); // prettier-ignore
      line(c, 2.4, LINE, arch);
      line(c, 1.4, '#c98b4a', arch);
      /* bread, and lemons */
      const loaf = () => {
        c.beginPath();
        c.ellipse(x - 3, t - 1.2, 4.6, 2.7, -0.35, 0, 7);
      };
      outline(c, loaf, '#d99a4e', LW * 0.8);
      line(
        c,
        0.5,
        '#f6d08a',
        () => (
          c.moveTo(x - 5, t - 1.6),
          c.lineTo(x - 4, t - 3.2),
          c.moveTo(x - 2.6, t - 2.2),
          c.lineTo(x - 1.6, t - 3.8)
        ),
      );
      dot(c, x + 2.6, t - 1, 2.3, '#f3cf4e');
      dot(c, x + 5.8, t - 0.2, 2.2, '#e9bd3c');
      line(c, 0.7, '#fff0a8', () => (c.moveTo(x + 3.2, t - 2.4), c.lineTo(x + 3.7, t - 1.9)));
      outline(c, body, '#c98b4a');
      inside(c, body, () => {
        for (let r = 0; r < 4; r++)
          for (let i = 0; i < 8; i++) {
            const a = x - 9 + i * 2.6 + (r % 2) * 1.3,
              b = t + 2.4 + r * 2.3;
            line(c, 0.45, '#7c4a24', () => (c.moveTo(a, b), c.quadraticCurveTo(a + 1.3, b - 1.5, a + 2.6, b)), 0.8);
          }
        c.fillStyle = '#7c4a24';
        c.globalAlpha = 0.5;
        c.beginPath();
        c.moveTo(x - 10, t);
        c.quadraticCurveTo(x - 5.6, t + 4, x - 3.6, t + 12);
        c.lineTo(x - 10, t + 12);
        c.fill();
        c.globalAlpha = 1;
      });
      line(c, 2.6, LINE, () => (c.moveTo(x - 9, t), c.quadraticCurveTo(x, t + 1.6, x + 9, t)));
      line(c, 1.7, '#dca765', () => (c.moveTo(x - 9, t), c.quadraticCurveTo(x, t + 1.6, x + 9, t)));
    },
    flowers(c, B) {
      const [x, m] = middle(B, 2),
        y = m - 3.4;
      for (const [dx, dy, r, col] of [[-6.4, -7.2, 2.4, '#567a58'], [5.8, -7.6, 2.4, '#4b6c4e'], [0, -12.6, 2.6, '#567a58']]) dot(c, x + dx, y + dy, r, col); // prettier-ignore
      const paper = () => {
        c.beginPath();
        c.moveTo(x - 1.6, y + 7.4);
        c.quadraticCurveTo(x - 4.4, y, x - 7.2, y - 5.6);
        c.quadraticCurveTo(x - 3.4, y - 4.2, x, y - 6.2);
        c.quadraticCurveTo(x + 3.4, y - 4.2, x + 7.2, y - 5.6);
        c.quadraticCurveTo(x + 4.4, y, x + 1.6, y + 7.4);
        c.closePath();
      };
      const bloom = (bx, by, r, lit, dark) => {
        for (let i = 0; i < 5; i++) {
          const a = i * 1.257 + bx;
          dot(c, bx + cos(a) * r * 0.62, by + sin(a) * r * 0.62, r * 0.62, lit, 0.5);
        }
        for (let i = 0; i < 5; i++) {
          const a = i * 1.257 + bx;
          dot(c, bx + cos(a) * r * 0.55, by + sin(a) * r * 0.55, r * 0.52, cos(a) < -0.2 ? dark : lit, 0);
        }
        dot(c, bx, by, r * 0.36, '#e6a93c', 0.3);
      };
      outline(c, paper, '#ead9b8');
      inside(c, paper, () => {
        c.fillStyle = '#a99578';
        c.globalAlpha = 0.6;
        c.beginPath();
        c.moveTo(x - 8, y - 6);
        c.quadraticCurveTo(x - 3, y - 1, x - 0.8, y + 8);
        c.lineTo(x - 8, y + 8);
        c.fill();
        c.globalAlpha = 1;
      });
      bloom(x - 4.6, y - 9, 2.9, '#e08d84', '#b9635f');
      bloom(x + 4.4, y - 9.6, 2.8, '#f8ead2', '#cdbda6');
      bloom(x + 0.2, y - 13, 2.7, '#f0c25a', '#c08d34');
      bloom(x - 0.2, y - 7.6, 2.9, '#c4513f', '#8d352f');
    },
    boat(c, B) {
      const [x, m] = middle(B, 7.4),
        y = m - 1.5,
        hull = () => {
          c.beginPath();
          c.moveTo(x - 9.4, y - 1.4);
          c.quadraticCurveTo(x, y + 0.6, x + 10.4, y - 2.4);
          c.quadraticCurveTo(x + 7.6, y + 4.6, x + 4.4, y + 5);
          c.lineTo(x - 5.6, y + 5);
          c.quadraticCurveTo(x - 8.4, y + 3.4, x - 9.4, y - 1.4);
          c.closePath();
        },
        sail = g => () => {
          c.beginPath();
          c.moveTo(x + 0.6 * g + 0.2, y - 17);
          c.quadraticCurveTo(x + g * (g > 0 ? 8.6 : 6), y - 8, x + g * (g > 0 ? 7.8 : 5.6), y - 3);
          c.lineTo(x + 0.6 * g + 0.2, y - 2.6);
          c.closePath();
        };
      line(c, 1.9, LINE, () => (c.moveTo(x + 0.2, y - 18.6), c.lineTo(x + 0.2, y)));
      line(c, 1, '#a86f45', () => (c.moveTo(x + 0.2, y - 18.6), c.lineTo(x + 0.2, y)));
      outline(c, sail(1), '#e2ac48', LW * 0.8);
      outline(c, sail(-1), '#c48a3a', LW * 0.8);
      outline(c, hull, '#c4513f');
      inside(c, hull, () => {
        c.fillStyle = '#7a2f33';
        c.globalAlpha = 0.6;
        c.fillRect(x - 11, y + 2.4, 24, 5);
        c.globalAlpha = 1;
        line(c, 1, '#f3dcae', () => (c.moveTo(x - 10, y + 0.4), c.quadraticCurveTo(x, y + 2.2, x + 11, y - 0.8)));
      });
    },
    book(c, { A }) {
      const h = A.find(q => q.i === 0).h;
      c.save();
      c.translate(h[0] - 3.4, h[1] - 0.8);
      c.rotate(-0.1);
      const at = (x, y, w, t) => () => {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + w, y);
        c.lineTo(x + w, y + t);
        c.lineTo(x, y + t);
        c.closePath();
      };
      outline(c, at(-4.8, -7.4, 10.6, 14.6), '#f3e6c8');
      outline(c, at(-5.6, -7.9, 10.4, 14.6), '#9c4a3c');
      c.fillStyle = '#6d3034';
      c.fillRect(-5.6, -7.9, 2.2, 14.6);
      line(c, 0.5, '#e9c678', () => (c.moveTo(-1.6, -5), c.lineTo(2.8, -5), c.moveTo(-1.6, -3.4), c.lineTo(1.6, -3.4)));
      c.restore();
    },
    wrench(c, { A }) {
      const h = A.find(q => q.i === 0).h;
      c.save();
      c.translate(h[0] + 0.4, h[1] + 0.4);
      c.rotate(PI + 0.3); // the jaws up, ready
      const bar = () => (c.moveTo(0, -5), c.lineTo(0, 10));
      line(c, 3.4, LINE, bar);
      line(c, 2.3, '#8d9aa5', bar);
      line(c, 0.6, '#d9e1e4', () => (c.moveTo(0.5, -4), c.lineTo(0.5, 9.4)), 0.8);
      const jaw = () => {
        c.beginPath();
        c.moveTo(-1.2, 9);
        c.quadraticCurveTo(-4.2, 10.4, -3.6, 14.4);
        c.lineTo(-1.4, 14.8);
        c.quadraticCurveTo(-1.6, 12.4, 0, 12.2);
        c.quadraticCurveTo(1.6, 12.4, 1.4, 14.8);
        c.lineTo(3.6, 14.4);
        c.quadraticCurveTo(4.2, 10.4, 1.2, 9);
        c.closePath();
      };
      outline(c, jaw, '#8d9aa5');
      c.restore();
    },
    hammer(c, { A }) {
      const { h, e } = A.find(q => q.i === 0),
        k = s().strike || 0,
        a = Math.atan2(h[1] - e[1], h[0] - e[0]), // along the forearm
        side = h[0] < e[0] ? -1 : 1;
      c.save();
      c.translate(h[0], h[1]);
      c.rotate(mix(0.25, a + PI / 2 - side * 0.35, s().hammering || 0) - side * 0.5 * k);
      const shaft = () => (c.moveTo(0, 5), c.lineTo(0, -13));
      line(c, 3.2, LINE, shaft);
      line(c, 2.1, '#b57a42', shaft);
      const head = () => {
        c.beginPath();
        c.moveTo(-5.4, -15.6);
        c.lineTo(5, -15.6);
        c.lineTo(5, -11);
        c.lineTo(-2.6, -11);
        c.quadraticCurveTo(-4.6, -12, -5.4, -15.6);
        c.closePath();
      };
      outline(c, head, '#8d9aa5');
      line(c, 0.6, '#d9e1e4', () => (c.moveTo(-3.6, -14.4), c.lineTo(4, -14.4)), 0.8);
      c.restore();
    },
    broom(c, { A }) {
      const p = A.find(q => q.i === 0).h,
        q = A.find(q => q.i === 1).h,
        e = s().sweep || 0,
        d = max(4, q[1] - p[1]), // from the upper hand through the lower one to the ground
        n = (-3 - p[1]) / d,
        low = [mix(p[0] + 1, p[0] + (q[0] - p[0]) * n, e), mix(min(-3, p[1] + 50), -3, e)],
        dx = low[0] - p[0],
        dy = low[1] - p[1],
        z = hypot(dx, dy),
        up = [p[0] - (dx / z) * 15, p[1] - (dy / z) * 15];
      c.save();
      c.translate(...low);
      c.rotate(Math.atan2(dy, dx) - PI / 2);
      const stick = () => (c.moveTo(0, -8), c.lineTo(0, -z - 15));
      line(c, 3, LINE, stick);
      line(c, 1.9, '#c98b4a', stick);
      line(c, 0.5, '#ecc68a', () => (c.moveTo(0.5, -10), c.lineTo(0.5, -z - 14)), 0.8);
      const straw = () => {
        c.beginPath();
        c.moveTo(-2.4, -11);
        c.lineTo(2.4, -11);
        c.quadraticCurveTo(4.6, -5, 7, 2.4);
        c.quadraticCurveTo(0, 4.4, -7, 2.4);
        c.quadraticCurveTo(-4.6, -5, -2.4, -11);
        c.closePath();
      };
      outline(c, straw, '#e0b25c');
      line(c, 0.5, '#8f6428', () => {
        for (const g of [-4.4, -1.6, 1.4, 4.2]) (c.moveTo(g * 0.35, -8), c.quadraticCurveTo(g * 0.7, -3, g, 2));
      }, 0.9); // prettier-ignore
      line(c, 1.5, '#c4513f', () => (c.moveTo(-2.8, -9), c.lineTo(2.8, -9)));
      c.restore();
    },
    ladle(c, { A }) {
      const { h, e } = A.find(q => q.i === 0),
        side = h[0] < e[0] ? -1 : 1;
      c.save();
      c.translate(h[0], h[1]);
      c.scale(side, 1);
      c.rotate(0.24);
      const shaft = () => (c.moveTo(0, 5.4), c.lineTo(0, -13));
      line(c, 2.6, LINE, shaft);
      line(c, 1.5, '#b57a42', shaft);
      const bowl = () => {
        c.beginPath();
        c.moveTo(-1, -15);
        c.lineTo(8, -15);
        c.quadraticCurveTo(8, -9.4, 3.5, -9.4);
        c.quadraticCurveTo(-1, -9.4, -1, -15);
        c.closePath();
      };
      outline(c, bowl, '#c98b4a');
      c.beginPath();
      c.ellipse(3.5, -15, 4.5, 1.3, 0, 0, 7);
      c.fillStyle = '#8a5528';
      c.fill();
      c.strokeStyle = LINE;
      c.lineWidth = 0.4;
      c.stroke();
      c.restore();
    },
    bowl(c, B) {
      const [x, m] = middle(B, 5),
        y = m - 1,
        dish = () => {
          c.beginPath();
          c.moveTo(x - 7, y - 2.6);
          c.quadraticCurveTo(x - 6.4, y + 3, x - 2.6, y + 3.6);
          c.lineTo(x + 2.6, y + 3.6);
          c.quadraticCurveTo(x + 6.4, y + 3, x + 7, y - 2.6);
          c.closePath();
        };
      outline(c, dish, '#d98f6a');
      line(c, 0.9, '#f3dcae', () => (c.moveTo(x - 6, y + 0.4), c.quadraticCurveTo(x, y + 1.6, x + 6, y + 0.4)), 0.9);
      c.beginPath();
      c.ellipse(x, y - 2.6, 7, 1.7, 0, 0, 7);
      c.fillStyle = '#f6ecd2';
      c.fill();
      c.strokeStyle = LINE;
      c.lineWidth = 0.45;
      c.stroke();
    },
    can(c, { A, S }) {
      if (s().prop) return; // he waters with it: js/hero.js draws it with its water
      const h = A.find(q => q.i === 0).h;
      c.save();
      c.translate(h[0], h[1] - 2);
      c.scale(S < 0 ? -1 : 1, 1);
      tin(c);
      c.restore();
    },
    crate(c, B) {
      const [x, m] = middle(B, 13),
        y = m - 1,
        w = 12.4,
        rows = [-9, -3, 3];
      /* what looks over the rim */
      for (const [g, col] of [[-7.6, '#e9973f'], [-2.4, '#f0a94a'], [2.8, '#e9973f'], [7.6, '#f0a94a']]) dot(c, x + g, y - 9.4, 3.2, col); // prettier-ignore
      for (const [n, r] of rows.entries()) {
        const slat = () => {
          c.beginPath();
          c.moveTo(x - w, y + r);
          c.lineTo(x + w, y + r);
          c.lineTo(x + w, y + r + 5.4);
          c.lineTo(x - w, y + r + 5.4);
          c.closePath();
        };
        outline(c, slat, ['#d9a566', '#cf9857', '#c48c4c'][n], LW * 0.8);
        line(c, 0.5, '#f0cd97', () => (c.moveTo(x - w + 1.5, y + r + 1.2), c.lineTo(x + w - 1.5, y + r + 1.2)), 0.8);
      }
      for (const g of [-1, 1]) {
        const post = () => {
          c.beginPath();
          c.moveTo(x + g * w, y - 10);
          c.lineTo(x + g * (w - 3.6), y - 10);
          c.lineTo(x + g * (w - 3.6), y + 9);
          c.lineTo(x + g * w, y + 9);
          c.closePath();
        };
        outline(c, post, '#a8713c', LW * 0.8);
      }
    },
    cup(c, B) {
      const [x, m] = middle(B, 3.9),
        y = m - 0.6,
        cup = () => {
          c.beginPath();
          c.moveTo(x - 3.2, y - 2.6);
          c.quadraticCurveTo(x - 3.2, y + 2.6, x - 1, y + 3);
          c.lineTo(x + 1.2, y + 3);
          c.quadraticCurveTo(x + 3.4, y + 2.6, x + 3.4, y - 2.6);
          c.closePath();
        };
      outline(c, cup, '#6fa3a0');
      c.beginPath();
      c.ellipse(x + 0.1, y - 2.6, 3.3, 0.9, 0, 0, 7);
      c.fillStyle = '#a5672f';
      c.fill();
      c.strokeStyle = LINE;
      c.lineWidth = 0.4;
      c.stroke();
      /* steam */
      const t = s().t;
      if (!s().calm)
        for (const i of [0, 1]) {
          const k = (t * 0.35 + i * 0.5) % 1;
          line(c, 0.8, '#ffffff', () => (c.moveTo(x - 0.6 + i, y - 4.4 - k * 6), c.quadraticCurveTo(x + 1 + sin(t + i) * 1.4, y - 6.4 - k * 6, x - 0.4 + i, y - 8.4 - k * 6)), 0.4 * sin(PI * k)); // prettier-ignore
        }
    },
  };
  return { tufts: cut.wild && !hatKind ? tufts : null, lashes, stand, carry, cloth, chest, below, around, sleeve, hairBack, fringe, hairBehind, beard, features, earring, hatBack, hat, covers, bare, nape: covers ? 3.5 : 0, long: wear.long }; // prettier-ignore
};
