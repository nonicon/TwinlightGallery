// The Twinlight Gallery — game state, input, HUD and the render loop.
// Two canvases show the same painting; the twin carries the differences.

import { SCENES } from "./scenes.js";
import { playFound, playWrong, playHint, playClick, playWin, playLose, setMuted, isMuted } from "./audio.js";

const W = 640;
const H = 480;
const $ = (id) => document.getElementById(id);
const panels = [$("panel-a"), $("panel-b")];
const contexts = panels.map((c) => c.getContext("2d"));

const state = {
  sceneIndex: 0,
  found: new Set(),
  completed: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  hints: 3,
  mistakes: 0,
  mode: "relaxed",            // or "timed"
  seconds: 0,                 // elapsed (relaxed) or remaining (timed)
  playing: true,
  paused: false,
  finished: false,
  hover: null,                // {x, y} in painting space, mirrored on both panels
  reticle: { x: W / 2, y: H / 2 },
  usingKeyboard: false,
  hintAt: null,               // {x, y, until}
  wrongAt: null,              // {x, y, until, panel}
  pops: [],                   // {x, y, start} expanding rings on finds
  particles: [],              // confetti on a win
  startedAt: performance.now(),
  lastTick: performance.now(),
};

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().differences.length - state.found.size;
const timedBudget = () => 150 + scene().differences.length * 15;

// ---------- scene setup ----------

function buildTabs() {
  const nav = $("scene-tabs");
  nav.innerHTML = "";
  SCENES.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `${i + 1}. ${s.name}${state.completed.has(i) ? ' <span class="done">✓</span>' : ""}`;
    b.className = i === state.sceneIndex ? "active" : "";
    b.addEventListener("click", () => { playClick(); startScene(i); });
    nav.appendChild(b);
  });
}

function startScene(index) {
  state.sceneIndex = index;
  state.found = new Set();
  state.streak = 0;
  state.mistakes = 0;
  state.hints = 3;
  state.paused = false;
  state.finished = false;
  state.playing = true;
  state.hintAt = null;
  state.wrongAt = null;
  state.pops = [];
  state.particles = [];
  state.seconds = state.mode === "timed" ? timedBudget() : 0;
  $("overlay").hidden = true;
  buildTabs();
  setMessage(`"${scene().name}" — find all ${scene().differences.length} differences between the paintings.`);
  syncHud();
}

function setMessage(text, kind = "") {
  const el = $("message");
  el.textContent = text;
  el.className = kind;
}

function syncHud() {
  const total = scene().differences.length;
  $("remaining").textContent = remaining();
  $("remaining-text").textContent = `${remaining()} of ${total} remaining`;
  $("scene-name").textContent = scene().name;
  $("scene-sub").textContent = scene().sub;
  $("score").textContent = state.score;
  $("streak").textContent = `streak ×${state.streak}`;
  $("hints-left").textContent = state.hints;
  $("btn-hint").disabled = state.hints <= 0 || state.finished;
  $("btn-pause").textContent = state.paused ? "Resume" : "Pause";
  $("btn-mode").textContent = `Mode: ${state.mode === "timed" ? "Timed" : "Relaxed"}`;
  $("timer-label").textContent = state.mode === "timed" ? "Time left" : "Time";
  $("timer-sub").textContent = state.mode === "timed" ? "wrong clicks cost 5s" : "relaxed pace";
  const dots = $("progress-dots");
  dots.innerHTML = "";
  scene().differences.forEach((d) => {
    const dot = document.createElement("i");
    if (state.found.has(d.id)) dot.className = "found";
    dots.appendChild(dot);
  });
}

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// ---------- guessing ----------

