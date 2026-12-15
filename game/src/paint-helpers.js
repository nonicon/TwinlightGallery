// Shared drawing primitives for the three gallery paintings.
// Every scene is painted with plain canvas shapes — no image assets at all.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function label(ctx, text, x, y, size, fill, align = "center", weight = "700") {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}

export function verticalGradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

// A soft flat-bottomed cloud made of overlapping puffs.
export function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, 22 * s, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(x + 24 * s, y - 13 * s, 27 * s, Math.PI * 0.95, Math.PI * 1.95);
  ctx.arc(x + 52 * s, y - 6 * s, 21 * s, Math.PI * 1.1, Math.PI * 0.45);
  ctx.closePath();
  ctx.fill();
}

// A distant bird: two shallow arcs.
export function bird(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.9);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.1, Math.PI * 1.85);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.2 * s;
  ctx.lineCap = "round";
  ctx.stroke();
}

// A four-point sparkle star.
export function sparkle(ctx, x, y, r, fill) {
  poly(ctx, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
             [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], fill);
}

// A sitting cat silhouette with ears, tail and optional chest patch.
export function sittingCat(ctx, x, y, s, body, patch) {
  ellipse(ctx, x, y, 20 * s, 24 * s, body);                       // body
  circle(ctx, x, y - 30 * s, 15 * s, body);                       // head
  poly(ctx, [[x - 13 * s, y - 38 * s], [x - 15 * s, y - 54 * s], [x - 3 * s, y - 44 * s]], body);
  poly(ctx, [[x + 13 * s, y - 38 * s], [x + 15 * s, y - 54 * s], [x + 3 * s, y - 44 * s]], body);
  ctx.beginPath();                                                // tail curling round
  ctx.arc(x + 16 * s, y + 14 * s, 15 * s, -0.4, Math.PI * 0.95);
  ctx.strokeStyle = body;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  if (patch) ellipse(ctx, x, y + 6 * s, 9 * s, 14 * s, patch);    // chest patch
  circle(ctx, x - 5 * s, y - 32 * s, 1.8 * s, "#20222e");         // eyes
  circle(ctx, x + 5 * s, y - 32 * s, 1.8 * s, "#20222e");
  poly(ctx, [[x - 2.4 * s, y - 26 * s], [x + 2.4 * s, y - 26 * s], [x, y - 23 * s]], "#e58aa5");
}

// A potted plant with a fan of leaves; leafCount lets a difference hide one.
export function pottedPlant(ctx, x, y, s, leafCount, leafColor) {
  for (let i = 0; i < leafCount; i++) {
    const a = -Math.PI / 2 + (i - (leafCount - 1) / 2) * 0.42;
    const lx = x + Math.cos(a) * 34 * s;
    const ly = y - 26 * s + Math.sin(a) * 34 * s;
    ellipse(ctx, lx, ly, 9 * s, 20 * s, leafColor, a + Math.PI / 2);
    line(ctx, x, y - 24 * s, lx, ly, "#2c6e3f", 2.4 * s);
  }
  poly(ctx, [[x - 20 * s, y - 26 * s], [x + 20 * s, y - 26 * s], [x + 14 * s, y + 8 * s], [x - 14 * s, y + 8 * s]], "#b45a32");
  rect(ctx, x - 22 * s, y - 32 * s, 44 * s, 9 * s, "#cf6c3e");
}

// A wooden crate with cross braces and a stencilled number.
export function crate(ctx, x, y, s, number) {
  rect(ctx, x, y, s, s, "#a97a45");
  ctx.strokeStyle = "#7d5730";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);
  line(ctx, x + 3, y + 3, x + s - 3, y + s - 3, "#8a6538", 4);
  line(ctx, x + s - 3, y + 3, x + 3, y + s - 3, "#8a6538", 4);
  if (number) label(ctx, number, x + s / 2, y + s / 2 + 1, s * 0.42, "#fdf3d7");
}

// A string of festoon bulbs sagging between two points.
export function festoon(ctx, x1, y1, x2, y2, sag, bulbs, lit, bulbColor = "#ffd977") {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.strokeStyle = "rgba(30,26,40,.75)";
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    const on = lit[i % lit.length];
    line(ctx, bx, by, bx, by + 7, "rgba(30,26,40,.8)", 2);
    if (on) {
      const glow = ctx.createRadialGradient(bx, by + 13, 1, bx, by + 13, 17);
      glow.addColorStop(0, "rgba(255,217,119,.85)");
      glow.addColorStop(1, "rgba(255,217,119,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(bx, by + 13, 17, 0, Math.PI * 2); ctx.fill();
    }
    circle(ctx, bx, by + 13, 5.5, on ? bulbColor : "#6d6a7d");
  }
}
