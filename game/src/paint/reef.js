// Card one: a morning reef. The altered card changes a fish's stripes,
// grows one bubble, winks the turtle, and quietly rearranges the seabed.
import { W, H, sky, circle, ellipse, poly, roundRect, strokeLine, curve, star, speckle, vignette, seeded } from "./common.js";

function fish(ctx, x, y, size, body, stripe, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  poly(ctx, [[-size * 0.7, 0], [-size * 1.25, -size * 0.55], [-size * 1.25, size * 0.55]], stripe);
  ellipse(ctx, 0, 0, size, size * 0.58, body);
  for (const offset of [-0.35, 0.05, 0.45]) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.58, 0, 0, Math.PI * 2);
    ctx.clip();
    roundRect(ctx, offset * size - size * 0.11, -size * 0.6, size * 0.22, size * 1.2, size * 0.1, stripe);
    ctx.restore();
  }
  poly(ctx, [[-size * 0.1, -size * 0.5], [size * 0.35, -size * 0.95], [size * 0.55, -size * 0.42]], stripe);
  circle(ctx, size * 0.62, -size * 0.14, size * 0.11, "#12312b");
  circle(ctx, size * 0.66, -size * 0.18, size * 0.04, "#ffffff");
  ctx.restore();
}

function seaweed(ctx, x, base, height, color, sway) {
  for (let i = -1; i <= 1; i += 1) {
    const topX = x + i * 13 + sway;
    curve(ctx, [x + i * 11, base], [x + i * 16 - sway, base - height * 0.55], [topX, base - height], color, 8);
    ellipse(ctx, topX, base - height, 7, 13, color, sway * 0.02);
  }
}

function coralBranch(ctx, x, base, color, tip) {
  const branches = [
    [[x, base], [x - 4, base - 46], [x - 26, base - 78]],
    [[x, base], [x + 3, base - 58], [x + 8, base - 96]],
    [[x, base], [x + 16, base - 40], [x + 34, base - 66]],
    [[x - 12, base - 52], [x - 34, base - 70], [x - 42, base - 96]],
  ];
  for (const points of branches) {
    strokeLine(ctx, points, color, 13);
    const end = points[points.length - 1];
    circle(ctx, end[0], end[1], 8, tip);
  }
}

function turtle(ctx, alt) {
  ellipse(ctx, 318, 196, 34, 15, "#3d8b6d", 0.7);
  ellipse(ctx, 352, 128, 30, 13, "#3d8b6d", -0.5);
  ellipse(ctx, 348, 162, 78, 52, "#2f7d5f");
  ellipse(ctx, 348, 158, 66, 42, "#57a773");
  for (const [x, y, r] of [[318, 140, 17], [356, 132, 19], [388, 152, 16], [332, 176, 18], [372, 182, 15]]) {
    ctx.strokeStyle = "#2f7d5f";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, x, y, 4, "#8fce9e");
  }
  ellipse(ctx, 424, 146, 25, 20, "#57a773");
  if (alt) {
    curve(ctx, [424, 140], [432, 146], [440, 140], "#12312b", 4);
  } else {
    circle(ctx, 432, 140, 5.5, "#12312b");
    circle(ctx, 434, 138, 2, "#ffffff");
  }
  curve(ctx, [432, 156], [440, 160], [446, 154], "#2f7d5f", 3.5);
  ellipse(ctx, 398, 206, 30, 13, "#3d8b6d", 0.55);
}

function chest(ctx, alt) {
  roundRect(ctx, 386, 338, 72, 42, 6, "#8a5a33");
  roundRect(ctx, 386, 354, 72, 7, 3, "#6e4525");
  roundRect(ctx, 414, 338, 16, 42, 3, "#e9b44c");
  if (alt) {
    ctx.save();
    ctx.translate(386, 340);
    ctx.rotate(-0.62);
    roundRect(ctx, 0, -26, 72, 28, 12, "#a06a3b");
    roundRect(ctx, 28, -26, 16, 28, 3, "#e9b44c");
    ctx.restore();
    for (const [x, y] of [[402, 336], [420, 330], [438, 336], [411, 326], [430, 324]]) {
      circle(ctx, x, y, 8, "#f6c453");
      circle(ctx, x - 2, y - 2, 2.5, "#ffe29a");
    }
  } else {
    roundRect(ctx, 386, 314, 72, 28, 13, "#a06a3b");
    roundRect(ctx, 414, 314, 16, 28, 3, "#e9b44c");
  }
  roundRect(ctx, 414, 348, 16, 18, 4, "#f6c453");
  circle(ctx, 422, 356, 3.5, "#6e4525");
}

