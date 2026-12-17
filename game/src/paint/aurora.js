// Card two: a cabin under the aurora. One card keeps the moon whole,
// the other loses a star, a window light, and a puff of chimney smoke.
import { W, H, sky, circle, ellipse, poly, roundRect, strokeLine, curve, star, speckle, vignette, pine, seeded } from "./common.js";

function auroraRibbon(ctx, baseY, color, wave) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-20, baseY);
  for (let x = -20; x <= W + 20; x += 40) {
    ctx.lineTo(x, baseY + Math.sin((x + wave) / 90) * 26);
  }
  for (let x = W + 20; x >= -20; x -= 40) {
    ctx.lineTo(x, baseY + 58 + Math.sin((x + wave) / 90) * 26);
  }
  ctx.closePath();
  ctx.fill();
}

function cabin(ctx, alt) {
  for (const [x, y, r] of alt ? [[214, 196, 13]] : [[206, 204, 11], [220, 186, 14], [240, 166, 17]]) {
    circle(ctx, x, y, r, "rgba(240,246,250,0.85)");
    circle(ctx, x + r * 0.7, y + 3, r * 0.7, "rgba(240,246,250,0.7)");
  }
  roundRect(ctx, 202, 218, 22, 42, 3, "#6b4a35");
  roundRect(ctx, 196, 212, 34, 10, 4, "#eaf4f8");
  roundRect(ctx, 118, 262, 150, 96, 5, "#8a5a3b");
  for (let i = 0; i < 5; i += 1) {
    strokeLine(ctx, [[122, 280 + i * 17], [264, 280 + i * 17]], "#71482e", 3);
  }
  poly(ctx, [[104, 268], [193, 204], [282, 268]], "#5d3d2a");
  poly(ctx, [[104, 268], [193, 204], [282, 268], [266, 268], [193, 218], [120, 268]], "#f2f8fb");
  roundRect(ctx, 150, 278, 52, 48, 4, "#5d3d2a");
  roundRect(ctx, 156, 284, 40, 36, 3, alt ? "#33475c" : "#ffd873");
  if (!alt) {
    ellipse(ctx, 176, 302, 26, 22, "rgba(255, 205, 90, 0.35)");
    poly(ctx, [[164, 320], [176, 296], [188, 320]], "#b23a18");
    circle(ctx, 176, 306, 5, "#fff3c4");
  }
  strokeLine(ctx, [[176, 284], [176, 320]], "#5d3d2a", 4);
  strokeLine(ctx, [[156, 302], [196, 302]], "#5d3d2a", 4);
  roundRect(ctx, 222, 292, 34, 66, 4, "#6b4a35");
  circle(ctx, 248, 326, 3.5, "#e9b44c");
  roundRect(ctx, 214, 282, 50, 12, 5, "#f2f8fb");
}

function sled(ctx, alt) {
  const body = alt ? "#2e6fb4" : "#c93b2e";
  curve(ctx, [306, 376], [344, 386], [392, 372], "#8a5a3b", 6);
  curve(ctx, [392, 372], [404, 366], [402, 354], "#8a5a3b", 6);
  for (const x of [322, 352, 380]) strokeLine(ctx, [[x, 358], [x - 3, 378]], "#71482e", 6);
  roundRect(ctx, 306, 346, 88, 16, 8, body);
  roundRect(ctx, 318, 330, 58, 20, 8, body);
  roundRect(ctx, 330, 318, 34, 16, 6, "#e9b44c");
  strokeLine(ctx, [[394, 352], [424, 340]], "#5d3d2a", 4);
}

function fox(ctx, alt) {
  ellipse(ctx, 438, 360, 34, 20, "#e07b39");
  circle(ctx, 472, 344, 17, "#e07b39");
  poly(ctx, [[460, 334], [456, 316], [470, 328]], "#c95f26");
  poly(ctx, [[476, 330], [482, 314], [488, 330]], "#c95f26");
  poly(ctx, [[484, 344], [500, 352], [484, 358]], "#f6e3c8");
  circle(ctx, 498, 351, 3.5, "#263238");
  circle(ctx, 476, 342, 3, "#263238");
  for (const x of [420, 452]) roundRect(ctx, x, 372, 9, 22, 4, "#c95f26");
  ctx.save();
  ctx.translate(406, 356);
  ctx.rotate(-0.5);
  ellipse(ctx, -18, 0, 30, 14, "#e07b39");
  ellipse(ctx, -42, 0, 14, 11, alt ? "#e07b39" : "#fff6e8");
  ctx.restore();
}

