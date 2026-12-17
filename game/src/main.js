// Twin Lanterns — a spot-the-difference game of four picture-book scenes.
// Click a difference in either twin; arrow keys + Enter play without a mouse.
import { SCENES, TOTAL_DIFFS } from "./scenes.js";
import { drawScene } from "./art.js";
import { ensureAudio, sfx } from "./audio.js";

const W = 1280, H = 720;
const PANEL = { y: 122, w: 580, h: 468, xs: [28, 672] };
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
const params = new URLSearchParams(location.search);

const state = {
  scene: 0, found: new Set(), done: SCENES.map(() => false),
  score: 0, mistakes: 0, hintsLeft: 3, combo: 0, bestCombo: 0,
  startedAt: performance.now(), elapsed: 0, finishedAt: null,
  message: "Two pictures. Seven small lies. Click one lie in either picture.",
  messageAt: 0, hintPulse: null, wrongMarks: [], particles: [],
  reticle: { side: 0, u: 0.5, v: 0.5, visible: false },
  hover: null, buttons: [], overlay: null, totalFound: 0,
};

function scene() { return SCENES[state.scene]; }
function remaining() { return scene().diffs.length - state.found.size; }
function fmtTime(ms) { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
function say(msg) { state.message = msg; state.messageAt = performance.now(); statusEl.textContent = msg; }

function loadScene(i, keepScore = true) {
  state.scene = ((i % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set(); state.hintsLeft = 3; state.combo = 0;
  state.hintPulse = null; state.wrongMarks = []; state.overlay = null;
  if (!keepScore) { state.score = 0; state.mistakes = 0; state.totalFound = 0; state.done = SCENES.map(() => false); state.startedAt = performance.now(); state.finishedAt = null; }
  say(`${scene().name} — ${scene().place}. ${scene().hint} ${remaining()} differences remain.`);
}

function burst(px, py, col) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2, sp = 1.2 + (i % 5) * 0.55;
    state.particles.push({ x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.7, life: 1, col });
  }
}

function mark(side, u, v) {
  ensureAudio();
  if (state.overlay) return;
  const diffs = scene().diffs;
  let best = -1, bestD = 1e9;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot((u - d.x) * PANEL.w, (v - d.y) * PANEL.h);
    if (dist < d.r * PANEL.w && dist < bestD) { best = i; bestD = dist; }
  });
  const px = PANEL.xs[side] + u * PANEL.w, py = PANEL.y + v * PANEL.h;
  if (best >= 0) {
    state.found.add(best); state.totalFound++; state.combo++;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gain = 100 + (state.combo - 1) * 25;
    state.score += gain;
    burst(px, py, "#ffd166"); sfx.found(state.combo);
    if (remaining() === 0) sceneCleared();
    else say(`Found: ${diffs[best].label}. +${gain} — ${remaining()} remain.`);
  } else {
    state.mistakes++; state.combo = 0; state.score = Math.max(0, state.score - 25);
    state.startedAt -= 5000; // a wrong guess costs five seconds
    state.wrongMarks.push({ side, u, v, at: performance.now() });
    sfx.wrong();
    say(`No difference there. −25 and +5 seconds. ${remaining()} still remain.`);
  }
}

function sceneCleared() {
  state.done[state.scene] = true; state.score += 250;
  const all = state.done.every(Boolean);
  if (all) {
    state.finishedAt = performance.now() - state.startedAt;
    state.overlay = "win"; sfx.win();
    try {
      const best = Number(localStorage.getItem("twin-lanterns-best") || 0);
      if (state.score > best) localStorage.setItem("twin-lanterns-best", String(state.score));
    } catch { /* private mode */ }
    say(`All ${TOTAL_DIFFS} differences found in ${fmtTime(state.finishedAt)}. Final score ${state.score}.`);
  } else {
    state.overlay = "clear"; sfx.clear();
    say(`${scene().name} cleared — all seven lies caught. +250 bonus.`);
  }
}

function useHint() {
  ensureAudio();
  if (state.overlay || remaining() === 0) return;
  if (state.hintsLeft <= 0) { say("No lantern hints left in this scene. Trust your eyes."); return; }
  const open = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hintsLeft--; state.score = Math.max(0, state.score - 50); state.combo = 0;
  state.hintPulse = { index: pick, at: performance.now() };
  sfx.hint();
  say(`A lantern flickers near one lie… (−50, ${state.hintsLeft} hints left, ${remaining()} remain)`);
}

function nextScene() {
  const order = [0, 1, 2, 3].map((k) => (state.scene + 1 + k) % SCENES.length);
  loadScene(order.find((i) => !state.done[i]) ?? order[0]);
  sfx.click();
}

