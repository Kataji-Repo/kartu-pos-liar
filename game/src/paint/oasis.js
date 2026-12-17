// Card three: a caravan resting at an oasis. The differences hide in
// cloth, fruit, flags and one jar that may or may not be by the tent.
import { W, H, sky, circle, ellipse, poly, roundRect, strokeLine, curve, bird, flower, speckle, vignette, leaf } from "./common.js";

function palm(ctx, x, base, height, lean) {
  curve(ctx, [x, base], [x + lean * 0.4, base - height * 0.6], [x + lean, base - height], "#8a5a3b", 15);
  for (let i = 0; i < 5; i += 1) {
    const t = 0.18 + i * 0.17;
    const px = x + lean * t * t;
    const py = base - height * t;
    curve(ctx, [px - 9, py], [px, py + 5], [px + 9, py], "#71482e", 3.5);
  }
  const topX = x + lean;
  const topY = base - height;
  for (const angle of [-2.75, -2.25, -1.75, -1.2, -0.65, -0.15]) {
    leaf(ctx, topX, topY, 92, angle, "#2a8a5f");
    leaf(ctx, topX, topY, 72, angle + 0.22, "#35a06c");
  }
  return [topX, topY];
}

function tent(ctx, alt) {
  poly(ctx, [[84, 352], [176, 196], [272, 352]], "#f0dfba");
  poly(ctx, [[176, 196], [272, 352], [214, 352]], "#e2cda0");
  poly(ctx, [[146, 352], [176, 262], [208, 352]], "#6b4a35");
  poly(ctx, [[162, 352], [176, 292], [192, 352]], "#3d2c20");
  strokeLine(ctx, [[176, 196], [176, 150]], "#6b4a35", 5);
  if (alt) {
    roundRect(ctx, 176, 150, 42, 24, 3, "#177e70");
    circle(ctx, 197, 162, 6, "#f6ead0");
  } else {
    poly(ctx, [[176, 148], [224, 162], [176, 178]], "#c93b2e");
    circle(ctx, 190, 163, 5, "#f6ead0");
  }
  for (const x of [104, 136, 216, 248]) {
    strokeLine(ctx, [[x, 330], [x - 14, 362]], "#8a6a45", 3);
  }
  if (!alt) ellipse(ctx, 222, 258, 26, 26, "rgba(255,205,90,0.32)");
  strokeLine(ctx, [[208, 224], [222, 240]], "#6b4a35", 3.5);
  roundRect(ctx, 211, 240, 22, 30, 5, "#3d2c20");
  roundRect(ctx, 215, 245, 14, 20, 3, alt ? "#8a97a5" : "#ffd873");
}

function camel(ctx, alt) {
  for (const [x, bend] of [[292, 6], [322, -4], [392, 4], [420, -6]]) {
    strokeLine(ctx, [[x, 300], [x + bend, 338], [x + bend - 2, 374]], "#c98d54", 13);
    ellipse(ctx, x + bend - 2, 378, 11, 5, "#a96f3d");
  }
  curve(ctx, [282, 262], [264, 292], [272, 322], "#c98d54", 10);
  ellipse(ctx, 356, 272, 82, 42, "#dda15e");
  ellipse(ctx, 330, 238, 34, 30, "#dda15e");
  ellipse(ctx, 386, 240, 32, 28, "#dda15e");
  curve(ctx, [424, 258], [452, 224], [458, 190], "#dda15e", 26);
  ellipse(ctx, 466, 182, 26, 16, "#dda15e", 0.25);
  ellipse(ctx, 486, 190, 15, 10, "#c98d54", 0.3);
  circle(ctx, 492, 188, 2.6, "#5d3d2a");
  circle(ctx, 462, 176, 4, "#3d2c20");
  poly(ctx, [[446, 168], [440, 150], [454, 160]], "#c98d54");
  curve(ctx, [452, 196], [462, 202], [474, 198], "#a96f3d", 3.5);

  const blanket = alt ? "#177e70" : "#c93b2e";
  const trim = alt ? "#f6c453" : "#f6ead0";
  roundRect(ctx, 316, 222, 82, 58, 10, blanket);
  for (let i = 0; i < 4; i += 1) {
    strokeLine(ctx, [[322, 236 + i * 12], [392, 236 + i * 12]], trim, 4);
  }
  for (const x of [332, 356, 380]) {
    poly(ctx, [[x, 242], [x + 8, 254], [x, 266], [x - 8, 254]], trim);
  }
  roundRect(ctx, 336, 204, 44, 24, 8, "#8a5a3b");
  roundRect(ctx, 344, 196, 28, 14, 6, "#6b4a35");
}

function jar(ctx) {
  ellipse(ctx, 116, 362, 24, 30, "#b4552d");
  roundRect(ctx, 104, 326, 24, 16, 6, "#96431f");
  ellipse(ctx, 116, 326, 15, 6, "#6e3418");
  curve(ctx, [96, 350], [84, 362], [96, 376], "#96431f", 6);
  curve(ctx, [136, 350], [148, 362], [136, 376], "#96431f", 6);
  strokeLine(ctx, [[96, 356], [136, 356]], "#f6c453", 5);
  strokeLine(ctx, [[98, 372], [134, 372]], "#f6ead0", 4);
}