function guess(x, y, panelIndex) {
  if (!state.playing || state.paused || state.finished) return "inactive";
  const hit = scene().differences.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.pops.push({ x: hit.x, y: hit.y, start: performance.now() });
    playFound(state.streak);
    if (remaining() === 0) {
      finishScene(true);
    } else {
      setMessage(`Found it — ${hit.label}. +${gained} · ${remaining()} to go.`, "good");
    }
    syncHud();
    return "found";
  }
  // Already-found spot: gentle nudge, no penalty.
  const already = scene().differences.find(
    (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (already) {
    setMessage("That one is already ringed — keep hunting.");
    return "already";
  }
  state.streak = 0;
  state.mistakes += 1;
  state.wrongAt = { x, y, panel: panelIndex, until: performance.now() + 650 };
  const frame = panels[panelIndex].closest(".panel-frame");
  frame.classList.remove("shake");
  void frame.offsetWidth;
  frame.classList.add("shake");
  playWrong();
  if (state.mode === "timed") {
    state.seconds = Math.max(0, state.seconds - 5);
    setMessage("Not a difference — 5 seconds gone. Look again, slowly.", "bad");
  } else {
    state.score = Math.max(0, state.score - 50);
    setMessage("Not a difference — −50 points. Compare the same spot on both panels.", "bad");
  }
  syncHud();
  return "wrong";
}

function useHint() {
  if (state.hints <= 0 || state.finished || state.paused) return;
  const left = scene().differences.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 75);
  state.hintAt = { x: pick.x, y: pick.y, until: performance.now() + 2600 };
  playHint();
  setMessage("A soft ring pulses around one difference on both panels. −75 points.");
  syncHud();
}

function finishScene(won) {
  state.finished = true;
  state.playing = false;
  const overlay = $("overlay");
  if (won) {
    state.completed.add(state.sceneIndex);
    const timeBonus = state.mode === "timed" ? Math.round(state.seconds) * 2 : 0;
    state.score += timeBonus;
    playWin();
    burstConfetti();
    const stars = state.mistakes === 0 && state.hints === 3 ? 3
      : state.mistakes <= 3 ? 2 : 1;
    $("overlay-title").textContent = "Painting complete!";
    $("overlay-text").textContent =
      `Every difference in "${scene().name}" found in ${formatTime(elapsedSeconds())} ` +
      `with ${state.mistakes} mistaken click${state.mistakes === 1 ? "" : "s"}` +
      (timeBonus ? ` and a ${timeBonus}-point time bonus` : "") + `. Score ${state.score}.`;
    $("overlay-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    $("btn-overlay-main").textContent = "Admire it again";
    $("btn-overlay-next").hidden = state.sceneIndex >= SCENES.length - 1;
    setMessage(`All ${scene().differences.length} differences found. The gallery applauds.`, "good");
  } else {
    playLose();
    $("overlay-title").textContent = "The gallery lights dim…";
    $("overlay-text").textContent =
      `Time ran out with ${remaining()} difference${remaining() === 1 ? "" : "s"} still hiding ` +
      `in "${scene().name}". Switch to Relaxed mode, or try again — the paintings are patient.`;
    $("overlay-stars").textContent = "";
    $("btn-overlay-main").textContent = "Try again";
    $("btn-overlay-next").hidden = true;
    setMessage("Out of time — the remaining differences stay hidden for now.", "bad");
  }
  buildTabs();
  syncHud();
  // Let the final rings and confetti show before the card appears.
  setTimeout(() => { if (state.finished) overlay.hidden = false; }, won ? 900 : 350);
}

function elapsedSeconds() {
  return state.mode === "timed" ? timedBudget() - state.seconds : state.seconds;
}

function burstConfetti() {
  const colors = ["#f6cf7d", "#57d97e", "#7fa8e0", "#e58aa5", "#fdf3d7"];
  for (let i = 0; i < 130; i++) {
    state.particles.push({
      x: Math.random() * W,
      y: -20 - Math.random() * 160,
      vx: (Math.random() - 0.5) * 60,
      vy: 90 + Math.random() * 130,
      size: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 6,
      color: colors[i % colors.length],
    });
  }
}

// ---------- rendering ----------

function drawMarker(ctx, d, now) {
  const pulse = 1 + Math.sin(now / 320) * 0.04;
  const r = Math.max(24, d.r * 0.82) * pulse;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(20,60,35,.55)";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#57d97e";
  ctx.lineWidth = 4;
  ctx.stroke();
  // Check badge at the ring's shoulder.
  const bx = d.x + r * 0.72;
  const by = d.y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fillStyle = "#2a7a46";
  ctx.fill();
  ctx.strokeStyle = "#eafff0";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1.5, by + 4);
  ctx.lineTo(bx + 5.5, by - 4.5);
  ctx.strokeStyle = "#eafff0";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.stroke();
}

