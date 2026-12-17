// Procedural picture-book art. Every scene is drawn twice from the same code;
// `side` 1 applies that scene's seven small lies, side 0 is the honest twin.
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fillStyle = fill; c.fill(); }
function tri(c, a, b, d, e, f, g, fill) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.lineTo(f, g); c.closePath(); c.fillStyle = fill; c.fill(); }
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function line(c, a, b, d, e, stroke, w = 3) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = "round"; c.stroke(); }
function grad(c, x, y, h, stops) { const g = c.createLinearGradient(x, y, x, y + h); for (const [o, col] of stops) g.addColorStop(o, col); return g; }
// Deterministic speckle so both twins share identical texture.
function speckle(c, x, y, w, h, seed, n, col, alpha) {
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  c.save(); c.globalAlpha = alpha; c.fillStyle = col;
  for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x + rnd() * w, y + rnd() * h, 1 + rnd() * 2.2, 0, 7); c.fill(); }
  c.restore();
}
function cloud(c, x, y, s, col) { ell(c, x, y, 42 * s, 15 * s, col); ell(c, x - 28 * s, y + 5 * s, 28 * s, 11 * s, col); ell(c, x + 30 * s, y + 5 * s, 30 * s, 12 * s, col); }
function pine(c, x, y, s, col) {
  rect(c, x - 4 * s, y, 8 * s, 26 * s, "#5b3a29");
  tri(c, x - 34 * s, y + 4 * s, x + 34 * s, y + 4 * s, x, y - 58 * s, col);
  tri(c, x - 26 * s, y - 26 * s, x + 26 * s, y - 26 * s, x, y - 84 * s, col);
  tri(c, x - 17 * s, y - 52 * s, x + 17 * s, y - 52 * s, x, y - 104 * s, col);
}
function star(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r; const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.closePath(); c.fillStyle = fill; c.fill();
}
function lantern(c, x, y, col, s = 1) {
  line(c, x, y - 34 * s, x, y - 14 * s, "#2b2135", 2);
  ell(c, x, y, 15 * s, 19 * s, col); ell(c, x - 5 * s, y - 5 * s, 5 * s, 9 * s, "rgba(255,255,255,.45)");
  rect(c, x - 7 * s, y - 21 * s, 14 * s, 5 * s, "#2b2135"); rect(c, x - 7 * s, y + 16 * s, 14 * s, 5 * s, "#2b2135");
  line(c, x, y + 21 * s, x, y + 30 * s, "#e8b64c", 3);
}
function gull(c, x, y, s, col = "#33415c") {
  c.beginPath(); c.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95); c.strokeStyle = col; c.lineWidth = 3 * s; c.stroke();
  c.beginPath(); c.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
function cat(c, x, y, col = "#2e2a3a") {
  ell(c, x, y, 22, 13, col); circ(c, x + 20, y - 10, 11, col);
  tri(c, x + 12, y - 18, x + 17, y - 30, x + 21, y - 17, col); tri(c, x + 22, y - 19, x + 29, y - 29, x + 30, y - 15, col);
  c.beginPath(); c.arc(x - 24, y - 8, 14, Math.PI * 0.4, Math.PI * 1.5); c.strokeStyle = col; c.lineWidth = 6; c.stroke();
  circ(c, x + 24, y - 11, 2, "#ffd166");
}
function dog(c, x, y) {
  ell(c, x, y, 26, 15, "#b07a45"); circ(c, x + 27, y - 12, 13, "#c08a52");
  ell(c, x + 20, y - 18, 6, 12, "#7c4f2a"); circ(c, x + 31, y - 14, 2.2, "#241a12"); circ(c, x + 40, y - 8, 3, "#241a12");
  rect(c, x - 18, y + 10, 7, 16, "#9a683a"); rect(c, x + 12, y + 10, 7, 16, "#9a683a");
  line(c, x - 25, y - 4, x - 40, y - 18, "#b07a45", 6); rect(c, x + 14, y - 8, 16, 6, "#c0392b");
}

