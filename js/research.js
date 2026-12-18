// Research in Motion — one continuous 26-second loop.
(function () {
  function research(canvas) {
    // A fixed-height stage opens sideways from the phone layout to the desktop divider.
    const W = canvas.width,
      H = 310, // frame height; the scenes were laid out for 420 and are compressed vertically by V
      V = H / 420,
      D = 26,
      L = 40,
      M = 30;
    const wide = (W - 1440) / 800,
      span = W / 1440;
    const run = 1150 + 740 * wide,
      layerGap = 186 + 116 * wide,
      clusterGap = 375 + 235 * wide;
    const grain = 1 + 0.15 * wide;
    const c = canvas.getContext('2d'),
      { sin, cos, PI, abs, exp, pow, min, max, floor } = Math,
      tau = PI * 2;
    const paper = '#f7f6f3',
      navy = '#15375a',
      blue = '#285d90',
      teal = '#147f81',
      copper = '#b35d33',
      gold = '#dd8941',
      slate = '#828b96'; // unlabeled points before clustering
    const inks = [blue, teal, copper],
      serif = 'Baskerville, Georgia, serif';
    const mix = (a, b, v) => a + (b - a) * v,
      sat = (x) => max(0, min(1, x)),
      fract = (x) => x - floor(x);
    const rnd = (x) => fract(sin(x * 17.619 + 126.1) * 179348.321);
    const normal = (x) => (rnd(x) + rnd(x * 11 + 41) + rnd(x * 7 + 17) + rnd(x + 4517) - 2) * 1.66;
    const bell = (x) => exp(-x * x),
      ease = (a, b, x) => {
        const u = sat((x - a) / (b - a));
        return u * u * (3 - 2 * u);
      };
    const vec = (p, q, f) => [mix(p[0], q[0], f), mix(p[1], q[1], f), mix(p[2], q[2], f)];
    const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, i / (n - 1)));
    const colors = new Map();
    function tone(a, b, k) {
      if (a === b || k <= 0) return a;
      if (k >= 1) return b;
      const key = a + b;
      if (!colors.has(key)) {
        const rgb = (h) => [1, 3, 5].map((j) => parseInt(h.slice(j, j + 2), 16));
        const p = rgb(a),
          q = rgb(b);
        colors.set(
          key,
          range(
            49,
            (_, u) =>
              '#' +
              p
                .map((v, i) =>
                  Math.round(mix(v, q[i], u))
                    .toString(16)
                    .padStart(2, '0'),
                )
                .join(''),
          ),
        );
      }
      return colors.get(key)[Math.round(k * 48)];
    }
    function dot(p, r, col, a) {
      if (a < 0.004 || r <= 0) return;
      c.globalAlpha = sat(a);
      c.fillStyle = col;
      c.beginPath();
      c.arc(p[0], p[1], r, 0, tau);
      c.fill();
    }
    function trace(path, col, a, w) {
      if (a < 0.002) return;
      c.globalAlpha = sat(a);
      c.strokeStyle = col;
      c.lineWidth = w;
      c.beginPath();
      for (let i = 0; i < path.length; i++) c.lineTo(path[i][0], path[i][1]);
      c.stroke();
    }
    function glow(p, r, color, a) {
      if (a < 0.003) return;
      const [x, y] = p,
        g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, color + '00');
      c.globalAlpha = a;
      c.fillStyle = g;
      c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    // One open centerline per stroke keeps the dots distinct at page width.
    // Coordinates run from the cap line (0) to the baseline (36).
    const words = ['Higher', 'tariffs', 'raised', 'input', 'costs.'];
    const bowl = [
      19, 24, 18, 18, 14, 13, 9, 12, 4, 13, 1, 18, 0, 24, 1, 30, 5, 35, 10, 36, 15, 34, 18, 30, 19, 24,
    ];
    const letters = {
      H: [24, [0, 0, 0, 36], [24, 0, 24, 36], [6, 18, 18, 18]],
      i: [0, [0, 3], [0, 12, 0, 36]],
      g: [19, bowl, [19, 12, 19, 38, 17, 44, 12, 47, 6, 47, 1, 44]],
      h: [18, [0, 0, 0, 36], [1, 18, 6, 13, 11, 12, 16, 14, 18, 19, 18, 36]],
      e: [
        19,
        [18, 32, 14, 35, 9, 36, 4, 34, 1, 30, 0, 24, 1, 18, 5, 13, 10, 12, 15, 14, 18, 18, 19, 23, 5, 23],
      ],
      r: [12, [0, 12, 0, 36], [1, 19, 6, 14, 12, 12]],
      t: [13, [5, 4, 5, 30, 7, 35, 13, 36], [0, 12, 13, 12]],
      a: [19, bowl, [19, 12, 19, 36]],
      f: [14, [5, 36, 5, 8, 7, 3, 11, 1, 14, 1], [0, 12, 12, 12]],
      s: [16, [16, 15, 11, 12, 5, 12, 1, 15, 1, 20, 6, 23, 12, 25, 16, 28, 16, 32, 12, 35, 6, 36, 0, 33]],
      d: [19, bowl, [19, 0, 19, 36]],
      n: [18, [0, 12, 0, 36], [1, 18, 6, 13, 11, 12, 16, 14, 18, 19, 18, 36]],
      p: [19, bowl.map((v, i) => (i % 2 ? v : 19 - v)), [0, 12, 0, 47]],
      u: [18, [0, 12, 0, 29, 2, 34, 7, 36, 12, 35, 17, 30], [18, 12, 18, 36]],
      c: [17, [17, 15, 12, 12, 6, 13, 2, 17, 0, 23, 1, 29, 4, 34, 10, 36, 17, 33]],
      o: [19, bowl],
      '.': [0, [0, 36]],
    };
    // Measure each stroke once. Positions along it can move without moving the letter.
    function onStroke(path, s) {
      const i = path.findIndex((p) => p.s >= s),
        q = path[i],
        p = path[max(0, i - 1)];
      const f = i ? (s - p.s) / (q.s - p.s) : 0;
      return [mix(p.x, q.x, f), mix(p.y, q.y, f)];
    }
    const marks = [];
    const WORD_GAP = 8 + 9 * wide; // extra space between the dotted words, to widen the sentence
    let pen = 0;
    words.forEach((word, j) => {
      for (const ch of word) {
        const [width, ...strokes] = letters[ch];
        for (const line of strokes) {
          const path = [];
          for (let i = 0; i < line.length; i += 2) {
            const p = path[path.length - 1],
              x = pen + line[i],
              y = line[i + 1];
            path.push({ x, y, s: p ? p.s + Math.hypot(x - p.x, y - p.y) : 0 });
          }
          const last = path[path.length - 1],
            length = last.s,
            count = Math.round(length / 6);
          const closed = length > 0 && path[0].x === last.x && path[0].y === last.y;
          for (let k = 0; k <= count; k++) {
            const f = count ? k / count : 0,
              s = length * f;
            const [x, y] = onStroke(path, s);
            if (closed && k === count) continue;
            marks.push({
              x,
              y,
              word: j,
              path,
              length,
              s,
              closed,
              phase: pen * 0.065 + line[0] * 0.09,
              lane: (k + 0.5) / (count + 1),
              center: pen + 9.5,
              k,
              count,
              travel: min(6.5, 0.113 * length) * sin(PI * f),
            });
          }
        }
        pen += width + 8 + wide;
      }
      pen += 14 + 16 * wide + WORD_GAP;
    });
    // The letters keep their size; only the spaces between the words grow by WORD_GAP.
    const wordZoom = 1.32 + 0.06 * wide,
      inner = pen - (14 + 16 * wide + WORD_GAP) - (8 + wide); // the sentence's extent
    const textScale = (610 * (1 + 0.14 * wide)) / (inner - 4 * WORD_GAP),
      textWidth = textScale * inner;
    // Network shape: nodes per layer, input to output (two small hidden layers, tapering).
    // The layers spread over the same width whatever their number.
    const sizes = [4, 3, 3, 2],
      spans = sizes.length - 1;
    const strands = range(L, (k, f) => ({
      k,
      v: 2 * f - 1,
      angle: tau * rnd(k + 52),
      nodes: sizes.map((n, j) => (k * 13 + floor(k / n) * j + 17 * j) % n),
    }));
    const dots = range(L * M, (i) => {
      const k = floor(i / M),
        n = i % M,
        u = (n + 0.065 + 0.87 * rnd(i + 89)) / M,
        // Cluster membership follows the place on the network only loosely, so
        // neighbouring points can end up in different clumps. The clumps are of
        // unequal size (about 30%, 38% and 32% of the points).
        mixed = max(0, min(0.999, u + 0.42 * (rnd(i + 611) - 0.5))),
        g = mixed < 0.29 ? 0 : mixed < 0.69 ? 1 : 2;
      return {
        i,
        k,
        u,
        g,
        S: strands[k],
        v: 2 * rnd(i + 522) - 1,
        a: rnd(i * 71 + 42),
        b: rnd(i * 11 + 2),
        y: normal(i + 77),
        z: normal(i + 1042),
        phi: tau * rnd(i * 3 + 559),
      };
    });
    // Unsupervised learning, shown as k-means. The points settle into three
    // unlabeled clumps; three centroids start off-centre; each round assigns every
    // point to its nearest centroid, then moves each centroid to the mean of its
    // points. The rounds are computed here once, on each point's resting place.
    // Each clump has its own place, width (x, as a share of clusterGap), height (y),
    // depth (z) and tilt, so they look like found groups rather than three copies:
    // a tight one, a loose one, and one stretched on a diagonal.
    const clumps = [
      { x: -1.05, y: 24, x2: 0.17, y2: 30, z2: 30, tilt: -0.1 },
      { x: 0, y: -22, x2: 0.25, y2: 46, z2: 55, tilt: 0.2 },
      { x: 1.03, y: 14, x2: 0.2, y2: 34, z2: 40, tilt: -0.38 },
    ];
    dots.forEach((d) => {
      d.ox = normal(d.i + 2311);
      d.oz = normal(d.i + 3907);
    });
    const home = (d) => {
      const c = clumps[d.g],
        x = c.x2 * clusterGap * d.ox;
      return [c.x * clusterGap + x, c.y + c.y2 * d.y + c.tilt * x, c.z2 * d.oz];
    };
    // The centres start well off (all on the left), so the first assignment is
    // visibly wrong and points change group as the centres move.
    const seeds = [
      [-0.6 * clusterGap, -60, 0],
      [-0.25 * clusterGap, 60, 0],
      [0.3 * clusterGap, -40, 0],
    ];
    {
      let centers = seeds;
      const rounds = [];
      for (let round = 0; round < 3; round++) {
        const labels = dots.map((d) => {
          const [x, y] = home(d);
          let best = 0,
            bestDistance = Infinity;
          centers.forEach(([cx, cy], k) => {
            const distance = (x - cx) ** 2 + (y - cy) ** 2;
            if (distance < bestDistance) [best, bestDistance] = [k, distance];
          });
          return best;
        });
        rounds.push(labels);
        centers = centers.map((m, k) => {
          const members = dots.filter((_, i) => labels[i] === k).map(home);
          return members.length
            ? [0, 1, 2].map((j) => members.reduce((sum, q) => sum + q[j], 0) / members.length)
            : m;
        });
      }
      dots.forEach((d, i) => (d.labels = rounds.map((labels) => labels[i])));
    }
    // Nearby particles share a place on the stroke. A clear core and fine
    // drifting grains preserve the negative space between adjacent dots.
    marks.sort((a, b) => a.x - b.x);
    dots
      .slice()
      .sort((a, b) => a.u - b.u)
      .forEach((d, i) => {
        const j = floor((i * marks.length) / dots.length);
        d.mark = marks[j];
        // Reserve evenly spaced observations for the moving spine of the fit.
        if (i % 6 === 3) d.fitU = i / dots.length;
        const layer = i - Math.ceil((j * dots.length) / marks.length);
        d.core = layer === 0;
        d.inner = layer === 1;
        // Give a few dots on each circuit a lasting identity so the eye can track them.
        const { k, count, closed, phase, length } = d.mark;
        const n = closed ? count : 2 * (count + 1);
        const slot = k + (closed ? 0 : layer * (count + 1));
        const accents = max(1, Math.round(n / (closed ? 10 : 7)));
        const start = fract(phase * 0.39 + layer * (closed ? 0.5 : 0));
        d.accent = layer < 2 && length > 0 && fract((slot * accents) / n + start) < accents / n;
      });
    const wash = c.createLinearGradient(0, 0, W, 0);
    for (const [p, a] of [
      [0, 'ff'],
      [0.07, '00'],
      [0.93, '00'],
      [1, 'ff'],
    ])
      wash.addColorStop(p, paper + a);
    // Measure the paragraph once, in page coordinates centered on the particle sentence.
    const passageFont = 31 + 5 * wide + 'px ' + serif;
    c.font = passageFont;
    const space = c.measureText(' ').width;
    const passage = [
      'Net sales increased in the second half of the year as customer orders recovered across most regions.',
      'Changes in U.S. trade policy affected our operating margins, particularly for imported components.',
      'We adjusted our prices and renegotiated several supply contracts to offset part of the increase.',
      'The effect varied across markets and product categories, and we expect it to continue next year.',
    ].flatMap((line, j) => {
      const extraSpace = wide * 6;
      let left = -(c.measureText(line).width + extraSpace * (line.split(' ').length - 1)) / 2;
      return line.split(' ').map((word) => {
        const width = c.measureText(word).width,
          x = left + width / 2;
        left += width + space + extraSpace;
        return {
          word,
          x,
          y: [-114 - 5 * wide, -66 - 4 * wide, 71 + 7 * wide, 119 + 8 * wide][j],
          opacity: j === 1 || j === 2 ? 0.52 : 0.35, // the two lines nearest the sentence a little stronger
        };
      });
    });
    // Trim the hold only. The dots follow real time throughout the sentence.
    // Feather just the background wash into the page at the top and bottom.
    const fade = c.createLinearGradient(0, 0, 0, H);
    for (const [p, a] of [
      [0, 'ff'],
      [0.24, '00'],
      [0.76, '00'],
      [1, 'ff'],
    ])
      fade.addColorStop(p, paper + a);
    // trim = seconds taken off (positive) or added to (negative) the finished
    // sentence's hold. It is lengthened by 1.1s so the reading glow can pass twice.
    const trim = -1.1,
      extra = 3.5,
      duration = D - 6 - trim + extra;
    // HOLD = extra seconds on the regression. Around the moment the fitted line is
    // complete (where the loop wraps), scene time eases down to half speed and back
    // over HOLD * 3 seconds, so everything keeps moving, just more slowly.
    const HOLD = 1;
    // SLOW = seconds added to the network-to-clusters dissolve. Within a window of
    // SLOW_SPAN seconds starting at SLOW_AT, the whole film eases down to about
    // 60% speed and back, so the dissolve plays out more gently.
    const SLOW = 0.9,
      SLOW_AT = 10.85,
      SLOW_SPAN = 3.2;
    function draw(time) {
      const total = duration + SLOW,
        loop = total + HOLD;
      let raw = loop * fract(time / loop);
      if (raw >= loop / 2) raw -= loop; // measured from the loop's seam
      const stretch = ease(-HOLD / 2, (5 * HOLD) / 2, raw);
      const signed = raw - HOLD / 2 - HOLD * stretch;
      const real = ((signed % total) + total) % total;
      const elapsed = real - SLOW * ease(SLOW_AT, SLOW_AT + SLOW_SPAN, real);
      const rampTime = (x, width = 1) => (x <= 0 ? 0 : x < width ? (x * x) / (2 * width) : x - width / 2);
      // Insert the comparison without speeding up the later scenes.
      const clock =
        elapsed < 0.68
          ? elapsed
          : elapsed > 1.48 + extra
            ? elapsed - extra
            : elapsed < 1.48
              ? elapsed - rampTime(elapsed - 0.68, 0.8)
              : 1.08 + rampTime(elapsed - 0.68 - extra, 0.8);
      const scene = clock + trim * ease(14.34, 16.1 - trim, clock);
      const end = rampTime(scene - 18.5);
      const t = scene + 0.4 * (rampTime(scene - 12.5, 2) - end) + (rampTime(scene - 14.7) - end);
      const phase = (t * tau) / D;
      const rise = (a, b) => ease(a, b, t);
      const join = ease(4.05, 8.05, elapsed),
        gather = rise(7.56, 9.5),
        spell = rise(11.43, 14.13);
      const back = ease(16.85, 20, scene);
      const split = ease(0.7, 2.95, elapsed),
        comparison = split * (1 - join);
      const net = join * (1 - gather);
      // Use one clock across the seam where the sentence returns to the regression.
      const beatTime = elapsed > duration / 2 ? elapsed - duration : elapsed;
      const strength = (u) =>
        ease(-2.95 + 0.52 * u, -0.64 + 0.49 * u, beatTime) *
        (1 - ease(0.58 + 0.55 * u, 1.93 + 0.55 * u, beatTime));
      // Perspective, parallax and a continuous periodic camera path.
      const yaw =
          (0.24 * sin(phase * 2 - 0.52) + 0.078 * cos(phase * 3) + comparison * 0.13 * sin(elapsed * 1.13)) /
          span,
        pitch = 0.28 * sin(phase * 3 + 0.4) - 0.1,
        roll = (0.065 * cos(phase * 3 + 0.42) + comparison * 0.03 * sin(elapsed * 1.25)) / span;
      const cy = cos(yaw),
        sy = sin(yaw),
        cx = cos(pitch),
        sx = sin(pitch),
        cr = cos(roll),
        sr = sin(roll);
      // Ease the incoming particles onto the page, then restore depth for the fit.
      const settle = rise(13.5, 14.58);
      const textFocus = (1 - 0.82 * spell) * (1 - settle),
        focus = mix(textFocus, 1, back) * (1 - 0.42 * net);
      function eye(p, weight = focus) {
        const X = p[0] * cy + p[2] * sy,
          Z = p[2] * cy - p[0] * sy,
          Y = p[1] * cx - Z * sx;
        const z = Z * cx + p[1] * sx,
          persp = 1900 / (1900 - z);
        return [
          W / 2 + mix(p[0], (X * cr - Y * sr) * persp, weight),
          H / 2 + V * mix(p[1], (X * sr + Y * cr) * persp, weight),
          z * weight,
        ];
      }
      c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
      c.globalAlpha = 1;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      // Transparent background, so the page's faint dot grid shows through.
      c.clearRect(0, 0, W, H);
      glow([(510 + 150 * sin(phase * 2)) * span, V * (165 + 45 * sin(phase * 3))], 350 * span, teal, 0.046);
      glow([(920 - 130 * sin(phase)) * span, V * 238], 322 * span, blue, 0.037);
      // Feather the glow at the top and bottom by erasing (not painting over) the edges.
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = fade;
      c.fillRect(0, 0, W, H);
      c.globalCompositeOperation = 'source-over';
      // The regression gives way to two floating bands of observations.
      function fit(u) {
        return [(u - 0.5) * run, (-214 + 11.5 * sin(phase * 2)) * (u - 0.5), (u - 0.5) * 128];
      }
      // Both groups share the same change over time. Only the treated group
      // departs from that path after the intervention.
      function trend(u, control) {
        const x = max(0, (u - 0.46) / 0.54);
        const common =
          52 - 51 * (u - 0.5) + 9 * sin(10 * u - elapsed * 0.86) + 4 * sin(18 * u + elapsed * 0.75);
        const effect = control
          ? 0
          : ease(2.32 + 0.4 * x, 3.7 + 0.4 * x, elapsed) * (94 * ease(0, 0.23, x) + 22 * x); // jump at the intervention + later drift
        // Groups sit a little closer than in the original 420-tall frame, so the
        // treated group's jump keeps its on-screen height in the shorter frame.
        return common + (control ? 40 : -40) - effect;
      }
      // Two left-to-right passes, shared by the nodes and the dots on the links.
      const activation = (u) => {
        const x = t - 4.48 - 1.3 * u;
        return bell(5.9 * x) + bell(5.9 * (x - 1.72));
      };
      // SQUASH = the network's height relative to the original layout (1 = as first drawn).
      // The layers narrow from input to output, like a funnel.
      const SQUASH = 0.72,
        layerHeights = [310, 196, 156, 116]; // 310 is about the most the input layer can take before its nodes reach the strip's faded edges
      const units = sizes.map((n, j) =>
        range(n, (k, f) => {
          const a = 3.4 * f + j * 1.55 + t * 0.61;
          const height = layerHeights[j] * SQUASH;
          return [
            ((j - spans / 2) * 6 * layerGap) / spans + 29 * sin(a + 0.64) + 23 * (rnd(k * 51 + j * 13) - 0.5),
            (f - 0.5) * height + SQUASH * (12 * cos(a) + 22 * sin(j * 1.45 + t * 0.84)),
            86 * sin(a) + 34 * sin(t * 0.59 + j * 1.53) + 11 * sin(k * 2.4 + j),
          ];
        }),
      );
      function nerve(u, S) {
        const j = min(spans - 1, floor(u * spans)),
          f = u * spans - j;
        let p = units[j][S.nodes[j]],
          q = units[j + 1][S.nodes[j + 1]],
          a = S.angle + j * 0.71 + t * 0.48;
        const bend = sin(PI * f);
        return [
          mix(p[0], q[0], f),
          mix(p[1], q[1], ease(0, 1, f)) + SQUASH * 26 * bend * sin(a),
          mix(p[2], q[2], f) + 53 * bend * cos(a),
        ];
      }
      // The layers open from left to right, with links forming only as the
      // two streams reach their nodes. The same bend carries dots and links.
      function opening(u) {
        return ease(4.05 + 1.03 * u, 7.03 + 1.02 * u, elapsed);
      }
      function field(u, S, f = opening(u)) {
        const p = nerve(u, S);
        if (f === 1) return p;
        const bend = 4 * f * (1 - f),
          a = 6.6 * u - 1.5 * t;
        const middle = (trend(u, true) + trend(u, false)) * 0.5;
        p[1] = mix(middle, p[1], f) + bend * (15 * sin(a) + 7 * sin(2 * a + 0.3));
        p[2] = mix((u - 0.5) * 128, p[2], f) + bend * 54 * cos(a);
        return p;
      }
      // The three clumps drift gently; no spinning.
      const clumpDrift = (g) => [
        32 * cos(0.5 * t + g * 1.8),
        22 * sin(0.47 * t + g * 2.08),
        40 * sin(0.41 * t + g * 2),
      ];
      function place(d) {
        const h = home(d),
          q = clumpDrift(d.g);
        return [
          h[0] + q[0] + 5 * sin(1.1 * t + d.phi),
          h[1] + q[1] + 4 * cos(1.3 * t + d.phi),
          h[2] + q[2] + 8 * sin(0.9 * t + d.phi),
        ];
      }
      // k-means timeline: centroids appear, then three rounds of assign → update.
      const ringIn = rise(8.85, 9.35),
        ringOut = rise(11.35, 11.9);
      const assignAt = [9.2, 10.25, 10.85],
        moveAt = [
          [9.6, 10.2],
          [10.4, 10.8],
          [10.95, 11.2],
        ];
      const rings = [];
      if (ringIn > 0 && ringOut < 1) {
        // Each round's centroid is the live mean of the points it was given.
        const sums = [0, 1, 2].map(() => [0, 1, 2].map(() => [0, 0, 0, 0]));
        for (const d of dots) {
          const p = place(d);
          d.labels.forEach((k, round) => {
            const sum = sums[round][k];
            sum[0] += p[0];
            sum[1] += p[1];
            sum[2] += p[2];
            sum[3]++;
          });
        }
        // The starting centroids drift with the clumps' average motion.
        const drifts = [0, 1, 2].map(clumpDrift);
        const lift = [0, 1, 2].map((j) => (drifts[0][j] + drifts[1][j] + drifts[2][j]) / 3);
        const centre = (k, when) => {
          let m = [seeds[k][0] + lift[0], seeds[k][1] + lift[1], seeds[k][2] + lift[2]];
          moveAt.forEach(([a, b], round) => {
            const sum = sums[round][k];
            if (sum[3]) m = vec(m, [sum[0] / sum[3], sum[1] / sum[3], sum[2] / sum[3]], ease(a, b, when));
          });
          return m;
        };
        for (let k = 0; k < 3; k++) {
          const m = centre(k, t);
          // The path each centre has taken so far.
          m.trail = range(28, (_, f) => centre(k, mix(moveAt[0][0], max(moveAt[0][0], t), f)));
          rings.push(m);
        }
      }
      // Fine strands turn around a straight fitted axis, tapering as the groups part.
      function filament(u, offset, radius) {
        const p = fit(u),
          angle = 18 * u - 3.4 * beatTime + offset;
        radius *=
          (0.93 + 0.29 * sin(13 * u - 2.6 * beatTime) + 0.55 * (1 - strength(u))) *
          (0.28 + 0.72 * ease(0, 0.105, min(u, 1 - u)));
        p[1] += radius * sin(angle);
        p[2] += radius * 2.6 * cos(angle);
        return p;
      }
      if (beatTime > -3 && beatTime < 2.5) {
        const intensity = strength(0.5) ** 2;
        for (let j = 0; j < 7; j++) {
          const path = range(100, (_, u) => eye(filament(u, (j * tau) / 7, 1.1 + 2.55 * j)));
          trace(path, j % 2 ? gold : copper, intensity * (0.39 - 0.038 * j), 1.65 * grain);
        }
      }
      if (join && gather < 1) {
        for (const S of strands) {
          const col = tone(blue, teal, (S.v + 1) * 0.48);
          for (let g = 0; g < 3; g++) {
            const ps = range(33, (_, a) => {
              const u = (g + a) / 3,
                p = field(u, S);
              if (!gather) return eye(p);
              // The links loosen and drift apart as they fade, rather than
              // collapsing onto the clumps.
              const w = 6.1 * u + S.angle,
                loose = ease(0, 0.7, gather);
              return eye([
                p[0] + loose * 38 * sin(w + 1.3 * t),
                p[1] + loose * (34 * S.v + 22 * sin(1.7 * w - 0.9 * t)),
                p[2] + loose * 70 * cos(w + 0.7 * t),
              ]);
            });
            const strength = join < 1 ? ease(0.29, 0.97, opening((g + 0.5) / 3)) : net;
            const opacity =
              (0.29 * strength + 0.105 * strength * strength) *
              (0.78 + 0.22 * cos(S.angle)) *
              (1 - ease(0, 0.8, gather));
            trace(ps, tone(col, slate, gather), opacity, (1.22 + 0.39 * net * net) * grain);
          }
        }
      }
      function scatter(d) {
        const p = fit(d.u),
          a = phase * 2 + d.phi;
        const r = 0.75 + 0.27 * sin(PI * d.u);
        return [p[0] + 13 * sin(a), p[1] + r * (46 * d.y + 12 * cos(a)), p[2] + r * (94 * d.z + 25 * sin(a))];
      }

      // A single tilted page, driven by real time so the camera drifts evenly
      // through the arrival, the reading interval and the return to the fit.
      const reading = clock - 15;
      const turn = (0.22 - 0.14 * sin(0.89 * reading + 0.3)) / (1 + 0.26 * wide);
      const lean = 0.25 + 0.1 * cos(0.9 * reading + 0.72);
      const tilt = (-0.069 - 0.052 * sin(0.92 * reading)) / span;
      const ct = cos(turn),
        st = sin(turn),
        cl = cos(lean),
        sl = sin(lean),
        ca = cos(tilt),
        sa = sin(tilt);
      const pageX = W / 2 + 15 + 29 * sin(0.84 * reading - 0.28);
      const pageY = H / 2 - 9 * V * sin(0.96 * reading + 0.15);
      const pageZ = 36 * cos(0.9 * reading + 0.16);
      // The page is not quite flat: two slow waves roll across it, lifting it
      // toward and away from the viewer (WAVE = height in px; the first wave
      // runs along the lines, the second, smaller one runs diagonally).
      const WAVE = 33 + 12 * wide; // a little gentler on phones, where the page fills more of the strip
      // To keep it from looking machine-made, the main wave's height swells and
      // fades across the page, its crests bunch up and spread out, and a third,
      // slower ripple crosses at another angle.
      function lift(x, y) {
        const swell = 0.68 + 0.32 * sin(0.0023 * x - 0.0061 * y + 0.37 * reading + 1.1);
        const bend = 1.05 * sin(0.0033 * x + 0.0047 * y + 0.41 * reading);
        return (
          WAVE *
          (0.78 * swell * sin(0.0088 * x + bend - 1.1 * reading + 0.5) +
            0.38 * sin(0.0045 * x + 0.0121 * y + 0.83 * reading + 1.9) +
            0.26 * sin(-0.0027 * x + 0.0205 * y - 0.62 * reading + 4.1))
        );
      }
      // The whole page is drawn a little smaller to fit the shorter frame,
      // keeping its proportions (PAGE = scale; dots shrink a bit less to stay legible).
      const PAGE = 0.84;
      function onPage(x, y) {
        const w = PAGE * lift(x, y);
        x *= PAGE;
        y *= PAGE;
        const X = x * ct + (y * sl + w * cl) * st,
          Y = y * cl - w * sl,
          Z = pageZ + (y * sl + w * cl) * ct - x * st;
        const scale = 1750 / (1750 - Z);
        return [pageX + scale * (X * ca - Y * sa), pageY + scale * (X * sa + Y * ca), 0, scale * Math.sqrt(PAGE)];
      }
      const page = rise(12.74, 14.61) * (1 - ease(16.1, 17.75, scene));
      if (page) {
        c.save();
        c.font = passageFont;
        c.textAlign = 'center';
        c.fillStyle = navy;
        for (const { word, x, y, opacity } of passage) {
          // Project a local pair of axes for each word to preserve perspective.
          const [px, py] = onPage(x, y),
            right = onPage(x + 1, y),
            down = onPage(x, y + 1);
          c.save();
          c.transform(right[0] - px, right[1] - py, down[0] - px, down[1] - py, px, py);
          c.globalAlpha = page * opacity;
          c.fillText(word, 0, 0);
          c.restore();
        }
        c.restore();
      }
      const particles = [];
      const particleScale = mix(grain, 1, spell * (1 - back));
      function add(p, r, col, opacity, node = 0) {
        const depth = sat(0.5 + p[2] / 505);
        const edge = ease(-4, 40, p[1]) * ease(H + 4, H - 40, p[1]);
        particles.push({
          p,
          r: r * (0.61 + 0.79 * depth) * (node ? 1 : particleScale),
          col,
          a: opacity * (0.32 + 0.81 * depth) * edge,
          node,
        });
      }
      if (net > 0.001) {
        units.forEach((layer, j) =>
          layer.forEach((p, k) => {
            const pulse = activation(j / spans);
            const rad = 6.2 + 3 * rnd(k * 17 + j * 61) + pulse * 2.8 + 1.45 * net;
            const S = strands.find((row) => row.nodes[j] === k);
            const u = j / spans;
            const loc = field(u, S);
            loc[1] += 26 * gather * sin(k * 2.1 + j);
            const bud = ease(0.27 + 0.12 * rnd(12 * j + k), 0.96, opening(u));
            const opacity = bud * (1 - ease(0.01, 0.8, gather));
            add(
              eye(loc),
              rad * (0.35 + 0.65 * bud) * (1 - 0.65 * gather),
              tone(j === spans ? teal : tone(navy, blue, 0.55), gold, pulse), // softer than navy, close to the data points' blue
              opacity,
              1 + pulse,
            );
          }),
        );
      }
      // From the network to the clumps, each point leaves at its own moment and
      // takes its own curved route (through a random waypoint), so the network
      // dissolves into a loose cloud that then settles, rather than splitting evenly.
      function journey(d) {
        const start = 7.4 + 0.25 * d.u + 0.6 * rnd(d.i + 313);
        return ease(start, start + 1.15 + 0.45 * rnd(d.i + 947), t);
      }
      function waypoint(d, from, to) {
        const m = vec(from, to, 0.5);
        return [
          m[0] + 0.5 * clusterGap * (rnd(d.i + 1717) - 0.5) * 2,
          m[1] + 62 * normal(d.i + 2621),
          m[2] + 150 * (rnd(d.i + 3343) - 0.5) * 2,
        ];
      }
      const emerge = ease(11.43, 14.34, clock);
      for (const d of dots) {
        const { u, g, k, mark, S, a, b, phi } = d;
        const swirl = gather ? journey(d) : 0;
        let r = 1.9 + 3.16 * a,
          alpha = 0.55 + 0.42 * b,
          col = b < 0.24 ? teal : blue;
        let p = scatter(d);
        if ((join || comparison) && emerge < 1) {
          const network = opening(u);
          if (network < 1) {
            // Use each observation's initial position to avoid crossing the entire cloud.
            const control = d.y + 0.32 * d.z > 0;
            const delay = 0.47 * u + 0.17 * b;
            const group = ease(0.7 + delay, 2.32 + delay, elapsed);
            const a0 = elapsed * 1.25 + phi;
            const band = [
              (u - 0.5) * run + 13 * sin(a0),
              trend(u, control) + 18 * d.v + 5 * d.y + 8 * cos(a0),
              (u - 0.5) * 128 + 60 * d.z + 24 * sin(a0),
            ];
            p = vec(p, band, group);
            const sweep = 4 * group * (1 - group);
            p[0] += sweep * 20 * cos(a0);
            p[1] += sweep * (13 * sin(7 * u - 1.8 * elapsed) + 8 * sin(a0));
            col = tone(col, control ? teal : copper, group * 0.96);
            r = mix(r, 1.7 + 2.6 * a, group);
            alpha = mix(alpha, 0.5 + 0.38 * b, group);
          }
          const q = u + network * 0.036 * sin(PI * u) * sin(2.53 * t + phi);
          const signal = activation(q);
          const curl = 4 * network * (1 - network);
          // Close the distance to the links first, then ride them as they fan out.
          p = vec(p, field(q, S, network), network * (2 - network));
          p[0] += curl * 14 * sin(phi + network * 2.4);
          p[1] += curl * 14 * cos(phi + network * 2.4);
          p[2] += curl * 26 * sin(phi + network * 3);
          r = mix(r, 1.35 + 1.75 * b + 2.2 * signal, network);
          alpha = mix(alpha, 0.4 + 0.41 * a + 0.33 * signal, network);
          col = tone(col, tone(k % 3 ? blue : teal, gold, signal), network);
          if (gather) {
            const to = place(d),
              via = waypoint(d, p, to),
              s = swirl;
            // A quadratic curve from where the point is, through its waypoint, to its clump.
            p = vec(vec(p, via, s), vec(via, to, s), s);
            r = mix(r, 1.5 + 3.1 * a, swirl);
            alpha = mix(alpha, 0.58 + 0.39 * b, swirl);
            // Unlabeled first, then the colour of the centroid each round assigns.
            let label = slate,
              pop = 0;
            d.labels.forEach((k, round) => {
              const at = assignAt[round] + 0.28 * b;
              label = tone(label, inks[k], rise(at, at + 0.32));
              // A brief swell when a point switches to another centre.
              if (round && k !== d.labels[round - 1]) pop += bell((t - at - 0.16) / 0.17);
            });
            r *= 1 + 0.6 * pop * swirl;
            col = tone(col, tone(label, navy, 0.19 * a), swirl);
          }
        }
        let screen = eye(p);
        if (emerge) {
          const amount = ease(11.43 + 0.45 * u, 13.93 + 0.41 * u, clock);
          const spin = sin(PI * amount);
          // The two main particles at each mark share a continuous circuit.
          // One moves through the front of the stroke while the other returns behind it.
          const { path, length, closed } = mark;
          const elapsed = clock - 14,
            beat = elapsed * 3.65 + mark.phase;
          const orbit = clock * (2.1 + 1.15 * b) + phi;
          let mx = mark.x,
            my = mark.y,
            front = 0,
            drift = 0;
          if (!d.core && !d.inner) {
            const s = closed
              ? length * fract((mark.s - 16 * elapsed) / length)
              : mark.s - mark.travel * sin(beat);
            [mx, my] = onStroke(path, s);
            drift = 1.35 + 8.4 * a * a;
          } else if (!length) {
            front = d.core ? 1 : 0.36;
            drift = d.core ? 0.55 : 1.45;
          } else if (closed) {
            // A second, lighter ring moves through the interior of each round letter.
            const s = length * fract((mark.s + (d.core ? 26 : -19) * elapsed) / length);
            [mx, my] = onStroke(path, s);
            if (d.inner) {
              const depth = 0.53 + 0.1 * sin(orbit);
              mx = mix(mark.center, mx, depth);
              my = mix(24, my, depth);
            }
            front = d.core ? 1 : 0.32;
            drift = 0.3;
          } else {
            // Round each end of the stroke in depth without shifting the letter.
            const span = length + 3;
            const speed = 24 + 2.5 * sin(mark.phase);
            const cycle = fract(
              (mark.lane + (d.inner ? 1 : 0) + (elapsed * speed + 4 * sin(mark.phase)) / span) / 2,
            );
            const distance = span * (1 - abs(2 * cycle - 1));
            const edge = min(distance, span - distance);
            const turn = edge < 3 ? (edge * edge) / 6 : edge - 1.5;
            const s = distance < span / 2 ? turn : length - turn;
            [mx, my] = onStroke(path, s);
            const depth = (cycle < 0.5 ? 1 : -1) * min(1, edge / 3);
            front = 0.61 + 0.39 * depth;
            drift = 0.42 + 0.38 * (1 - depth);
          }
          const glyph = onPage(
            wordZoom * (textScale * mx - textWidth / 2 + drift * cos(orbit)),
            wordZoom * (textScale * my - 19 + drift * sin(orbit)),
          );
          screen = vec(screen, glyph, amount);
          screen[0] += spin * 34 * sin(phi + amount * 3);
          screen[1] += V * spin * 47 * cos(phi + amount * 3);
          col = tone(col, navy, amount); // every word in the same ink
          const stroke = d.core || d.inner;
          const accent = d.accent ? ease(0.65, 1, amount) : 0;
          if (stroke) {
            col = tone(col, '#078786', accent);
          }
          const opacity = stroke ? mix(0.18 + 0.91 * front, 1.02 + 0.34 * front, accent) : 0.17 + 0.37 * b;
          const radius = stroke
            ? mix(1.02 + 0.97 * front + 0.16 * sin(beat + phi), 1.97 + 0.97 * front, accent)
            : 0.77 + 0.69 * b;
          alpha = mix(alpha, opacity, amount);
          r = mix(r, wordZoom * radius * glyph[3], amount);
          // A warm glow sweeps through the sentence from left to right, twice, as if
          // the words were being read off the page: each dot turns yellow, grows a
          // little, then settles back to its own colour. The first pass starts as the
          // first words finish forming; the second reaches the full stop just before
          // the sentence breaks up.
          // SWEEPS = when each pass starts on the clock (seconds); SWEEP_SPAN = how
          // long one pass takes; SWEEP_WIDTH = width of the lit band, as a share of
          // the sentence.
          const SWEEPS = [13.9, 15.4],
            SWEEP_SPAN = 1.6,
            SWEEP_WIDTH = 0.1,
            sweepInk = '#eaa935';
          const lit =
            amount *
            max(
              ...SWEEPS.map((at) => {
                const reach = mix(-0.2, 1.2, sat((clock - at) / SWEEP_SPAN));
                return bell((mark.x / inner - reach) / SWEEP_WIDTH);
              }),
            );
          col = tone(col, sweepInk, 0.92 * lit);
          r *= 1 + 0.45 * lit;
          alpha = mix(alpha, 1, 0.6 * lit);
        }
        if (scene > 16.1) {
          const release = ease(16.1 + 0.66 * u + 0.36 * b, 19.75 + 0.25 * u, scene);
          const curl = sin(PI * release);
          screen = vec(screen, eye(scatter(d)), release);
          screen[0] += curl * 30 * sin(phi + release * 2.2);
          screen[1] += V * curl * 38 * cos(phi + release * 2.2);
          r = mix(r, 1.9 + 3.16 * a, release);
          alpha = mix(alpha, 0.55 + 0.42 * b, release);
          col = tone(col, b < 0.24 ? teal : blue, release);
        }
        if (d.fitU !== undefined) {
          const f = strength(d.fitU);
          if (f > 0) {
            const x = d.fitU,
              angle = 18 * x - 3.4 * beatTime;
            const q = x + 0.017 * sin(10 * x - 2.65 * beatTime) * sin(PI * x) + 0.002 * sin(angle + phi);
            const p = filament(q, phi, 1.3 + 9 * b * b);
            const face = 0.5 + 0.5 * cos(angle + phi);
            screen = vec(screen, eye(p), f);
            r = mix(r, 2.32 + 1.25 * a + 0.65 * face, f);
            alpha = mix(alpha, 0.74 + 0.26 * face, f);
            col = tone(col, tone(copper, gold, 0.55 * face), f);
          }
        }
        add(screen, r, col, alpha);
      }
      particles.sort((a, b) => a.p[2] - b.p[2]);
      for (const { p, r, col, a, node } of particles) {
        if (node) {
          // Network nodes: a plain solid dot, a little larger than the data points,
          // with a thin paper edge to separate it from the links behind. The pulse
          // still brightens it with a soft glow.
          const size = 0.9 * r;
          if (node > 1.02) glow(p, size * 3.4, col, 0.2 * (node - 1) * a);
          dot(p, size + 1.6, paper, 0.8 * a);
          dot(p, size, col, 0.72 * a); // partly see-through, so the nodes sit back with the links
        } else {
          if (r > 4.75) glow(p, r * 2.8, col, 0.11 * a);
          dot(p, r, col, a);
        }
      }
      // Centroids: a ring with a centre point, drawn over the points so they read
      // clearly; navy at first, then the colour of the group each one gathers.
      if (rings.length) {
        const shown = ringIn * (1 - ringOut),
          named = rise(assignAt[0], assignAt[0] + 0.4);
        rings.forEach((m, k) => {
          const ink = tone(navy, inks[k], 0.85 * named);
          trace(m.trail.map((p) => eye(p)), ink, 0.38 * shown, 1.5 * grain);
        });
        rings.forEach((m, k) => {
          const q = eye(m),
            radius = (15 + 6 * wide) * (0.55 + 0.45 * shown),
            col = tone(navy, inks[k], 0.85 * named);
          dot(q, radius + 4.5, paper, 0.7 * shown);
          c.globalAlpha = sat(0.95 * shown);
          c.strokeStyle = col;
          c.lineWidth = 3.4 + wide;
          c.beginPath();
          c.arc(q[0], q[1], radius, 0, tau);
          c.stroke();
          dot(q, 3.6 + wide, col, shown);
        });
      }
      // Fade everything out toward the left and right ends, again by erasing.
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = wash;
      c.fillRect(0, 0, W, H);
      c.globalCompositeOperation = 'source-over';
    }
    return { draw, duration: duration + SLOW + HOLD };
  }

  const panel = document.querySelector('.research');
  const canvas = panel.querySelector('canvas');
  if (!canvas.getContext('2d')) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches,
    visible = true;
  let film,
    frame,
    prior = 0,
    time = 0;

  // Recompose the scene for the available width without resetting its clock.
  function resize() {
    const width = Math.round(Math.max(1440, Math.min(2240, (canvas.clientWidth * 2240) / 696)));
    if (film && canvas.width === width) return;
    canvas.width = width;
    film = research(canvas);
    film.draw(time);
  }

  function tick(now) {
    if (prior) time = (time + Math.min(0.1, (now - prior) / 1000)) % film.duration;
    prior = now;
    film.draw(time);
    frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    prior = 0;
    if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  panel.hidden = false;
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(panel);
  else window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', function () {
    playing = !reduced.matches;
    update();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function ([entry]) {
      visible = entry.isIntersecting;
      update();
      if (visible) reveal();
    }).observe(canvas);
  } else reveal();

  // Like the maps, the divider scrolls a little slower than the page (a gentle
  // parallax), lagging slightly around a resting spot. If the strip is on screen
  // when the page opens (computers), it rests exactly where it opens, whatever the
  // window size, so the first view keeps the spacing set in the stylesheet.
  // Otherwise (phones) it rests at REST, a share of the window height from the top.
  // LAG = how much slower it moves (the maps use 0.15);
  // MAX = the most it drifts, as a share of the strip's height (28px on a computer,
  // less on phones where the strip is shorter), so it never runs into the text.
  const LAG = 0.15,
    MAX = 0.29,
    REST = 0.77;
  function drift() {
    if (reduced.matches) {
      canvas.style.transform = '';
      return;
    }
    const box = panel.getBoundingClientRect();
    const center = box.top + box.height / 2; // on screen, now
    const atTop = center + window.scrollY; // on screen, with the page scrolled to the top
    const rest = atTop < window.innerHeight ? atTop : window.innerHeight * REST;
    const fromRest = center - rest;
    const limit = MAX * box.height;
    const y = Math.max(-limit, Math.min(limit, -fromRest * LAG));
    canvas.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
  }
  window.addEventListener('scroll', drift, { passive: true });
  window.addEventListener('resize', drift);
  reduced.addEventListener('change', drift);
  drift();

  // Fade in once, like the rest of the page: on load it follows the intro
  // (starting about 0.5s in); later, when scrolled to, it fades in right away.
  function reveal() {
    if (panel.classList.contains('is-visible')) return;
    const wait = Math.max(0, 0.5 - performance.now() / 1000);
    panel.style.setProperty('--reveal-delay', wait.toFixed(2) + 's');
    requestAnimationFrame(function () {
      panel.classList.add('is-visible');
    });
  }
  update();
})();