function drawReticle(ctx, x, y, color) {
  ctx.beginPath();
  ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 21, y + dy * 21);
    ctx.lineTo(x + dx * 28, y + dy * 28);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
}

function render(now) {
  const changedIds = new Set(scene().differences.map((d) => d.id));
  contexts.forEach((ctx, panelIndex) => {
    ctx.clearRect(0, 0, W, H);
    scene().paint(ctx, panelIndex === 1 ? changedIds : new Set());
    // A whisper of vignette so the paintings feel framed.
    const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(10,8,20,.28)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);

    for (const d of scene().differences) {
      if (state.found.has(d.id)) drawMarker(ctx, d, now);
    }
    // Expanding pop rings on fresh finds.
    state.pops = state.pops.filter((p) => now - p.start < 620);
    for (const p of state.pops) {
      const t = (now - p.start) / 620;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 18 + t * 58, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(141,240,174,${0.9 * (1 - t)})`;
      ctx.lineWidth = 5 * (1 - t) + 1;
      ctx.stroke();
    }
    // Hint pulse: a broad, gentle ring that breathes.
    if (state.hintAt && now < state.hintAt.until) {
      const t = (state.hintAt.until - now) / 2600;
      const r = 52 + Math.sin(now / 160) * 10;
      ctx.beginPath();
      ctx.arc(state.hintAt.x, state.hintAt.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(246,207,125,${0.35 + 0.55 * t})`;
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // Wrong-click X flash on the clicked panel only.
    if (state.wrongAt && now < state.wrongAt.until && state.wrongAt.panel === panelIndex) {
      const { x, y } = state.wrongAt;
      ctx.strokeStyle = "#ff6b57";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
      ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
      ctx.stroke();
    }
    // Synchronised hover / keyboard reticle on both panels.
    if (state.playing && !state.paused) {
      if (state.usingKeyboard) drawReticle(ctx, state.reticle.x, state.reticle.y, "rgba(246,207,125,.95)");
      else if (state.hover) drawReticle(ctx, state.hover.x, state.hover.y, "rgba(253,246,227,.75)");
    }
    // Confetti rains over both paintings on a win.
    for (const p of state.particles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
  });
}

function tick(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.playing && !state.paused && !state.finished) {
    if (state.mode === "timed") {
      state.seconds -= dt;
      if (state.seconds <= 0) {
        state.seconds = 0;
        finishScene(false);
      }
    } else {
      state.seconds += dt;
    }
    const timer = $("timer");
    timer.textContent = formatTime(state.seconds);
    timer.classList.toggle("danger", state.mode === "timed" && state.seconds < 30);
  }
  for (const p of state.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
  }
  state.particles = state.particles.filter((p) => p.y < H + 30);
  render(now);
  requestAnimationFrame(tick);
}

// ---------- input ----------

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

panels.forEach((canvas, panelIndex) => {
  canvas.addEventListener("mousemove", (e) => {
    state.hover = panelPoint(e, canvas);
    state.usingKeyboard = false;
  });
  canvas.addEventListener("mouseleave", () => { state.hover = null; });
  canvas.addEventListener("click", (e) => {
    const p = panelPoint(e, canvas);
    guess(p.x, p.y, panelIndex);
  });
});