function drawHarbor(c, x, y, w, h, side) {
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  rect(c, x, y, w, h, grad(c, x, y, h, [[0, "#8ec9e8"], [0.45, "#f6d9a8"], [0.62, "#f9b98a"], [1, "#2e7d9b"]]));
  circ(c, X(0.30), Y(0.34), 34, "#fff3c4"); circ(c, X(0.30), Y(0.34), 46, "rgba(255,220,150,.35)");
  cloud(c, X(0.16), Y(0.14), 0.9, "rgba(255,250,240,.92)"); cloud(c, X(0.62), Y(0.10), 0.7, "rgba(255,246,230,.85)");
  gull(c, X(0.42), Y(0.16), 1); gull(c, X(0.70), Y(0.22), 0.8);
  if (side) gull(c, X(0.55), Y(0.17), 1.05, "#22304a");            // diff 3: extra gull
  // headland + cottages
  c.beginPath(); c.moveTo(x, Y(0.58)); c.quadraticCurveTo(X(0.22), Y(0.40), X(0.42), Y(0.58)); c.lineTo(x, Y(0.58)); c.fillStyle = "#5d8a6a"; c.fill();
  for (const [u, col, roof] of [[0.07, "#fff1d6", "#c65d3b"], [0.17, "#ffe3c2", "#a34a52"], [0.27, "#fdf6e3", "#c65d3b"]]) {
    rect(c, X(u), Y(0.46), 44, 40, col); tri(c, X(u) - 5, Y(0.46), X(u) + 49, Y(0.46), X(u) + 22, Y(0.46) - 26, roof);
    rect(c, X(u) + 8, Y(0.50), 11, 13, "#7fb3c8"); rect(c, X(u) + 26, Y(0.50), 11, 13, "#7fb3c8");
  }
  if (side) { ell(c, X(0.07) + 13, Y(0.50) + 7, 17, 15, "rgba(255,209,102,.45)"); rect(c, X(0.07) + 6, Y(0.50) - 2, 15, 17, "#ffd166"); } // diff 4: lit window (at .12,.48)
  // lighthouse
  const lx = X(0.82);
  tri(c, lx - 26, Y(0.58), lx + 26, Y(0.58), lx + 15, Y(0.20), "#fdf8ee");
  c.save(); c.beginPath(); c.moveTo(lx - 26, Y(0.58)); c.lineTo(lx + 26, Y(0.58)); c.lineTo(lx + 15, Y(0.20)); c.lineTo(lx - 15, Y(0.20)); c.closePath(); c.clip();
  rect(c, lx - 30, Y(0.26), 60, 22, "#d94f3d");
  if (!side) rect(c, lx - 30, Y(0.40), 60, 22, "#d94f3d");        // diff 1: stripe gone on right
  rect(c, lx - 30, Y(0.52), 60, 20, "#d94f3d"); c.restore();
  rect(c, lx - 17, Y(0.155), 34, 24, "#33415c"); circ(c, lx, Y(0.167), 8, "#ffe9a3");
  tri(c, lx - 22, Y(0.155), lx + 22, Y(0.155), lx, Y(0.155) - 24, "#22304a");
  line(c, lx, Y(0.155) - 24, lx, Y(0.155) - 46, "#22304a", 3);
  tri(c, lx, Y(0.155) - 46, lx, Y(0.155) - 30, lx + 26, Y(0.155) - 38, side ? "#1a9e8f" : "#e2543e"); // diff 5 flag
  ell(c, lx, Y(0.60), 52, 12, "#8a7a68");
  // sea + reflections
  rect(c, x, Y(0.58), w, h * 0.42, grad(c, x, Y(0.58), h * 0.42, [[0, "#3d9db8"], [1, "#1d5f7a"]]));
  speckle(c, x, Y(0.60), w, h * 0.36, 12345, 90, "#ffffff", 0.35);
  for (let i = 0; i < 7; i++) rect(c, X(0.30) - 26 + (i % 3) * 14, Y(0.62) + i * 22, 40 - i * 3, 4, "rgba(255,220,150,.55)");
  // boats
  const boat = (u, v, s, sail) => {
    line(c, X(u), Y(v) - 78 * s, X(u), Y(v), "#5b3a29", 4 * s);
    tri(c, X(u) + 4 * s, Y(v) - 74 * s, X(u) + 4 * s, Y(v) - 8 * s, X(u) + 48 * s, Y(v) - 8 * s, sail);
    tri(c, X(u) - 4 * s, Y(v) - 66 * s, X(u) - 4 * s, Y(v) - 8 * s, X(u) - 34 * s, Y(v) - 8 * s, "#fdf6e3");
    c.beginPath(); c.moveTo(X(u) - 52 * s, Y(v)); c.lineTo(X(u) + 56 * s, Y(v)); c.lineTo(X(u) + 38 * s, Y(v) + 20 * s); c.lineTo(X(u) - 36 * s, Y(v) + 20 * s); c.closePath(); c.fillStyle = "#8a4b2f"; c.fill();
  };
  boat(0.30, 0.72, 1, side ? "#7b5ea7" : "#e2543e");               // diff 2: sail colour
  boat(0.58, 0.66, 0.62, "#fdf6e3");
  // buoy + dock crates
  circ(c, X(0.45), Y(0.84), 13, side ? "#1a9e8f" : "#e2543e"); rect(c, X(0.45) - 13, Y(0.84) - 4, 26, 7, "#fdf6e3"); // diff 7
  rect(c, x, Y(0.92), w, h * 0.08, "#7a5a3e");
  for (let i = 0; i < 12; i++) line(c, x + i * (w / 11), Y(0.92), x + i * (w / 11), y + h, "#65492f", 3);
  rect(c, X(0.64), Y(0.80), 46, 42, "#b98a56"); rect(c, X(0.64), Y(0.80), 46, 8, "#9a6f42"); line(c, X(0.64), Y(0.80), X(0.64) + 46, Y(0.80) + 42, "#9a6f42", 4);
  if (side) star(c, X(0.68), Y(0.86), 13, "#ffe9a3");              // diff 6: chalk star
  rect(c, X(0.76), Y(0.84), 38, 34, "#a87c4e"); circ(c, X(0.90), Y(0.88), 17, "#c65d3b"); rect(c, X(0.90) - 17, Y(0.88) - 3, 34, 6, "#8a4b2f");
  speckle(c, x, y, w, h * 0.5, 777, 40, "#ffffff", 0.18);
}