// ---------- drawing ----------
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(str, x, y, size, col, align = "left", weight = 700, font = "Georgia, 'Times New Roman', serif") {
  ctx.font = `${weight} ${size}px ${font}`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}
function pill(x, y, w, h, fill, stroke) { rr(x, y, w, h, h / 2); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); } }
function button(id, label, x, y, w, h, primary = false) {
  pill(x, y, w, h, primary ? "#e8b64c" : "rgba(255,248,232,.12)", primary ? "#fff3c4" : "rgba(255,243,196,.45)");
  text(label, x + w / 2, y + h / 2 + 1, 17, primary ? "#2b2135" : "#fff3c4", "center", 800, "system-ui, sans-serif");
  state.buttons.push({ id, x, y, w, h });
}

function drawHeader(now) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#241d42"); g.addColorStop(0.6, "#1b1734"); g.addColorStop(1, "#141126");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // hanging lanterns
  for (const [lx, col] of [[70, "#ffb347"], [1210, "#ff7eb6"], [640, "#7ee0c3"]]) {
    ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 26); ctx.strokeStyle = "rgba(255,243,196,.5)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(lx, 44, 15, 19, 0, 0, 7); ctx.fillStyle = col; ctx.fill();
    ctx.beginPath(); ctx.ellipse(lx, 44, 30, 34, 0, 0, 7); ctx.fillStyle = "rgba(255,200,110,.13)"; ctx.fill();
  }
  text("TWIN LANTERNS", 108, 38, 34, "#fff3c4", "left", 800);
  text("spot the difference", 110, 68, 17, "#c9b8e8", "left", 400, "Georgia, serif");
  text(`${scene().name}`, 640, 34, 27, "#ffffff", "center", 800);
  text(scene().place, 640, 62, 15, "#c9b8e8", "center", 400, "system-ui, sans-serif");
  // the counter the whole game turns on
  pill(452, 78, 376, 36, remaining() === 0 ? "#1a9e8f" : "#e2543e", "#fff3c4");
  text(remaining() === 0 ? "✓ ALL 7 FOUND" : `● ${remaining()} OF 7 DIFFERENCES REMAIN`, 640, 97, 19, "#ffffff", "center", 900, "system-ui, sans-serif");
  const elapsed = state.finishedAt ?? (now - state.startedAt);
  text(`SCORE ${state.score}`, 1172, 34, 22, "#ffd166", "right", 900, "system-ui, sans-serif");
  text(`⏱ ${fmtTime(elapsed)}   ✕ ${state.mistakes}   combo ×${state.combo}`, 1172, 62, 15, "#e8dcc0", "right", 600, "system-ui, sans-serif");
  // scene tabs
  SCENES.forEach((s, i) => {
    const x = 108 + i * 0; // tabs live in the footer; header stays clean
    void x; void s;
  });
}

function drawMarkers(now) {
  scene().diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    for (const side of [0, 1]) {
      const px = PANEL.xs[side] + d.x * PANEL.w, py = PANEL.y + d.y * PANEL.h;
      const pulse = 1 + Math.sin(now / 320 + i) * 0.06;
      ctx.beginPath(); ctx.arc(px, py, 30 * pulse, 0, 7);
      ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 5; ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, 36 * pulse, 0, 7);
      ctx.strokeStyle = "rgba(226,84,62,.85)"; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(px + 26, py - 26, 12, 0, 7); ctx.fillStyle = "#1a9e8f"; ctx.fill();
      text("✓", px + 26, py - 25, 15, "#ffffff", "center", 900, "system-ui, sans-serif");
    }
  });
  if (state.hintPulse && now - state.hintPulse.at < 1600) {
    const d = scene().diffs[state.hintPulse.index], t = (now - state.hintPulse.at) / 1600;
    for (const side of [0, 1]) {
      const px = PANEL.xs[side] + d.x * PANEL.w, py = PANEL.y + d.y * PANEL.h;
      ctx.beginPath(); ctx.arc(px, py, 18 + t * 52, 0, 7);
      ctx.strokeStyle = `rgba(255,209,102,${1 - t})`; ctx.lineWidth = 5; ctx.stroke();
    }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 900);
  for (const m of state.wrongMarks) {
    const px = PANEL.xs[m.side] + m.u * PANEL.w, py = PANEL.y + m.v * PANEL.h, a = 1 - (now - m.at) / 900;
    ctx.strokeStyle = `rgba(255,90,80,${a})`; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(px - 13, py - 13); ctx.lineTo(px + 13, py + 13); ctx.moveTo(px + 13, py - 13); ctx.lineTo(px - 13, py + 13); ctx.stroke();
  }
}

