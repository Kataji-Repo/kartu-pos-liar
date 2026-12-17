// Shared brushwork for every postcard. Each painter draws in a fixed
// 560 by 420 picture space, so a difference keeps one address on both
// cards no matter how wide the browser stretches the canvas.

export const W = 560;
export const H = 420;

export function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function sky(ctx, stops) {
  const gradient = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function strokeLine(ctx, points, color, width, cap = "round") {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.stroke();
}

export function curve(ctx, from, control, to, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(from[0], from[1]);
  ctx.quadraticCurveTo(control[0], control[1], to[0], to[1]);
  ctx.stroke();
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, color);
  ellipse(ctx, x - 28 * scale, y + 5 * scale, 28 * scale, 13 * scale, color);
  ellipse(ctx, x + 30 * scale, y + 5 * scale, 30 * scale, 14 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 11 * scale, 26 * scale, 15 * scale, color);
}

export function bird(ctx, x, y, scale, color) {
  curve(ctx, [x - 14 * scale, y], [x - 6 * scale, y - 9 * scale], [x, y], color, 3 * scale);
  curve(ctx, [x, y], [x + 6 * scale, y - 9 * scale], [x + 14 * scale, y], color, 3 * scale);
}

export function star(ctx, x, y, r, color, points = 5) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function speckle(ctx, seed, count, area, colors, maxR = 2.4) {
  const random = seeded(seed);
  for (let i = 0; i < count; i += 1) {
    const x = area.x + random() * area.w;
    const y = area.y + random() * area.h;
    const r = 0.8 + random() * maxR;
    circle(ctx, x, y, r, colors[i % colors.length]);
  }
}

export function vignette(ctx, color = "rgba(20, 40, 34, 0.16)") {
  const gradient = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.86);
  gradient.addColorStop(0, "rgba(0,0,0,0)");
  gradient.addColorStop(1, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
}

export function pine(ctx, x, y, height, trunk, needles, snow) {
  roundRect(ctx, x - 4, y - height * 0.18, 8, height * 0.2, 3, trunk);
  const tiers = 3;
  for (let i = 0; i < tiers; i += 1) {
    const tierY = y - height * (0.16 + i * 0.26);
    const half = height * (0.3 - i * 0.07);
    poly(ctx, [[x - half, tierY], [x + half, tierY], [x, tierY - height * 0.38]], needles);
    if (snow) {
      poly(ctx, [[x - half * 0.55, tierY - height * 0.12], [x + half * 0.2, tierY - height * 0.12], [x, tierY - height * 0.38]], snow);
    }
  }
}

export function leaf(ctx, x, y, length, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.5, -length * 0.32, length, 0);
  ctx.quadraticCurveTo(length * 0.5, length * 0.32, 0, 0);
  ctx.fill();
  strokeLine(ctx, [[2, 0], [length - 3, 0]], "rgba(0,0,0,0.18)", 2);
  ctx.restore();
}

export function flower(ctx, x, y, r, petal, center) {
  for (let i = 0; i < 6; i += 1) {
    const angle = (i * Math.PI) / 3;
    ellipse(ctx, x + Math.cos(angle) * r, y + Math.sin(angle) * r, r * 0.72, r * 0.45, petal, angle);
  }
  circle(ctx, x, y, r * 0.45, center);
}