export function paintOasis(ctx, alt) {
  sky(ctx, [[0, "#f7c873"], [0.5, "#f6dfae"], [1, "#eed9a4"]]);
  circle(ctx, 86, 72, alt ? 46 : 33, "#f2994a");
  circle(ctx, 86, 72, alt ? 36 : 25, "#ffc46b");
  bird(ctx, 300, 66, 1, "#8a5a3b");
  bird(ctx, 348, 88, 0.75, "#8a5a3b");
  bird(ctx, 196, 52, 0.65, "#a96f3d");

  poly(ctx, [[0, 300], [150, 238], [330, 292], [470, 244], [560, 288], [560, 420], [0, 420]], "#e8c07a");
  poly(ctx, [[0, 348], [190, 300], [390, 344], [560, 316], [560, 420], [0, 420]], "#dda95e");
  ellipse(ctx, 452, 392, 128, 34, "#3fa7a0");
  ellipse(ctx, 452, 386, 108, 26, "#57bcb2");
  for (const [x, y, w] of [[404, 384, 44], [462, 396, 58], [500, 380, 34]]) {
    curve(ctx, [x - w / 2, y], [x, y - 6], [x + w / 2, y], "rgba(255,255,255,0.65)", 4);
  }
  speckle(ctx, 31, 120, { x: 0, y: 320, w: W, h: 94 }, ["#c98d54", "#f6dfae", "#b57f45"], 2);

  const [palmX, palmY] = palm(ctx, 486, 368, 238, -34);
  palm(ctx, 42, 378, 176, 26);
  const coconuts = alt ? [[palmX - 8, palmY + 18]] : [[palmX - 16, palmY + 16], [palmX + 4, palmY + 22], [palmX + 18, palmY + 12]];
  for (const [x, y] of coconuts) {
    circle(ctx, x, y, 11, "#6b4a35");
    circle(ctx, x - 3, y - 3, 3.5, "#8a6a45");
  }
  if (alt) {
    ellipse(ctx, 486, 104, 17, 11, "#2e7fb4", -0.3);
    circle(ctx, 500, 96, 9, "#2e7fb4");
    poly(ctx, [[508, 96], [520, 100], [508, 104]], "#f2994a");
    poly(ctx, [[472, 108], [452, 120], [474, 118]], "#1c5d86");
    circle(ctx, 502, 94, 2.4, "#12312b");
  }

  tent(ctx, alt);
  camel(ctx, alt);
  if (!alt) jar(ctx);

  roundRect(ctx, 196, 366, 112, 26, 5, "#8a3b4f");
  for (let i = 0; i < 5; i += 1) {
    strokeLine(ctx, [[206 + i * 22, 368], [206 + i * 22, 390]], alt ? "#57bcb2" : "#f6c453", 6);
  }
  roundRect(ctx, 196, 366, 112, 6, 3, "#6e2c3e");

  roundRect(ctx, 502, 300, 20, 74, 10, "#2a8a5f");
  roundRect(ctx, 478, 318, 16, 42, 8, "#2a8a5f");
  roundRect(ctx, 478, 318, 34, 14, 7, "#2a8a5f");
  roundRect(ctx, 526, 330, 15, 36, 7, "#35a06c");
  roundRect(ctx, 512, 330, 29, 13, 6, "#35a06c");
  if (!alt) flower(ctx, 512, 292, 10, "#ef5d8f", "#ffd873");
  for (const [x, y] of [[508, 330], [516, 352], [486, 340]]) circle(ctx, x, y, 2.2, "#d8f3dc");

  for (const x of [356, 392, 428]) {
    curve(ctx, [x, 404], [x - 8, 386], [x - 16, 378], "#2a8a5f", 5);
    curve(ctx, [x, 404], [x + 4, 384], [x + 14, 376], "#35a06c", 5);
  }
  vignette(ctx, "rgba(120, 66, 20, 0.18)");
}

export const oasisDifferences = [
  { id: "sun-size", x: 86, y: 72, r: 52, label: "Matahari membesar" },
  { id: "tent-flag", x: 196, y: 162, r: 36, label: "Bendera tenda berganti" },
  { id: "coconuts", x: 452, y: 148, r: 38, label: "Kelapa berkurang" },
  { id: "palm-bird", x: 490, y: 104, r: 34, label: "Burung hinggap di palem" },
  { id: "camel-blanket", x: 356, y: 250, r: 50, label: "Selimut unta berganti warna" },
  { id: "tent-lantern", x: 222, y: 256, r: 32, label: "Lentera tenda padam" },
  { id: "clay-jar", x: 116, y: 360, r: 38, label: "Kendi tanah hilang" },
  { id: "rug-stripes", x: 252, y: 378, r: 48, label: "Garis karpet berganti warna" },
  { id: "cactus-flower", x: 512, y: 292, r: 32, label: "Bunga kaktus hilang" },
];