function drawFooter(now) {
  // found pips
  scene().diffs.forEach((d, i) => {
    const x = 470 + i * 48, y = 622;
    ctx.beginPath(); ctx.arc(x, y, 15, 0, 7);
    ctx.fillStyle = state.found.has(i) ? "#1a9e8f" : "rgba(255,248,232,.14)"; ctx.fill();
    ctx.strokeStyle = "rgba(255,243,196,.6)"; ctx.lineWidth = 2; ctx.stroke();
    text(state.found.has(i) ? "✓" : "?", x, y + 1, 15, state.found.has(i) ? "#fff" : "#c9b8e8", "center", 900, "system-ui, sans-serif");
  });
  text(state.message, 640, 656, 18, "#fff3c4", "center", 600, "Georgia, serif");
  text("Click either picture  ·  ←↑↓→ + Enter  ·  H hint  ·  N next scene  ·  R restart", 640, 686, 14, "#9d8fc4", "center", 500, "system-ui, sans-serif");
  button("hint", `🏮 Hint (${state.hintsLeft})`, 28, 606, 138, 40);
  button("restart", "↺ Restart", 178, 606, 122, 40);
  button("next", state.overlay === "win" ? "▶ Play again" : "Next scene ▸", 1092, 606, 160, 40, true);
  // scene tabs, left of the pips
  SCENES.forEach((s, i) => {
    const x = 28 + i * 0; void x;
  });
  SCENES.forEach((s, i) => {
    const x = 880 + i * 50, y = 622;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, 7);
    ctx.fillStyle = i === state.scene ? "#e8b64c" : "rgba(255,248,232,.12)"; ctx.fill();
    text(state.done[i] ? "✓" : String(i + 1), x, y + 1, 15, i === state.scene ? "#2b2135" : "#fff3c4", "center", 900, "system-ui, sans-serif");
    state.buttons.push({ id: `scene-${i}`, x: x - 19, y: y - 19, w: 38, h: 38 });
  });
  void now;
}

function drawOverlay() {
  if (!state.overlay) return;
  ctx.fillStyle = "rgba(16,12,34,.72)"; ctx.fillRect(0, 0, W, H);
  rr(340, 190, 600, 330, 26); ctx.fillStyle = "#fff8ec"; ctx.fill();
  ctx.strokeStyle = "#e8b64c"; ctx.lineWidth = 4; ctx.stroke();
  if (state.overlay === "win") {
    const secs = (state.finishedAt / 1000).toFixed(0);
    const grade = state.score >= 3200 ? "S — Lantern Master" : state.score >= 2600 ? "A — Sharp Eyes" : state.score >= 2000 ? "B — Keen Observer" : "C — Warming Up";
    text("🏮 ALL LANTERNS LIT 🏮", 640, 252, 36, "#2b2135", "center", 900);
    text(`All ${TOTAL_DIFFS} differences across four scenes, found in ${fmtTime(state.finishedAt)} (${secs}s).`, 640, 300, 19, "#5b4a6e", "center", 500, "system-ui, sans-serif");
    text(`Score ${state.score}   ·   Mistakes ${state.mistakes}   ·   Best combo ×${state.bestCombo}`, 640, 340, 20, "#2b2135", "center", 800, "system-ui, sans-serif");
    text(grade, 640, 386, 30, "#c65d3b", "center", 900);
    button("again", "▶ Play again", 520, 432, 240, 52, true);
  } else {
    text("✓ SCENE CLEARED", 640, 262, 38, "#1a7d74", "center", 900);
    text(`${scene().name}: all seven lies caught.`, 640, 312, 20, "#5b4a6e", "center", 500, "system-ui, sans-serif");
    text(`Score ${state.score}   ·   ${state.done.filter(Boolean).length} of 4 scenes done`, 640, 352, 20, "#2b2135", "center", 800, "system-ui, sans-serif");
    button("next", "Next scene ▸", 520, 412, 240, 52, true);
  }
}

