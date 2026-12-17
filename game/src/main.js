// Kartu Pos Liar: game state, input and the render loop.
//
// How a round flows, worked through once: the reef card opens with 7
// differences and 150 seconds. Each card is painted twice into offscreen
// canvases (original and altered), so a frame only copies a picture and
// draws markers, never repainting the scene. A click at picture point
// (118, 148) lands inside the striped fish's radius, so that difference
// joins the found set, both cards get a coral ring at the same address,
// the remaining counter drops from 7 to 6, and the combo clock restarts.
// A click that hits nothing costs 5 seconds and breaks the combo. When
// the found set covers every difference, the leftover seconds convert to
// bonus points and the postcard is stamped as sent.
import { scenes, totalDifferences } from "./scenes.js";
import { W, H } from "./paint/common.js";
import {
  playFind, playMiss, playHint, playComplete, playTimeUp,
  setSoundEnabled, soundEnabled,
} from "./audio.js";

const canvasA = document.getElementById("canvasA");
const canvasB = document.getElementById("canvasB");
const canvases = [canvasA, canvasB];
const contexts = canvases.map((canvas) => canvas.getContext("2d"));

const tabsEl = document.getElementById("sceneTabs");
const remainingEl = document.getElementById("remainingCount");
const foundEl = document.getElementById("foundCount");
const scoreEl = document.getElementById("scoreValue");
const comboEl = document.getElementById("comboValue");
const timeEl = document.getElementById("timeValue");
const timerFillEl = document.getElementById("timerFill");
const hintEl = document.getElementById("hintValue");
const dotsEl = document.getElementById("progressDots");
const messageEl = document.getElementById("message");
const overlayEl = document.getElementById("overlay");
const overlayKickerEl = document.getElementById("overlayKicker");
const overlayTitleEl = document.getElementById("overlayTitle");
const overlayTextEl = document.getElementById("overlayText");
const overlayButtonEl = document.getElementById("overlayButton");
const hintButton = document.getElementById("hintButton");
const lensButton = document.getElementById("lensButton");
const pauseButton = document.getElementById("pauseButton");
const restartButton = document.getElementById("restartButton");
const soundButton = document.getElementById("soundButton");

const state = {
  sceneIndex: 0,
  found: new Set(),
  completed: new Set(),
  score: 0,
  sceneScore: 0,
  combo: 1,
  lastFindAt: 0,
  hints: 3,
  secondsLeft: scenes[0].seconds,
  mode: "playing", // playing | paused | complete | timeup | finished
  pictures: [null, null],
  marks: [], // {x, y, kind: 'found'|'miss'|'hint', born}
  pointer: null, // {side, x, y}
  crosshair: { side: 0, x: W / 2, y: H / 2, visible: false },
  lens: false,
  shotMode: false,
};

function scene() {
  return scenes[state.sceneIndex];
}

function remaining() {
  return scene().differences.length - state.found.size;
}

function paintPictures() {
  state.pictures = [false, true].map((alt) => {
    const offscreen = document.createElement("canvas");
    offscreen.width = W;
    offscreen.height = H;
    scene().paint(offscreen.getContext("2d"), alt);
    return offscreen;
  });
}

function buildTabs() {
  tabsEl.innerHTML = "";
  scenes.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "scene-tab" + (state.completed.has(index) ? " done" : "");
    button.setAttribute("aria-current", index === state.sceneIndex ? "true" : "false");
    button.innerHTML = `${item.name}<small>${item.place} · ${item.differences.length} perbedaan</small>`;
    button.addEventListener("click", () => loadScene(index));
    tabsEl.appendChild(button);
  });
}

function buildDots() {
  dotsEl.innerHTML = "";
  scene().differences.forEach((diff) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (state.found.has(diff.id) ? " found" : "");
    dot.title = state.found.has(diff.id) ? diff.label : "Belum ditemukan";
    dotsEl.appendChild(dot);
  });
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function refreshHud() {
  remainingEl.textContent = String(remaining());
  foundEl.textContent = `${state.found.size} dari ${scene().differences.length} ditemukan`;
  scoreEl.textContent = String(state.score);
  comboEl.textContent = `combo x${state.combo}`;
  timeEl.textContent = formatTime(state.secondsLeft);
  hintEl.textContent = String(state.hints);
  const fraction = Math.max(0, state.secondsLeft / scene().seconds);
  timerFillEl.style.width = `${fraction * 100}%`;
  timerFillEl.classList.toggle("low", state.secondsLeft <= 30);
  document.querySelectorAll("[data-scene-name]").forEach((el) => {
    el.textContent = scene().name;
  });
  pauseButton.textContent = state.mode === "paused" ? "Lanjut (P)" : "Jeda (P)";
  buildDots();
}