function drawMarket(c, x, y, w, h, side) {
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  rect(c, x, y, w, h, grad(c, x, y, h, [[0, "#1d2340"], [0.55, "#3a2c55"], [1, "#241a33"]]));
  speckle(c, x, y, w, h * 0.5, 4242, 110, "#ffffff", 0.8);
  circ(c, X(0.88), Y(0.14), 26, "#f6ead0");
  if (side) circ(c, X(0.88) + 14, Y(0.14) - 8, 22, "#232a4a");     // diff 5: bitten moon
  // rooftops
  for (const [u, ww, hh, col] of [[0.0, 0.24, 0.34, "#2c2444"], [0.26, 0.30, 0.28, "#332a4e"], [0.58, 0.26, 0.36, "#2c2444"], [0.86, 0.18, 0.30, "#372e52"]]) {
    rect(c, X(u), Y(0.62 - hh), w * ww, h * hh, col);
    tri(c, X(u) - 6, Y(0.62 - hh), X(u + ww) + 6, Y(0.62 - hh), X(u + ww / 2), Y(0.62 - hh) - 30, "#1c1730");
    for (let i = 0; i < 3; i++) rect(c, X(u) + 18 + i * 44, Y(0.62 - hh) + 26 + (i % 2) * 34, 16, 20, i === 1 ? "#ffd166" : "#574a7a");
  }
  // bunting
  c.beginPath(); c.moveTo(x, Y(0.08)); c.quadraticCurveTo(X(0.5), Y(0.24), x + w, Y(0.08)); c.strokeStyle = "#e8dcc0"; c.lineWidth = 2; c.stroke();
  const flagCols = ["#e2543e", "#f2b33d", "#1a9e8f", "#7b5ea7", "#e87ea1", "#4d96ff"];
  for (let i = 0; i < 11; i++) {
    if (side && i === 6) continue;                                 // diff 7: missing flag (~.55,.15)
    const u = 0.05 + i * 0.09, v = 0.085 + Math.sin(u * Math.PI) * 0.075;
    tri(c, X(u), Y(v), X(u) + 26, Y(v) + 3, X(u) + 13, Y(v) + 30, flagCols[i % 6]);
  }
  lantern(c, X(0.18), Y(0.22), side ? "#ff7eb6" : "#ffb347", 1.15); // diff 1
  lantern(c, X(0.38), Y(0.18), "#ff6b5e"); lantern(c, X(0.68), Y(0.20), "#ffd166", 1.1); lantern(c, X(0.94), Y(0.30), "#7ee0c3", 0.9);
  // stalls
  const stall = (u, awn, goods) => {
    rect(c, X(u), Y(0.58), 170, 130, "#4a3350");
    for (let i = 0; i < 6; i++) tri(c, X(u) - 8 + i * 31, Y(0.58), X(u) + 23 + i * 31, Y(0.58), X(u) + 7 + i * 31, Y(0.58) - 44, i % 2 ? "#fdf0d8" : awn);
    rect(c, X(u) - 8, Y(0.58), 186, 10, awn);
    rect(c, X(u) + 8, Y(0.74), 154, 12, "#7a5a3e");
    goods(X(u), Y(0.74));
  };
  stall(0.06, "#c65d3b", (sx, sy) => { for (let i = 0; i < 5; i++) { circ(c, sx + 24 + i * 30, sy - 12, 13, ["#e2543e", "#f2b33d", "#7fb069", "#e87ea1", "#f6ead0"][i]); } });
  stall(0.38, "#1a7d74", (sx, sy) => { for (let i = 0; i < 4; i++) { rr(c, sx + 18 + i * 38, sy - 38, 26, 38, 6); c.fillStyle = ["#7b5ea7", "#e2543e", "#f2b33d", "#4d96ff"][i]; c.fill(); } });
  if (side) rect(c, X(0.38) - 8, Y(0.58) - 16, 186, 9, "#f2b33d"); // diff 3: gold awning stripe (~.45,.35 -> drawn at awning top)
  stall(0.70, "#7b5ea7", (sx, sy) => { for (let i = 0; i < 5; i++) star(c, sx + 24 + i * 30, sy - 16, 12, "#ffd166"); });
  // sign
  rect(c, X(0.30) - 26, Y(0.55) - 26, 52, 52, "#2c2444"); rr(c, X(0.30) - 26, Y(0.55) - 26, 52, 52, 8); c.strokeStyle = "#f2b33d"; c.lineWidth = 3; c.stroke();
  if (side) { circ(c, X(0.30), Y(0.55), 14, "#ffe9a3"); circ(c, X(0.30) + 7, Y(0.55) - 4, 12, "#2c2444"); }
  else star(c, X(0.30), Y(0.55), 16, "#ffe9a3");                    // diff 6
  // spice jars table
  rect(c, X(0.52), Y(0.80), 150, 12, "#7a5a3e"); rect(c, X(0.54), Y(0.80), 10, 52, "#5b3a29"); rect(c, X(0.72), Y(0.80), 10, 52, "#5b3a29");
  const jars = side ? 3 : 4;                                        // diff 4: one jar gone (~.62,.68)
  for (let i = 0; i < jars; i++) { rr(c, X(0.54) + i * 36, Y(0.68), 28, 44, 7); c.fillStyle = ["#e2543e", "#f2b33d", "#7fb069", "#e87ea1"][i]; c.fill(); rect(c, X(0.54) + i * 36, Y(0.68) - 7, 28, 8, "#2b2135"); }
  // ground, puddles, baskets, cat
  rect(c, x, Y(0.92), w, h * 0.08, "#1c1730"); ell(c, X(0.30), Y(0.95), 80, 9, "rgba(140,170,255,.35)"); ell(c, X(0.74), Y(0.96), 64, 8, "rgba(255,190,120,.30)");
  for (const u of [0.66, 0.86]) { tri(c, X(u), Y(0.92), X(u) + 52, Y(0.92), X(u) + 42, Y(0.82), "#b98a56"); tri(c, X(u), Y(0.92), X(u) + 10, Y(0.82), X(u) + 42, Y(0.82), "#a87c4e"); }
  if (side) cat(c, X(0.78), Y(0.82), "#5d4a7a");                               // diff 2
  else { circ(c, X(0.78), Y(0.84), 16, "#e87ea1"); circ(c, X(0.78) + 20, Y(0.86), 12, "#f2b33d"); }
}

