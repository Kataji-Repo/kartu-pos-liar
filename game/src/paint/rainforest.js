// Card four: a rainforest canopy over a waterfall. Ten differences,
// the densest card, saved for last so the hunt tightens as it goes.
import { W, H, sky, circle, ellipse, poly, roundRect, strokeLine, curve, flower, speckle, vignette, leaf } from "./common.js";

function toucan(ctx, alt) {
  curve(ctx, [54, 168], [150, 146], [238, 164], "#5d3d2a", 13);
  ellipse(ctx, 126, 126, 34, 44, "#263238", 0.25);
  ellipse(ctx, 138, 138, 20, 30, "#f6ead0", 0.25);
  circle(ctx, 146, 84, 24, "#263238");
  circle(ctx, 140, 92, 13, "#f6ead0");
  poly(ctx, [[162, 70], [228, 88], [164, 104]], "#f2994a");
  poly(ctx, [[204, 82], [228, 88], [206, 96]], alt ? "#2e7fb4" : "#c93b2e");
  circle(ctx, 148, 82, 4.5, "#12312b");
  ellipse(ctx, 104, 128, 16, 34, "#37474f", 0.35);
  poly(ctx, [[104, 164], [88, 226], [112, 228], [124, 168]], "#263238");
  for (const x of [126, 144]) strokeLine(ctx, [[x, 164], [x - 2, 176]], "#8a97a5", 5);
}

function parrot(ctx, alt) {
  curve(ctx, [420, 214], [492, 196], [560, 206], "#5d3d2a", 12);
  ellipse(ctx, 506, 168, 24, 36, "#2a9d6e", 0.2);
  ellipse(ctx, 514, 178, 14, 24, "#f6c453", 0.2);
  circle(ctx, 518, 128, 19, "#35a06c");
  poly(ctx, [[534, 122], [552, 132], [534, 142]], "#f0dfba");
  circle(ctx, 522, 126, 3.6, "#12312b");
  ellipse(ctx, 492, 166, 12, 28, "#177e70", 0.3);
  poly(ctx, [[496, 198], [484, 262], [500, 264], [510, 202]], "#2e7fb4");
  if (!alt) poly(ctx, [[510, 200], [508, 272], [522, 270], [520, 202]], "#c93b2e");
}

function monkey(ctx, alt) {
  curve(ctx, [452, 252], [420, 286], [446, 306], "#8a5a3b", 9);
  ellipse(ctx, 470, 252, 30, 36, "#a96f3d");
  ellipse(ctx, 470, 262, 19, 25, "#e8c39a");
  circle(ctx, 470, 210, 24, "#a96f3d");
  circle(ctx, 470, 216, 17, "#e8c39a");
  circle(ctx, 444, 208, 9, "#a96f3d");
  circle(ctx, 496, 208, 9, "#a96f3d");
  circle(ctx, 462, 212, 3.4, "#3d2c20");
  circle(ctx, 478, 212, 3.4, "#3d2c20");
  curve(ctx, [462, 226], [470, 231], [478, 226], "#8a5a3b", 3.5);
  curve(ctx, [444, 240], [420, 228], [404, 238], "#a96f3d", 11);
  curve(ctx, [496, 240], [516, 254], [512, 278], "#a96f3d", 11);
  const bananas = alt ? [0] : [-16, 0, 16];
  for (const offset of bananas) {
    curve(ctx, [404 + offset, 238], [398 + offset, 262], [414 + offset, 272], "#f6c453", 9);
  }
}

function waterfall(ctx, alt) {
  poly(ctx, [[252, 420], [286, 190], [392, 190], [430, 420]], "#5b7a72");
  poly(ctx, [[300, 420], [318, 196], [366, 196], [384, 420]], "#bfe8f2");
  for (const x of [322, 340, 358]) {
    strokeLine(ctx, [[x, 210], [x - 4, 400]], "rgba(255,255,255,0.75)", 6);
  }
  ellipse(ctx, 342, 406, 92, 24, "#7fc8d8");
  ellipse(ctx, 342, 400, 64, 16, "#bfe8f2");
  for (const [x, y, r] of [[292, 392, 14], [342, 384, 18], [392, 392, 14]]) {
    circle(ctx, x, y, r, "rgba(255,255,255,0.55)");
  }
  if (alt) {
    const bands = ["#ef5d5d", "#f2994a", "#f6c453", "#57b86e", "#4a90c9"];
    bands.forEach((color, i) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(342, 196, 96 - i * 10, Math.PI, Math.PI * 2);
      ctx.stroke();
    });
  }
}

function frog(ctx) {
  leaf(ctx, 150, 348, 104, -0.12, "#2a8a5f");
  ellipse(ctx, 196, 330, 26, 19, "#57b86e");
  circle(ctx, 182, 314, 9, "#57b86e");
  circle(ctx, 210, 314, 9, "#57b86e");
  circle(ctx, 182, 314, 4, "#12312b");
  circle(ctx, 210, 314, 4, "#12312b");
  ellipse(ctx, 196, 340, 15, 10, "#d8f3dc");
  curve(ctx, [184, 332], [196, 338], [208, 332], "#1e6b45", 3.5);
  ellipse(ctx, 168, 346, 14, 7, "#3d9d5c", 0.4);
  ellipse(ctx, 224, 346, 14, 7, "#3d9d5c", -0.4);
}