function say(text) {
  messageEl.textContent = text;
}

function loadScene(index, keepScore = true) {
  if (!keepScore) state.score = 0;
  state.sceneIndex = index;
  state.found = new Set();
  state.sceneScore = 0;
  state.combo = 1;
  state.hints = 3;
  state.secondsLeft = scene().seconds;
  state.mode = "playing";
  state.marks = [];
  overlayEl.hidden = true;
  paintPictures();
  buildTabs();
  refreshHud();
  say(`${scene().name}: temukan ${scene().differences.length} perbedaan sebelum waktu habis.`);
}

function restartScene() {
  state.score -= state.sceneScore;
  loadScene(state.sceneIndex);
  say("Kartu diulang dari awal. Skor kartu ini dikembalikan.");
}

function showOverlay(kicker, title, text, buttonText, action) {
  overlayKickerEl.textContent = kicker;
  overlayTitleEl.textContent = title;
  overlayTextEl.textContent = text;
  overlayButtonEl.textContent = buttonText;
  overlayButtonEl.onclick = action;
  overlayEl.hidden = false;
  overlayButtonEl.focus();
}

function completeScene() {
  const bonus = Math.ceil(state.secondsLeft) * 5;
  state.score += bonus;
  state.sceneScore += bonus;
  state.completed.add(state.sceneIndex);
  playComplete();
  buildTabs();
  refreshHud();
  const allDone = state.completed.size === scenes.length;
  if (allDone) {
    state.mode = "finished";
    showOverlay(
      "Cap pos lengkap",
      "Empat kartu terkirim",
      `Kamu menemukan ${totalDifferences} perbedaan di empat kartu. Skor akhir ${state.score}, termasuk bonus waktu ${bonus} dari kartu terakhir.`,
      "Main lagi dari kartu pertama",
      () => {
        state.completed.clear();
        state.score = 0;
        loadScene(0);
      },
    );
  } else {
    state.mode = "complete";
    const next = scenes.findIndex((_, i) => !state.completed.has(i));
    showOverlay(
      "Kartu terkirim",
      `${scene().name} selesai`,
      `Semua ${scene().differences.length} perbedaan ketemu. Bonus sisa waktu +${bonus}. Skor sekarang ${state.score}.`,
      `Buka ${scenes[next].name}`,
      () => loadScene(next),
    );
  }
}

function timeUp() {
  state.mode = "timeup";
  playTimeUp();
  refreshHud();
  showOverlay(
    "Waktu habis",
    `${remaining()} perbedaan belum ketemu`,
    "Kartu ini kembali ke tumpukan. Coba lagi: perhatikan warna pakaian, jumlah benda, dan lampu yang menyala atau padam.",
    "Coba kartu ini lagi",
    restartScene,
  );
}

function markAt(x, y) {
  if (state.mode !== "playing") return;
  const hit = scene().differences
    .filter((diff) => !state.found.has(diff.id))
    .map((diff) => ({ diff, dist: Math.hypot(diff.x - x, diff.y - y) }))
    .filter(({ diff, dist }) => dist <= diff.r + 12)
    .sort((a, b) => a.dist - b.dist)[0];

  if (!hit) {
    state.combo = 1;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.marks.push({ x, y, kind: "miss", born: performance.now() });
    playMiss();
    say("Meleset. Waktu berkurang 5 detik, combo putus.");
    refreshHud();
    if (state.secondsLeft <= 0) timeUp();
    return;
  }

  const now = performance.now();
  state.combo = now - state.lastFindAt < 9000 && state.found.size > 0
    ? Math.min(state.combo + 1, 8)
    : 1;
  state.lastFindAt = now;
  state.found.add(hit.diff.id);
  const points = 100 * state.combo;
  state.score += points;
  state.sceneScore += points;
  state.marks.push({ x: hit.diff.x, y: hit.diff.y, kind: "found", born: now });
  playFind(state.combo);
  say(`Ketemu: ${hit.diff.label}. +${points} poin, sisa ${remaining()}.`);
  refreshHud();
  if (remaining() === 0) completeScene();
}