function drawObservatory(c, x, y, w, h, side) {
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  rect(c, x, y, w, h, grad(c, x, y, h, [[0, "#16264d"], [0.5, "#2c4a7c"], [0.75, "#7a6a9e"], [1, "#2e4a3a"]]));
  speckle(c, x, y, w, h * 0.55, 999, 140, "#ffffff", 0.9);
  circ(c, X(0.12), Y(0.16), 22, "#e8a2b8"); ell(c, X(0.12) - 7, Y(0.16) - 6, 7, 5, "rgba(255,255,255,.5)");
  if (side) { c.beginPath(); c.ellipse(X(0.12), Y(0.16), 40, 11, -0.35, 0, 7); c.strokeStyle = "#ffd166"; c.lineWidth = 5; c.stroke(); } // diff 7 ring
  circ(c, X(0.90), Y(0.12), 20, "#f6ead0"); circ(c, X(0.90) + 9, Y(0.12) - 5, 17, "#1b2c55");
  if (side) { star(c, X(0.85), Y(0.18), 10, "#ffe9a3"); star(c, X(0.85) + 30, Y(0.18) + 22, 8, "#ffe9a3"); star(c, X(0.85) - 28, Y(0.18) + 24, 8, "#ffe9a3"); } // diff 4
  else { star(c, X(0.85), Y(0.18), 7, "#cdd8f2"); }
  // hills + pines
  c.beginPath(); c.moveTo(x, Y(0.72)); c.quadraticCurveTo(X(0.3), Y(0.52), X(0.62), Y(0.70)); c.quadraticCurveTo(X(0.85), Y(0.60), x + w, Y(0.72)); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.fillStyle = "#33523f"; c.fill();
  pine(c, X(0.08), Y(0.66), 1.1, "#22402f"); pine(c, X(0.20), Y(0.62), 1.35, "#1d3829"); pine(c, X(0.92), Y(0.68), 1.2, "#22402f"); pine(c, X(0.80), Y(0.64), 0.9, "#2a4a36");
  if (side) { // diff 2 owl in pine (~.20,.30)
    ell(c, X(0.20), Y(0.35), 13, 17, "#8a6a4a"); circ(c, X(0.20) - 5, Y(0.35) - 6, 5, "#fdf6e3"); circ(c, X(0.20) + 5, Y(0.35) - 6, 5, "#fdf6e3");
    circ(c, X(0.20) - 5, Y(0.35) - 6, 2.2, "#241a12"); circ(c, X(0.20) + 5, Y(0.35) - 6, 2.2, "#241a12"); tri(c, X(0.20) - 3, Y(0.35), X(0.20) + 3, Y(0.35), X(0.20), Y(0.35) + 5, "#f2b33d");
  }
  // observatory building + dome
  rect(c, X(0.36), Y(0.48), 150, 120, "#e8dcc8"); rect(c, X(0.36), Y(0.48), 150, 14, "#c9b896");
  c.beginPath(); c.arc(X(0.48), Y(0.48), 74, Math.PI, 0); c.fillStyle = "#8fa8c8"; c.fill();
  c.beginPath(); c.arc(X(0.48), Y(0.48), 74, Math.PI, 0); c.strokeStyle = "#6d87ab"; c.lineWidth = 4; c.stroke();
  rect(c, X(0.48) - 12, Y(0.48) - 78, 24, 60, "#5d789c");
  circ(c, X(0.48), Y(0.28), 13, side ? "#ffd166" : "#3a4a66"); rr(c, X(0.48) - 13, Y(0.28) - 13, 26, 26, 13); c.strokeStyle = "#e8dcc8"; c.lineWidth = 3; c.stroke(); // diff 5
  rect(c, X(0.40), Y(0.58), 26, 38, "#7fb3c8"); rect(c, X(0.54), Y(0.58), 26, 38, "#ffd166");
  rr(c, X(0.465), Y(0.62), 34, 58, 14); c.fillStyle = "#6b4a35"; c.fill(); circ(c, X(0.465) + 26, Y(0.62) + 30, 3, "#ffd166");
  lantern(c, X(0.34), Y(0.56), "#ffb347", 0.8); lantern(c, X(0.63), Y(0.56), "#ffb347", 0.8);
  // telescope
  const tx = X(0.62), ty = Y(0.42);
  line(c, tx, ty + 40, tx - 30, ty + 96, "#3a3a4a", 6); line(c, tx, ty + 40, tx + 30, ty + 96, "#3a3a4a", 6); line(c, tx, ty + 40, tx, ty + 96, "#3a3a4a", 6);
  c.save(); c.translate(tx, ty); c.rotate(-0.62);
  rr(c, -14, -16, 118, 32, 14); c.fillStyle = side ? "#d9a441" : "#7b5ea7"; c.fill();  // diff 1 brass
  rect(c, 78, -19, 16, 38, side ? "#a87c2a" : "#5d4785"); circ(c, 104, 0, 11, "#bfe3f2"); rect(c, -30, -7, 18, 14, "#3a3a4a");
  c.restore();
  // garden path, flowers, bench
  c.beginPath(); c.moveTo(X(0.44), y + h); c.quadraticCurveTo(X(0.48), Y(0.82), X(0.48), Y(0.74)); c.lineTo(X(0.55), Y(0.74)); c.quadraticCurveTo(X(0.56), Y(0.84), X(0.62), y + h); c.fillStyle = "#c9b896"; c.fill();
  const cols = side ? ["#4d96ff", "#7ee0c3", "#4d96ff", "#b8a2e8"] : ["#e87ea1", "#f2b33d", "#e2543e", "#fdf6e3"]; // diff 3
  for (let i = 0; i < 26; i++) { const u = 0.06 + (i % 9) * 0.055 + (i > 17 ? 0.42 : 0), v = 0.80 + Math.floor(i / 9) * 0.07; line(c, X(u), Y(v) + 14, X(u), Y(v), "#3f7a4d", 3); circ(c, X(u), Y(v), 7, cols[i % 4]); circ(c, X(u), Y(v), 2.6, "#fff3c4"); }
  rect(c, X(0.64), Y(0.78), 92, 10, "#7a5a3e"); rect(c, X(0.64), Y(0.78) - 26, 92, 8, "#8a6a48");
  rect(c, X(0.655), Y(0.78), 8, 34, "#5b3a29"); rect(c, X(0.64) + 76, Y(0.78), 8, 34, "#5b3a29");
  if (side) { rr(c, X(0.70) - 16, Y(0.78) - 16, 34, 14, 3); c.fillStyle = "#c0392b"; c.fill(); rect(c, X(0.70) - 16, Y(0.78) - 16, 6, 14, "#f6ead0"); } // diff 6 book
  else circ(c, X(0.70), Y(0.78) - 9, 8, "#e87ea1");
  speckle(c, x, Y(0.74), w, h * 0.24, 31337, 60, "#b8e6c3", 0.25);
}