function lanternPost(ctx, alt) {
  roundRect(ctx, 514, 262, 8, 104, 4, "#3d4a52");
  curve(ctx, [518, 266], [500, 250], [486, 262], "#3d4a52", 6);
  if (!alt) ellipse(ctx, 518, 292, 34, 34, "rgba(255, 205, 90, 0.30)");
  roundRect(ctx, 504, 272, 28, 38, 6, "#263238");
  roundRect(ctx, 509, 278, 18, 26, 4, alt ? "#5b6b74" : "#ffd873");
  if (!alt) circle(ctx, 518, 291, 6, "#fff3c4");
  poly(ctx, [[500, 274], [518, 260], [536, 274]], "#263238");
  ellipse(ctx, 518, 260, 16, 6, "#f2f8fb");
}

export function paintAurora(ctx, alt) {
  sky(ctx, [[0, "#0d2138"], [0.55, "#1c4460"], [1, "#2e6b7a"]]);
  const random = seeded(19);
  for (let i = 0; i < 110; i += 1) {
    const x = random() * W;
    const y = random() * 240;
    circle(ctx, x, y, 0.8 + random() * 1.7, `rgba(255,255,255,${0.45 + random() * 0.55})`);
  }
  auroraRibbon(ctx, 36, "rgba(64, 224, 160, 0.34)", 0);
  auroraRibbon(ctx, 78, "rgba(64, 190, 224, 0.24)", 70);
  auroraRibbon(ctx, 8, "rgba(150, 110, 230, 0.20)", 140);

  if (alt) {
    circle(ctx, 472, 66, 27, "#f6ead0");
    circle(ctx, 462, 58, 5, "#e3d2ac");
    circle(ctx, 482, 76, 4, "#e3d2ac");
  } else {
    circle(ctx, 472, 66, 27, "#f6ead0");
    circle(ctx, 488, 56, 24, "#142f47");
  }
  if (!alt) {
    star(ctx, 252, 58, 13, "#ffe9a8", 4);
    circle(ctx, 252, 58, 3.5, "#ffffff");
  }

  poly(ctx, [[0, 292], [110, 196], [210, 282], [330, 188], [450, 280], [560, 220], [560, 420], [0, 420]], "#274b63");
  poly(ctx, [[84, 224], [110, 196], [138, 226], [120, 232], [108, 220], [96, 234]], "#eaf4f8");
  poly(ctx, [[302, 216], [330, 188], [360, 218], [342, 224], [328, 212], [316, 226]], "#eaf4f8");
  ellipse(ctx, 280, 446, 380, 92, "#eef6fa");
  ellipse(ctx, 80, 416, 190, 52, "#ffffff");
  speckle(ctx, 23, 90, { x: 0, y: 344, w: W, h: 70 }, ["#d7e9f2", "#ffffff"], 2);

  pine(ctx, 36, 372, 150, "#4a3527", "#17594a", "#eaf4f8");
  pine(ctx, 306, 352, 118, "#4a3527", "#1c6b57", "#eaf4f8");
  pine(ctx, 540, 386, 132, "#4a3527", "#17594a", "#eaf4f8");
  if (alt) pine(ctx, 66, 386, 92, "#4a3527", "#1c6b57", "#eaf4f8");

  cabin(ctx, alt);
  sled(ctx, alt);
  fox(ctx, alt);
  lanternPost(ctx, alt);

  for (const [x, y] of [[120, 392], [150, 402], [268, 398], [300, 408]]) {
    ellipse(ctx, x, y, 10, 4, "#cfe3ee");
  }
  vignette(ctx, "rgba(6, 24, 38, 0.28)");
}

export const auroraDifferences = [
  { id: "moon-shape", x: 472, y: 66, r: 38, label: "Bulan menjadi penuh" },
  { id: "bright-star", x: 252, y: 58, r: 28, label: "Bintang terang hilang" },
  { id: "cabin-window", x: 176, y: 302, r: 36, label: "Lampu jendela padam" },
  { id: "chimney-smoke", x: 222, y: 188, r: 40, label: "Asap cerobong berkurang" },
  { id: "extra-pine", x: 66, y: 340, r: 42, label: "Pohon pinus tambahan" },
  { id: "sled-color", x: 350, y: 350, r: 48, label: "Kereta salju berganti warna" },
  { id: "fox-tail", x: 372, y: 374, r: 36, label: "Ujung ekor rubah berubah" },
  { id: "lantern-light", x: 518, y: 292, r: 36, label: "Lentera jalan padam" },
];