document.addEventListener("keydown", (e) => {
  const step = e.shiftKey ? 4 : 16;
  const move = (dx, dy) => {
    state.usingKeyboard = true;
    state.reticle.x = Math.min(W - 8, Math.max(8, state.reticle.x + dx));
    state.reticle.y = Math.min(H - 8, Math.max(8, state.reticle.y + dy));
    e.preventDefault();
  };
  switch (e.key) {
    case "ArrowLeft": move(-step, 0); break;
    case "ArrowRight": move(step, 0); break;
    case "ArrowUp": move(0, -step); break;
    case "ArrowDown": move(0, step); break;
    case "Enter": case " ":
      if (state.usingKeyboard) { guess(state.reticle.x, state.reticle.y, 0); e.preventDefault(); }
      break;
    case "h": case "H": useHint(); break;
    case "p": case "P": togglePause(); break;
    case "1": case "2": case "3": startScene(Number(e.key) - 1); break;
    default: break;
  }
});

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  if (state.paused) {
    $("overlay-title").textContent = "Paused";
    $("overlay-text").textContent = "The paintings wait, patient as ever. Take a breath — the differences are not going anywhere.";
    $("overlay-stars").textContent = "";
    $("btn-overlay-main").textContent = "Resume";
    $("btn-overlay-next").hidden = true;
    $("overlay").hidden = false;
  } else {
    $("overlay").hidden = true;
  }
  syncHud();
}

$("btn-hint").addEventListener("click", useHint);
$("btn-pause").addEventListener("click", togglePause);
$("btn-restart").addEventListener("click", () => { playClick(); startScene(state.sceneIndex); });
$("btn-sound").addEventListener("click", (e) => {
  setMuted(!isMuted());
  e.currentTarget.textContent = isMuted() ? "Sound off" : "Sound on";
  e.currentTarget.setAttribute("aria-pressed", String(!isMuted()));
  if (!isMuted()) playClick();
});
$("btn-mode").addEventListener("click", () => {
  state.mode = state.mode === "timed" ? "relaxed" : "timed";
  playClick();
  startScene(state.sceneIndex);
});
$("btn-overlay-main").addEventListener("click", () => {
  if (state.paused) togglePause();
  else startScene(state.sceneIndex);
});
$("btn-overlay-next").addEventListener("click", () => {
  startScene(Math.min(SCENES.length - 1, state.sceneIndex + 1));
});

// ---------- deterministic states for screenshots & play-testing ----------
// ?shot=harbor|bookshop|garden|win  ?found=4  ?score=650  ?time=83
function applyShotParams() {
  const params = new URLSearchParams(location.search);
  const shot = params.get("shot");
  if (!shot) return;
  const index = SCENES.findIndex((s) => s.id === shot);
  if (index >= 0) startScene(index);
  if (shot === "win") startScene(0);
  const foundCount = Number(params.get("found") || 0);
  scene().differences.slice(0, foundCount).forEach((d) => state.found.add(d.id));
  state.streak = Math.min(foundCount, 4);
  state.score = Number(params.get("score") || foundCount * 125);
  state.seconds = Number(params.get("time") || 83);
  state.hints = Number(params.get("hints") ?? 2);
  if (shot === "win") {
    scene().differences.forEach((d) => state.found.add(d.id));
    finishScene(true);
    $("overlay").hidden = false;
  }
  syncHud();
  $("timer").textContent = formatTime(state.seconds);
  setMessage(
    shot === "win"
      ? "All differences found. The gallery applauds."
      : `Found so far: ${state.found.size}. ${remaining()} of ${scene().differences.length} remaining — keep hunting.`,
    "good",
  );
}

startScene(0);
applyShotParams();
requestAnimationFrame(tick);

// Small handle for automated play-testing; harmless in normal play.
window.__twinlight = { state, scene, remaining, guess, useHint, startScene, SCENES };