function useHint() {
  if (state.mode !== "playing") return;
  if (state.hints <= 0) {
    say("Petunjuk habis untuk kartu ini.");
    return;
  }
  const unfound = scene().differences.filter((diff) => !state.found.has(diff.id));
  if (unfound.length === 0) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hints -= 1;
  state.marks.push({ x: pick.x, y: pick.y, kind: "hint", born: performance.now() });
  playHint();
  say("Lingkaran petunjuk menyempit ke satu perbedaan. Cepat klik sebelum hilang.");
  refreshHud();
}

function togglePause() {
  if (state.mode === "playing") {
    state.mode = "paused";
    say("Jeda. Kartu menunggu, waktu berhenti.");
  } else if (state.mode === "paused") {
    state.mode = "playing";
    say("Lanjut berburu perbedaan.");
  }
  refreshHud();
}

function drawMarker(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 280) * 0.05;
  ctx.strokeStyle = "#d94f26";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * 0.82 * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255, 247, 232, 0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * 0.82 * pulse + 4, 0, Math.PI * 2);
  ctx.stroke();
}

function drawMarks(ctx, now) {
  state.marks = state.marks.filter((mark) => now - mark.born < 2600);
  for (const mark of state.marks) {
    const age = (now - mark.born) / 1000;
    if (mark.kind === "miss") {
      ctx.strokeStyle = `rgba(217, 79, 38, ${Math.max(0, 1 - age)})`;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      const s = 15;
      ctx.beginPath();
      ctx.moveTo(mark.x - s, mark.y - s);
      ctx.lineTo(mark.x + s, mark.y + s);
      ctx.moveTo(mark.x + s, mark.y - s);
      ctx.lineTo(mark.x - s, mark.y + s);
      ctx.stroke();
    } else if (mark.kind === "hint") {
      const radius = Math.max(26, 130 - age * 52);
      ctx.strokeStyle = `rgba(233, 180, 76, ${Math.max(0, 1 - age / 2.6)})`;
      ctx.lineWidth = 6;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (mark.kind === "found" && age < 0.6) {
      ctx.strokeStyle = `rgba(217, 79, 38, ${1 - age / 0.6})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 24 + age * 90, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function drawLens(ctx, side) {
  if (!state.lens || !state.pointer || state.pointer.side !== side) return;
  const { x, y } = state.pointer;
  const radius = 58;
  const zoom = 2.0;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(
    state.pictures[side],
    x - radius / zoom, y - radius / zoom, (radius * 2) / zoom, (radius * 2) / zoom,
    x - radius, y - radius, radius * 2, radius * 2,
  );
  ctx.restore();
  ctx.strokeStyle = "#173f35";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#e9b44c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, radius - 4, 0, Math.PI * 2);
  ctx.stroke();
}

function drawCrosshair(ctx, side) {
  const cross = state.crosshair;
  if (!cross.visible || cross.side !== side) return;
  ctx.strokeStyle = "#d94f26";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cross.x, cross.y, 17, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cross.x - 26, cross.y);
  ctx.lineTo(cross.x - 8, cross.y);
  ctx.moveTo(cross.x + 8, cross.y);
  ctx.lineTo(cross.x + 26, cross.y);
  ctx.moveTo(cross.x, cross.y - 26);
  ctx.lineTo(cross.x, cross.y - 8);
  ctx.moveTo(cross.x, cross.y + 8);
  ctx.lineTo(cross.x, cross.y + 26);
  ctx.stroke();
}

function render(now) {
  contexts.forEach((ctx, side) => {
    ctx.clearRect(0, 0, W, H);
    if (state.pictures[side]) ctx.drawImage(state.pictures[side], 0, 0);
    if (state.mode === "paused") {
      ctx.fillStyle = "rgba(23, 63, 53, 0.55)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#fbf5e4";
      ctx.font = "700 34px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("JEDA", W / 2, H / 2);
    }
    for (const diff of scene().differences) {
      if (state.found.has(diff.id)) drawMarker(ctx, diff, now);
    }
    drawMarks(ctx, now);
    drawLens(ctx, side);
    drawCrosshair(ctx, side);
  });
}

let lastTick = performance.now();
function loop(now) {
  const elapsed = (now - lastTick) / 1000;
  lastTick = now;
  if (state.mode === "playing" && !state.shotMode) {
    state.secondsLeft -= elapsed;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      refreshHud();
      timeUp();
    } else if (Math.floor(state.secondsLeft) !== Math.floor(state.secondsLeft + elapsed)) {
      refreshHud();
    }
  }
  render(now);
  requestAnimationFrame(loop);
}

function picturePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvases.forEach((canvas, side) => {
  canvas.addEventListener("pointerdown", (event) => {
    const point = picturePoint(canvas, event);
    state.crosshair = { side, x: point.x, y: point.y, visible: false };
    markAt(point.x, point.y);
  });
  canvas.addEventListener("pointermove", (event) => {
    const point = picturePoint(canvas, event);
    state.pointer = { side, x: point.x, y: point.y };
  });
  canvas.addEventListener("pointerleave", () => {
    if (state.pointer && state.pointer.side === side) state.pointer = null;
  });
  canvas.addEventListener("focus", () => {
    state.crosshair.side = side;
    state.crosshair.visible = true;
  });
});

hintButton.addEventListener("click", useHint);
restartButton.addEventListener("click", restartScene);
pauseButton.addEventListener("click", togglePause);
lensButton.addEventListener("click", () => {
  state.lens = !state.lens;
  lensButton.setAttribute("aria-pressed", String(state.lens));
  say(state.lens ? "Kaca pembesar aktif. Arahkan ke kartu untuk memperbesar detail." : "Kaca pembesar mati.");
});
soundButton.addEventListener("click", () => {
  const next = setSoundEnabled(!soundEnabled());
  soundButton.setAttribute("aria-pressed", String(next));
  say(next ? "Suara menyala." : "Suara mati.");
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "h") useHint();
  else if (key === "p") togglePause();
  else if (key === "r" && state.mode !== "complete" && state.mode !== "finished") restartScene();
  else if (key === "l") lensButton.click();
  else if (key === "m") soundButton.click();
  else if (key.startsWith("arrow")) {
    event.preventDefault();
    const step = event.shiftKey ? 28 : 10;
    state.crosshair.visible = true;
    if (key === "arrowleft") state.crosshair.x = Math.max(0, state.crosshair.x - step);
    if (key === "arrowright") state.crosshair.x = Math.min(W, state.crosshair.x + step);
    if (key === "arrowup") state.crosshair.y = Math.max(0, state.crosshair.y - step);
    if (key === "arrowdown") state.crosshair.y = Math.min(H, state.crosshair.y + step);
  } else if ((key === "enter" || key === " ") && document.activeElement.tagName === "CANVAS") {
    event.preventDefault();
    markAt(state.crosshair.x, state.crosshair.y);
  }
});

// Screenshot staging: ?shot=aurora&found=3 opens that card mid-hunt with
// the first differences already ringed and the clock held still, so the
// maker's screenshots show a real game in progress.
function applyShotMode() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get("shot");
  if (!shot) return false;
  const index = scenes.findIndex((item) => item.id === shot);
  if (index === -1) return false;
  state.shotMode = true;
  loadScene(index);
  const foundCount = Math.min(
    Number(params.get("found") || 3),
    scene().differences.length - 2,
  );
  scene().differences.slice(0, foundCount).forEach((diff, i) => {
    state.found.add(diff.id);
    state.score += 100 * (i + 1);
  });
  state.combo = Math.max(1, foundCount);
  state.secondsLeft = Number(params.get("time") || Math.round(scene().seconds * 0.62));
  state.hints = 2;
  if (params.get("lens") === "1") {
    state.lens = true;
    lensButton.setAttribute("aria-pressed", "true");
    const target = scene().differences[foundCount];
    state.pointer = { side: 1, x: target.x, y: target.y };
  }
  say(`Sisa ${remaining()} perbedaan di ${scene().name}. Teruskan berburu.`);
  refreshHud();
  return true;
}

if (!applyShotMode()) loadScene(0);
requestAnimationFrame(loop);
