// Orthographic projection of Three.js geometry. Cache the sphere while only flight lights move.
(() => {
  const el = document.querySelector("#atlas"),
    ctx = el.getContext("2d"),
    V = THREE.Vector3,
    rot = new THREE.Matrix4(),
    pi = Math.PI,
    deg = pi / 180;
  const surface = (a, b) =>
    new V().setFromSphericalCoords(1, (90 - a) * deg, b * deg);
  const land = [],
    grid = [],
    home = surface(31.2, 29.92);
  for (let i = 0; i < coast.length; i += 2)
    land.push(surface(coast[i] / 100, coast[i + 1] / 100));
  for (let a = -75; a < 90; a += 15)
    grid.push(Array.from({ length: 181 }, (_, j) => surface(a, j * 2)));
  for (let b = 0; b < 360; b += 15)
    grid.push(Array.from({ length: 91 }, (_, j) => surface(j * 2 - 90, b)));
  const arcs = [
    [51, -0.1],
    [40, -74],
    [25, 55],
    [19, 73],
    [1, 104],
    [-26, 28],
    [6, 3],
    [59, 30],
    [-23, -46],
  ].map(([a, b], i) => {
    const end = surface(a, b),
      peak = home
        .clone()
        .add(end)
        .normalize()
        .multiplyScalar(1.06 + home.distanceTo(end) * 0.27);
    return new THREE.CatmullRomCurve3([home, peak, end]).getPoints(120);
  });
  let t = 0,
    last = 0,
    visible = true,
    grab = false,
    lon = 17,
    lat = 19,
    x = 17,
    y = 19,
    base,
    dirty = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)"),
    p = new V(),
    R = 266;
  const pin = document.querySelector(".pin"),
    cache = document.createElement("canvas");
  cache.width = cache.height = el.width;
  const draw = cache.getContext("2d"),
    sc = el.width / 760;
  for (const c of [draw, ctx])
    c.setTransform(sc, 0, 0, sc, el.width / 2, el.width / 2);
  function dot(c, x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * pi);
    c.fill();
  }
  function glow(c, x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    dot(c, x, y, r, g);
  }
  function project(v) {
    p.copy(v).applyMatrix4(rot);
    p.x *= R;
    p.y *= -R;
    return p.z > 0 || p.x * p.x + p.y * p.y > R * R + 1;
  }
  function sphere() {
    draw.clearRect(-380, -380, 760, 760);
    rot.makeRotationFromEuler(new THREE.Euler(y * deg, -x * deg, -0.14, "ZXY"));
    const shade = draw.createRadialGradient(-80, -128, 0, 0, 0, R);
    ["#123468", "#081e45", "#040f26", "#081c49", "#1647af", "#69baff"].forEach(
      (c, i) => shade.addColorStop([0, 0.4, 0.78, 0.94, 0.989, 1][i], c),
    );
    draw.shadowColor = "#1265ff";
    draw.shadowBlur = 75;
    dot(draw, 0, 0, R, shade);
    draw.shadowBlur = 0;
    function line(path, color, width) {
      draw.beginPath();
      let active = false;
      for (const v of path) {
        if (project(v)) {
          if (active) draw.lineTo(p.x, p.y);
          else draw.moveTo(p.x, p.y);
          active = true;
        } else active = false;
      }
      draw.strokeStyle = color;
      draw.lineWidth = width;
      draw.stroke();
    }
    grid.forEach((row) => line(row, "#478bff3a", 0.62));
    const palette = [
      "#153870",
      "#194597",
      "#2155b7",
      "#2668da",
      "#3684ff",
      "#50a0ff",
      "#86c5ff",
      "#b4e0ff",
    ];
    for (let i = 0; i < land.length; i++) {
      if (!project(land[i])) continue;
      let k = Math.min(
        7,
        Math.max(
          0,
          Math.round(
            2.45 -
              p.y / 100 -
              p.x / 250 +
              ((i * 233) % 97) / 48 +
              1.2 * (1 - p.z),
          ),
        ),
      );
      dot(draw, p.x, p.y, 0.91 + 0.52 * p.z, palette[k]);
    }
    arcs.forEach((row, i) => {
      line(row, "#1b71ff4a", 3.6);
      line(row, i % 2 ? "#a0dfffbd" : "#70baffd9", 1.1);
      if (project(row[120])) {
        glow(draw, p.x, p.y, 15, "#72cfff");
        dot(draw, p.x, p.y, 2.8, "white");
      }
    });
    pin.hidden = !project(home);
    if (!pin.hidden) {
      glow(draw, p.x, p.y, 35, "#42c2ff");
      dot(draw, p.x, p.y, 7, "#69d9ff");
      dot(draw, p.x, p.y, 4, "white");
      pin.style.left = 50 + p.x / 7.6 + "%";
      pin.style.top = 50 + p.y / 7.6 + "%";
    }
  }
  function render() {
    if (dirty) {
      sphere();
      dirty = false;
    }
    ctx.clearRect(-380, -380, 760, 760);
    ctx.drawImage(cache, -380, -380, 760, 760);
    arcs.forEach((row, i) => {
      if (project(row[Math.floor((t * 23 + i * 37) % 121)])) {
        glow(ctx, p.x, p.y, 11, "#84dfff");
        dot(ctx, p.x, p.y, 2.1, "white");
      }
    });
    if (project(home)) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 15 + 4 * Math.sin(t * 3), 0, pi * 2);
      ctx.strokeStyle = "#7ae8ffb0";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }
  function update(now) {
    if (sceneMode===2 && !document.querySelector("dialog[open]") && visible && !document.hidden && now - last > (grab ? 16 : 42)) {
      if (Math.abs(x - lon) + Math.abs(y - lat) > 0.01) {
        dirty = true;
        x += (lon - x) * 0.4;
        y += (lat - y) * 0.4;
      }
      if (!paused || dirty) {
        if (!paused) t += Math.min(70, now - last) / 1000;
        render();
      }
      last = now;
    }
    requestAnimationFrame(update);
  }
  el.onpointerdown = (e) => {
    grab = true;
    base = [e.clientX, e.clientY, lon, lat];
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove = (e) => {
    if (grab) {
      lon = base[2] - ((e.clientX - base[0]) * 270) / el.clientWidth;
      lat = Math.max(
        -65,
        Math.min(70, base[3] + ((e.clientY - base[1]) * 200) / el.clientHeight),
      );
    }
  };
  el.onlostpointercapture = () => (grab = false);
  function reset() {
    lon = 17;
    lat = 19;
    x = (((x % 360) + 540) % 360) - 180;
    dirty = true;
  }
  el.addEventListener("resetart",reset);
  el.onkeydown = (e) => {
    if (e.key === "Home") {
      reset();
      e.preventDefault();
    }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      lon += e.key === "ArrowRight" ? 15 : -15;
    }
  };
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(el);
  requestAnimationFrame(update);
})();