function drawBakery(c, x, y, w, h, side) {
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  rect(c, x, y, w, h, grad(c, x, y, h, [[0, "#a8d8f0"], [0.5, "#fdeecb"], [1, "#e8d8b8"]]));
  circ(c, X(0.08), Y(0.12), 28, "#fff3c4"); cloud(c, X(0.42), Y(0.10), 0.8, "rgba(255,255,255,.9)"); cloud(c, X(0.78), Y(0.08), 0.65, "rgba(255,255,255,.85)");
  gull(c, X(0.60), Y(0.16), 0.8, "#5d789c");
  // buildings
  rect(c, X(0.02), Y(0.30), 190, 250, "#f6d8b8"); rect(c, X(0.38), Y(0.24), 170, 280, "#e8c8d8"); rect(c, X(0.70), Y(0.28), 170, 260, "#c8dcc8");
  tri(c, X(0.02) - 8, Y(0.30), X(0.02) + 198, Y(0.30), X(0.02) + 95, Y(0.30) - 52, "#a34a52");
  tri(c, X(0.38) - 8, Y(0.24), X(0.38) + 178, Y(0.24), X(0.38) + 85, Y(0.24) - 46, "#6d87ab");
  tri(c, X(0.70) - 8, Y(0.28), X(0.70) + 178, Y(0.28), X(0.70) + 85, Y(0.28) - 48, "#7a9e7e");
  for (const bx of [0.06, 0.42, 0.74]) for (let i = 0; i < 3; i++) { rect(c, X(bx) + i * 52, Y(0.34), 34, 44, "#bfe3f2"); rect(c, X(bx) + i * 52, Y(0.34), 34, 8, "#ffffff"); }
  // chimney smoke
  rect(c, X(0.30), Y(0.20), 26, 44, "#b07a68");
  const dir = side ? -1 : 1;                                        // diff 5 curl direction
  for (let i = 0; i < 4; i++) ell(c, X(0.30) + 13 + dir * i * 17, Y(0.16) - i * 16, 13 + i * 5, 9 + i * 3, "rgba(255,255,255,.85)");
  // clock tower window
  circ(c, X(0.82), Y(0.24), 30, "#fdf6e3"); circ(c, X(0.82), Y(0.24), 30, "rgba(0,0,0,0)");
  c.beginPath(); c.arc(X(0.82), Y(0.24), 30, 0, 7); c.strokeStyle = "#5b4a35"; c.lineWidth = 5; c.stroke();
  line(c, X(0.82), Y(0.24), X(0.82), Y(0.24) - 20, "#33415c", 4);
  const ha = side ? -0.5 : 2.2;                                     // diff 3 hour hand
  line(c, X(0.82), Y(0.24), X(0.82) + Math.cos(ha) * 15, Y(0.24) + Math.sin(ha) * 15, "#33415c", 5);
  circ(c, X(0.82), Y(0.24), 4, "#c0392b");
  // bakery awning + window cake
  for (let i = 0; i < 6; i++) tri(c, X(0.04) + i * 32, Y(0.52), X(0.04) + 32 + i * 32, Y(0.52), X(0.04) + 16 + i * 32, Y(0.52) - 40, i % 2 ? "#fdf0d8" : "#e87ea1");
  if (!side) for (let i = 0; i < 6; i++) circ(c, X(0.04) + 16 + i * 32, Y(0.52) - 16, 4, "#ffffff"); // diff 2 dots
  rect(c, X(0.06), Y(0.54), 150, 92, "#fff8ec"); rr(c, X(0.06), Y(0.54), 150, 92, 8); c.strokeStyle = "#a34a52"; c.lineWidth = 5; c.stroke();
  const tiers = side ? 3 : 2;                                       // diff 6 cake tiers (~.18,.62)
  for (let i = 0; i < tiers; i++) { const tw = 76 - i * 18; rr(c, X(0.18) - tw / 2, Y(0.70) - (i + 1) * 24, tw, 24, 6); c.fillStyle = ["#f0a8c0", "#e8b64c", "#e87ea1"][i]; c.fill(); c.strokeStyle = "#a34a52"; c.lineWidth = 2; c.stroke(); }
  circ(c, X(0.18), Y(0.70) - tiers * 24 - 6, 7, "#c0392b");
  star(c, X(0.10), Y(0.58), 9, "#f2b33d"); star(c, X(0.27), Y(0.58), 9, "#f2b33d");
  // tram
  const ty = Y(0.62);
  rr(c, X(0.36), ty - 78, 240, 118, 22); c.fillStyle = "#fdf0d8"; c.fill();
  rect(c, X(0.36), ty - 6, 240, 30, side ? "#7b3f8c" : "#1a9e8f");  // diff 1 stripe
  rr(c, X(0.36), ty - 78, 240, 118, 22); c.strokeStyle = "#5b4a35"; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 4; i++) { rr(c, X(0.36) + 16 + i * 56, ty - 62, 44, 44, 8); c.fillStyle = "#bfe3f2"; c.fill(); }
  circ(c, X(0.36) + 38, ty - 40, 11, "#f2c89b"); circ(c, X(0.36) + 150, ty - 40, 11, "#c98a5e");
  line(c, X(0.50), ty - 78, X(0.50) - 34, ty - 116, "#33415c", 5); line(c, X(0.50), ty - 78, X(0.50) + 34, ty - 116, "#33415c", 5);
  line(c, x, ty - 118, x + w, ty - 118, "#33415c", 3);
  circ(c, X(0.36) + 44, ty + 46, 17, "#33415c"); circ(c, X(0.36) + 196, ty + 46, 17, "#33415c");
  circ(c, X(0.36) + 44, ty + 46, 7, "#c9d4e2"); circ(c, X(0.36) + 196, ty + 46, 7, "#c9d4e2");
  circ(c, X(0.36) + 228, ty + 12, 8, "#ffd166");
  // street, rails, dog, balloon
  rect(c, x, Y(0.80), w, h * 0.20, "#9a8a7a"); rect(c, x, Y(0.80), w, 10, "#b8a892");
  line(c, x, Y(0.88), x + w, Y(0.88), "#6d5f50", 5); line(c, x, Y(0.93), x + w, Y(0.93), "#6d5f50", 5);
  for (let i = 0; i < 14; i++) rect(c, x + i * (w / 13), Y(0.865), 26, 5, "#7a6a58");
  if (side) dog(c, X(0.72), Y(0.84));                               // diff 4
  else { circ(c, X(0.72), Y(0.86), 15, "#7fb069"); circ(c, X(0.72) + 22, Y(0.88), 11, "#e87ea1"); }
  if (side) { ell(c, X(0.88), Y(0.48), 20, 25, "#e2543e"); ell(c, X(0.88) - 7, Y(0.48) - 9, 6, 10, "rgba(255,255,255,.55)"); line(c, X(0.88), Y(0.48) + 27, X(0.88) - 8, Y(0.48) + 66, "#5b4a35", 2); } // diff 7
  else { ell(c, X(0.88), Y(0.66), 17, 21, "#4d96ff"); line(c, X(0.88), Y(0.66) + 23, X(0.88) - 6, Y(0.66) + 54, "#5b4a35", 2); }
  pine(c, X(0.94), Y(0.78), 0.85, "#3f7a4d");
  speckle(c, x, Y(0.80), w, h * 0.18, 2468, 50, "#ffffff", 0.22);
}

const DRAWERS = { harbor: drawHarbor, market: drawMarket, observatory: drawObservatory, bakery: drawBakery };
export function drawScene(c, scene, x, y, w, h, side) {
  c.save(); rr(c, x, y, w, h, 18); c.clip();
  DRAWERS[scene.id](c, x, y, w, h, side);
  c.restore();
  rr(c, x, y, w, h, 18); c.strokeStyle = "rgba(20,16,40,.55)"; c.lineWidth = 3; c.stroke();
}