function clam(ctx, alt) {
  ellipse(ctx, 268, 378, 42, 15, "#7a5fa8");
  if (alt) {
    ctx.save();
    ctx.translate(232, 368);
    ctx.rotate(-0.5);
    ellipse(ctx, 36, 0, 42, 15, "#9a7fc4");
    ctx.restore();
    circle(ctx, 268, 360, 13, "#fff6e8");
    circle(ctx, 263, 355, 4.5, "#ffffff");
  } else {
    ellipse(ctx, 268, 366, 42, 16, "#9a7fc4");
    for (const offset of [-26, -9, 9, 26]) {
      curve(ctx, [268 + offset, 354], [268 + offset * 1.15, 366], [268 + offset, 378], "#7a5fa8", 4);
    }
  }
}

export function paintReef(ctx, alt) {
  sky(ctx, [[0, "#8fd8dd"], [0.45, "#2e9db4"], [1, "#166b87"]]);

  ctx.fillStyle = "rgba(255, 248, 205, 0.20)";
  for (const x of [70, 190, 330, 470]) {
    poly(ctx, [[x, 0], [x + 46, 0], [x + 110, 300], [x + 30, 300]], "rgba(255,248,205,0.16)");
  }
  ellipse(ctx, 90, 24, 130, 26, "rgba(255,255,255,0.35)");
  ellipse(ctx, 430, 16, 160, 22, "rgba(255,255,255,0.28)");

  poly(ctx, [[0, 300], [90, 238], [190, 292], [300, 250], [430, 298], [560, 262], [560, 420], [0, 420]], "#1d7f96");
  ellipse(ctx, 280, 438, 360, 78, "#eed9a4");
  ellipse(ctx, 90, 420, 180, 48, "#f4e3b2");
  speckle(ctx, 41, 130, { x: 0, y: 356, w: W, h: 60 }, ["#d9bd7f", "#fff0c2", "#c9a961"], 2);

  seaweed(ctx, 52, 392, 118, "#1e7a5a", 16);
  seaweed(ctx, 150, 400, 82, "#2a9d6e", -10);
  seaweed(ctx, 516, 398, 104, "#1e7a5a", -14);
  coralBranch(ctx, 96, 398, "#ef7d54", "#ffc46b");
  coralBranch(ctx, 506, 392, alt ? "#2a9d8f" : "#ef5d8f", alt ? "#a7e8d8" : "#ffc2d4");
  for (const [x, y, r, c] of [[196, 392, 20, "#ef5d8f"], [220, 398, 15, "#f28bb4"], [338, 396, 17, "#ef7d54"]]) {
    ellipse(ctx, x, y, r, r * 0.55, c);
    circle(ctx, x, y - 4, 4, "#ffe29a");
  }

  const random = seeded(7);
  for (let i = 0; i < 26; i += 1) {
    const x = 20 + random() * 520;
    const y = 36 + random() * 280;
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 3 + random() * 6, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (alt) {
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(302, 84, 19, 0, Math.PI * 2);
    ctx.stroke();
    ellipse(ctx, 295, 76, 6, 4, "rgba(255,255,255,0.75)", -0.6);
  }

  fish(ctx, 118, 148, 34, "#f6a83b", alt ? "#7a5fa8" : "#d94f26");
  fish(ctx, 196, 104, 20, "#57b8c9", "#177e70");
  fish(ctx, 84, 228, 18, "#f28bb4", "#c94f7c", -1);
  fish(ctx, 470, 116, 22, "#f6c453", "#d94f26", -1);
  fish(ctx, 512, 190, 16, "#8fd8dd", "#2e7fb4", -1);
  fish(ctx, 238, 252, 15, "#a7e8d8", "#177e70");

  turtle(ctx, alt);
  chest(ctx, alt);
  clam(ctx, alt);
  if (!alt) {
    star(ctx, 176, 368, 21, "#ef7d54");
    circle(ctx, 176, 368, 5, "#ffc46b");
    for (const [x, y] of [[164, 360], [188, 360], [176, 382]]) circle(ctx, x, y, 2.6, "#c94f2e");
  }
  ellipse(ctx, 60, 404, 34, 12, "#8a97a5");
  ellipse(ctx, 486, 408, 42, 13, "#7d8b99");
  vignette(ctx, "rgba(8, 52, 66, 0.22)");
}

export const reefDifferences = [
  { id: "fish-stripes", x: 118, y: 148, r: 40, label: "Garis ikan berubah warna" },
  { id: "big-bubble", x: 302, y: 84, r: 30, label: "Gelembung besar muncul" },
  { id: "turtle-eye", x: 432, y: 142, r: 30, label: "Mata penyu berkedip" },
  { id: "starfish", x: 176, y: 368, r: 32, label: "Bintang laut hilang" },
  { id: "clam-pearl", x: 268, y: 362, r: 42, label: "Kerang membuka mutiaranya" },
  { id: "coral-color", x: 506, y: 330, r: 44, label: "Karang berganti warna" },
  { id: "chest-lid", x: 422, y: 344, r: 44, label: "Peti harta terbuka" },
];