function draw(now) {
  state.buttons = [];
  drawHeader(now);
  for (const side of [0, 1]) {
    // soft shadow card behind each picture
    rr(PANEL.xs[side] - 6, PANEL.y - 6, PANEL.w + 12, PANEL.h + 12, 22);
    ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fill();
    drawScene(ctx, scene(), PANEL.xs[side], PANEL.y, PANEL.w, PANEL.h, side);
    pill(PANEL.xs[side] + 14, PANEL.y + 12, 118, 30, "rgba(20,16,40,.72)", "rgba(255,243,196,.5)");
    text(side === 0 ? "◐ ORIGINAL" : "◑ THE TWIN", PANEL.xs[side] + 73, PANEL.y + 28, 14, "#fff3c4", "center", 900, "system-ui, sans-serif");
  }
  drawMarkers(now);
  // particles
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const p of state.particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life -= 0.025;
    ctx.globalAlpha = Math.max(0, p.life); ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fillStyle = p.col; ctx.fill(); ctx.globalAlpha = 1;
  }
  if (state.hover && !state.overlay) {
    ctx.beginPath(); ctx.arc(state.hover.x, state.hover.y, 24, 0, 7);
    ctx.strokeStyle = "rgba(255,243,196,.9)"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(state.hover.x, state.hover.y, 3, 0, 7); ctx.fillStyle = "#fff3c4"; ctx.fill();
  }
  if (state.reticle.visible && !state.overlay) {
    const px = PANEL.xs[state.reticle.side] + state.reticle.u * PANEL.w;
    const py = PANEL.y + state.reticle.v * PANEL.h;
    ctx.strokeStyle = "#7ee0c3"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(px, py, 26, 0, 7); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px - 38, py); ctx.lineTo(px - 14, py); ctx.moveTo(px + 14, py); ctx.lineTo(px + 38, py);
    ctx.moveTo(px, py - 38); ctx.lineTo(px, py - 14); ctx.moveTo(px, py + 14); ctx.lineTo(px, py + 38); ctx.stroke();
  }
  drawFooter(now);
  drawOverlay();
  requestAnimationFrame(draw);
}

// ---------- input ----------
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}
canvas.addEventListener("pointermove", (e) => { state.hover = toGame(e); });
canvas.addEventListener("pointerdown", (e) => {
  ensureAudio();
  const p = toGame(e);
  for (const b of [...state.buttons].reverse()) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { press(b.id); return; }
  }
  for (const side of [0, 1]) {
    const u = (p.x - PANEL.xs[side]) / PANEL.w, v = (p.y - PANEL.y) / PANEL.h;
    if (u >= 0 && u <= 1 && v >= 0 && v <= 1) { state.reticle = { side, u, v, visible: false }; mark(side, u, v); return; }
  }
});
function press(id) {
  if (id === "hint") useHint();
  else if (id === "restart") { loadScene(state.scene); sfx.click(); }
  else if (id === "next") { if (state.overlay === "win") { loadScene(0, false); } else nextScene(); }
  else if (id === "again") loadScene(0, false);
  else if (id.startsWith("scene-")) { loadScene(Number(id.slice(6))); sfx.click(); }
}
window.addEventListener("keydown", (e) => {
  const step = e.shiftKey ? 0.06 : 0.02, r = state.reticle;
  if (e.key.startsWith("Arrow")) {
    r.visible = true; e.preventDefault();
    if (e.key === "ArrowLeft") r.u = Math.max(0, r.u - step);
    if (e.key === "ArrowRight") r.u = Math.min(1, r.u + step);
    if (e.key === "ArrowUp") r.v = Math.max(0, r.v - step);
    if (e.key === "ArrowDown") r.v = Math.min(1, r.v + step);
  } else if (e.key === "Tab") { r.side = 1 - r.side; r.visible = true; e.preventDefault(); }
  else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (state.overlay) press(state.overlay === "win" ? "again" : "next"); else mark(r.side, r.u, r.v); }
  else if (e.key === "h" || e.key === "H") useHint();
  else if (e.key === "n" || e.key === "N") nextScene();
  else if (e.key === "r" || e.key === "R") loadScene(state.scene);
  else if (["1", "2", "3", "4"].includes(e.key)) loadScene(Number(e.key) - 1);
});

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);
resize();

// Screenshot staging (?shot=…) puts the real game mid-play for the dossier:
// markers on found differences, several still unfound, counter showing remain.
const SHOTS = {
  cover: { scene: 0, found: [0, 1, 3], score: 1240, mistakes: 1, ago: 74000 },
  market: { scene: 1, found: [0, 1, 4], score: 1610, mistakes: 2, ago: 132000 },
  observatory: { scene: 2, found: [0, 2, 4, 6], score: 2280, mistakes: 1, ago: 196000 },
  bakery: { scene: 3, found: [0, 3], score: 2890, mistakes: 3, ago: 248000 },
};
const shot = SHOTS[params.get("shot")];
if (shot) {
  loadScene(shot.scene);
  state.found = new Set(shot.found); state.score = shot.score; state.mistakes = shot.mistakes;
  state.combo = 2; state.startedAt = performance.now() - shot.ago;
  state.done = SCENES.map((_, i) => i < shot.scene);
  const first = scene().diffs[shot.found[shot.found.length - 1]];
  say(`Found: ${first.label}. ${remaining()} of 7 differences remain — keep looking.`);
} else {
  loadScene(0);
}
requestAnimationFrame(draw);