function stoneFace(ctx, alt) {
  roundRect(ctx, 362, 318, 62, 72, 16, "#7d8b84");
  roundRect(ctx, 362, 318, 62, 16, 8, "#5b7a72");
  circle(ctx, 380, 350, 7, "#263238");
  if (!alt) circle(ctx, 406, 350, 7, "#263238");
  else strokeLine(ctx, [[398, 350], [414, 350]], "#263238", 5);
  poly(ctx, [[393, 356], [386, 372], [400, 372]], "#5b7a72");
  curve(ctx, [378, 382], [393, 388], [408, 382], "#263238", 4);
  leaf(ctx, 366, 322, 44, -2.6, "#2a8a5f");
}

export function paintRainforest(ctx, alt) {
  sky(ctx, [[0, "#cdeac0"], [0.5, "#7fc98f"], [1, "#2a7a5c"]]);
  circle(ctx, 342, 66, 88, "rgba(255,246,200,0.5)");
  poly(ctx, [[0, 420], [0, 300], [140, 262], [260, 318], [430, 286], [560, 330], [560, 420]], "#1e6b4a");
  ellipse(ctx, 90, 430, 220, 70, "#175c3e");
  ellipse(ctx, 500, 434, 220, 66, "#175c3e");

  for (const [x, y, len, angle, color] of [
    [0, 30, 150, 0.5, "#1e7a4f"], [30, 0, 140, 1.0, "#2a9d6e"],
    [560, 20, 150, 2.6, "#1e7a4f"], [530, 0, 130, 2.1, "#35a06c"],
    [0, 150, 110, 0.15, "#2a8a5f"], [560, 130, 110, 2.95, "#2a8a5f"],
  ]) leaf(ctx, x, y, len, angle, color);

  curve(ctx, [250, 0], [238, 60], [252, 118], "#2a7a4f", 6);
  if (!alt) leaf(ctx, 250, 84, 66, 0.45, "#35a06c");
  leaf(ctx, 244, 40, 48, 2.7, "#2a9d6e");
  curve(ctx, [120, 0], [132, 44], [118, 84], "#2a7a4f", 5);
  leaf(ctx, 120, 62, 46, 0.7, "#2a9d6e");

  waterfall(ctx, alt);
  toucan(ctx, alt);
  parrot(ctx, alt);
  monkey(ctx, alt);

  ellipse(ctx, 424, 88, 20, 13, "#7a5fa8", -0.6);
  ellipse(ctx, 456, 88, 20, 13, "#7a5fa8", 0.6);
  ellipse(ctx, 428, 108, 15, 10, "#9a7fc4", 0.5);
  ellipse(ctx, 452, 108, 15, 10, "#9a7fc4", -0.5);
  if (!alt) {
    for (const [x, y] of [[420, 84], [460, 84], [428, 108], [452, 108]]) circle(ctx, x, y, 4.5, "#ffd873");
  }
  ellipse(ctx, 440, 98, 5, 17, "#3d2c5c");
  curve(ctx, [440, 82], [430, 68], [420, 66], "#3d2c5c", 3);
  curve(ctx, [440, 82], [450, 68], [460, 66], "#3d2c5c", 3);

  if (!alt) frog(ctx);
  else leaf(ctx, 150, 348, 104, -0.12, "#2a8a5f");

  flower(ctx, 84, 356, 17, alt ? "#f6c453" : "#ef5d8f", alt ? "#c93b2e" : "#ffd873");
  curve(ctx, [84, 372], [80, 394], [84, 410], "#1e7a4f", 6);
  flower(ctx, 140, 392, 12, "#f28bb4", "#ffd873");
  flower(ctx, 486, 376, 13, "#ffffff", "#f6c453");

  const mushrooms = alt ? [[286, 384], [322, 390]] : [[272, 390], [300, 378], [328, 390]];
  for (const [x, y] of mushrooms) {
    roundRect(ctx, x - 5, y, 10, 20, 4, "#f6ead0");
    ctx.fillStyle = "#c93b2e";
    ctx.beginPath();
    ctx.arc(x, y + 2, 17, Math.PI, Math.PI * 2);
    ctx.fill();
    circle(ctx, x - 6, y - 7, 3, "#fff6e8");
    circle(ctx, x + 6, y - 10, 2.4, "#fff6e8");
  }

  stoneFace(ctx, alt);
  speckle(ctx, 53, 70, { x: 0, y: 330, w: W, h: 84 }, ["#2a9d6e", "#8fce9e", "#175c3e"], 2.2);
  vignette(ctx, "rgba(10, 54, 36, 0.24)");
}

export const rainforestDifferences = [
  { id: "toucan-beak", x: 212, y: 89, r: 34, label: "Ujung paruh tukan berubah" },
  { id: "butterfly-spots", x: 440, y: 96, r: 38, label: "Bintik kupu-kupu hilang" },
  { id: "parrot-feather", x: 515, y: 238, r: 36, label: "Bulu ekor nuri hilang" },
  { id: "bananas", x: 404, y: 254, r: 40, label: "Pisang monyet berkurang" },
  { id: "frog", x: 196, y: 330, r: 40, label: "Katak di daun hilang" },
  { id: "vine-leaf", x: 282, y: 98, r: 32, label: "Daun sulur hilang" },
  { id: "rainbow", x: 342, y: 112, r: 46, label: "Pelangi muncul di air terjun" },
  { id: "flower-color", x: 84, y: 356, r: 34, label: "Bunga berganti warna" },
  { id: "mushrooms", x: 300, y: 384, r: 42, label: "Jamur berkurang satu" },
  { id: "stone-eye", x: 406, y: 350, r: 30, label: "Mata batu terpejam" },
];
