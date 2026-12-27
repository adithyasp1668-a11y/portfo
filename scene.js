(() => {
  const c = document.querySelector("canvas"),
    g = c.getContext("2d"),
    cursor = document.querySelector("#cursor"),
    { sin, cos, PI } = Math,
    T = 2 * PI;
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  let w,
    h,
    s,
    X,
    Y,
    a = 0,
    b = 0,
    drag = false,
    last = 0,
    visible = true,
    frame = 0,
    t = 0,
    back;
  function request() {
    if (visible && !frame && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function resize() {
    w = c.clientWidth;
    h = c.clientHeight;
    if (!w || !h) return;
    let d = Math.min(devicePixelRatio, 1.75);
    c.width = Math.round(w * d);
    c.height = Math.round(h * d);
    g.setTransform(d, 0, 0, d, 0, 0);
    X = w * 0.5;
    Y = h * 0.48;
    s = Math.min(w * 0.111, h * 0.099);
    // Draw the stationary scale and particles once per canvas size.
    back = document.createElement("canvas");
    back.width = c.width;
    back.height = c.height;
    const ctx = back.getContext("2d");
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.translate(X, Y);
    for (let i = 0; i < (w * h) / 1650; i++) {
      const r = Math.random() ** 4 * 1.7 + 0.4;
      ctx.fillStyle = "rgba(255,135,63," + (Math.random() * 0.55 + 0.08) + ")";
      ctx.fillRect(Math.random() * w - X, Math.random() * h - Y, r, r);
    }
    const radius = s * 4.13;
    ctx.strokeStyle = "#ff904431";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, T);
    ctx.stroke();
    for (let i = 0; i < 144; i++) {
      ctx.rotate(T / 144);
      ctx.fillStyle = i % 12 ? "#ff995555" : "#ffa764bd";
      ctx.fillRect(radius + 4, 0, i % 12 ? 3 : 9, 1);
    }
    for (let x of [-1, 1])
      for (let y of [-1, 1]) {
        let u = x * radius * 0.86,
          v = y * radius * 0.86;
        ctx.fillStyle = "#ff984377";
        ctx.fillRect(u - 5, v, 11, 1);
        ctx.fillRect(u, v - 5, 1, 11);
      }
    request();
  }
  onpointermove = (e) => {
    if (e.pointerType === "mouse") {
      cursor.style.cssText = "display:block;left:" + e.clientX + "px;top:" + e.clientY + "px";
      cursor.classList.toggle("big", !!e.target.closest("a,button"));
    }
    if (drag) {
      a += e.movementX * 0.009;
      b += e.movementY * 0.009;
    }
  };
  document.onmouseleave = () => (cursor.style.display = "none");
  c.onpointerdown = (e) => {
    drag = true;
    c.setPointerCapture(e.pointerId);
  };
  c.onlostpointercapture = () => (drag = false);
  function point(t) {
    let r = 2.1 + 0.94 * cos(3 * t);
    return [r * cos(2 * t), r * sin(2 * t), 1.22 * sin(3 * t)];
  }
  c.addEventListener("pointermove", () => {
    if (drag) request();
  });
  c.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    a += e.key === "ArrowRight" ? 0.12 : e.key === "ArrowLeft" ? -0.12 : 0;
    b += e.key === "ArrowDown" ? 0.12 : e.key === "ArrowUp" ? -0.12 : 0;
    request();
  });
  // Sweep a twisted tube around the original trefoil. Each row shares a local normal.
  const count = 264,
    strands = 48,
    mesh = [];
  for (let i = 0; i < count; i++) {
    const theta = (i * T) / count,
      [x, y, z] = point(theta);
    let [u, v, k] = point(theta + 0.001);
    u -= x;
    v -= y;
    k -= z;
    const l = Math.hypot(u, v, k),
      m = Math.hypot(u, v);
    const row = [];
    for (let j = 0; j < strands; j++) {
      const f = (j * T) / strands + theta * 4,
        r = 0.81 + 0.06 * cos(f * 6 - theta * 9),
        p = r * cos(f),
        q = r * sin(f);
      row.push([
        x - (p * v) / m - (q * k * u) / m / l,
        y + (p * u) / m - (q * k * v) / m / l,
        z + (q * m) / l,
        0,
        0,
        0,
      ]);
    }
    mesh.push({ row, x, y, z, i, depth: 0 });
  }
  const order = mesh.slice();
  const colors = Array.from(
    { length: 101 },
    (_, i) => "hsl(" + (14 + i * 0.14) + " 100% " + (12 + i * 0.77) + "%)",
  );
  function draw(time) {
    frame = 0;
    if (!visible || document.hidden || !back) return;
    if (!reduced.matches) {
      request();
      if (time - last < 32) return;
      t += Math.min(time - last, 60) * 0.00012;
    }
    last = time;
    const A = a + 0.32 + 0.55 * sin(t),
      B = b + 0.35 * cos(t * 0.83),
      C = -0.52 + t * 0.22;
    const ca = cos(A),
      sa = sin(A),
      cb = cos(B),
      sb = sin(B);
    g.clearRect(0, 0, w, h);
    g.drawImage(back, 0, 0, w, h);
    g.save();
    g.translate(X, Y);
    g.rotate(C);
    for (const ring of mesh) {
      ring.depth = ring.y * sb + (ring.z * ca + ring.x * sa) * cb;
      for (const p of ring.row) {
        const u = p[0] * ca - p[2] * sa,
          v = p[2] * ca + p[0] * sa,
          k = p[1] * sb + v * cb,
          d = (s * 16) / (16 - k);
        p[3] = u * d;
        p[4] = (p[1] * cb - v * sb) * d;
        p[5] = k;
      }
    }
    order.sort((r, n) => r.depth - n.depth);
    g.lineCap = "round";
    for (const { row, i, depth } of order) {
      const next = mesh[(i + 1) % count].row;
      // Occlude the rear strands before drawing the front surface.
      g.beginPath();
      for (const p of row) g.lineTo(p[3], p[4]);
      g.closePath();
      g.fillStyle = "#230e04";
      g.fill();
      for (let j = 0; j < strands; j++) {
        const p = row[j],
          q = next[j],
          f = (p[5] - depth) / 0.81;
        if (f < -0.13) continue;
        const value = 37 + f * 25 + depth * 12 + sin(j * 0.8) * 13 + cos(i * 0.105 + j * 0.22) * 13;
        g.strokeStyle = colors[Math.max(0, Math.min(100, Math.round(value)))];
        g.lineWidth = j % 6 === 0 ? 1.75 : 0.92;
        g.beginPath();
        g.moveTo(p[3], p[4]);
        g.lineTo(q[3], q[4]);
        g.stroke();
        if (i % 7 === 0) {
          const side = row[(j + 1) % strands];
          g.strokeStyle = "#ff762155";
          g.lineWidth = 0.6;
          g.beginPath();
          g.moveTo(p[3], p[4]);
          g.lineTo(side[3], side[4]);
          g.stroke();
          if (j % 6 === 0) {
            g.fillStyle = "#fff3dc";
            g.fillRect(p[3] - 1, p[4] - 1, 2, 2);
          }
        }
      }
    }
    g.restore();
  }
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    request();
  }).observe(c);
  new ResizeObserver(resize).observe(c);
  reduced.addEventListener("change", request);
  document.addEventListener("visibilitychange", request);
  resize();
})();
