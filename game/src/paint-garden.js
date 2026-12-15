// Painting three: "The Night Market Garden" — stalls, festoon lights and a fox.
// `changed` holds the ids of differences active in the twin panel.

import { rr, circle, ellipse, poly, line, rect, label, verticalGradient, sparkle, festoon } from "./paint-helpers.js";

export function paintGarden(ctx, changed) {
  // Indigo night sky, crescent moon and stars.
  rect(ctx, 0, 0, 640, 480, verticalGradient(ctx, 0, 480, [[0, "#101736"], [0.55, "#1d2c4f"], [0.8, "#274b5e"], [1, "#1d3d33"]]));
  for (let i = 0; i < 60; i++) {
    const x = (i * 83) % 640;
    const y = (i * 47) % 210;
    circle(ctx, x, y, i % 6 === 0 ? 2.2 : 1.2, "rgba(255,250,220,.85)");
  }
  if (!changed.has("big-star")) sparkle(ctx, 196, 58, 11, "#ffe9a8");
  sparkle(ctx, 420, 44, 7, "#ffe9a8");
  sparkle(ctx, 84, 120, 6, "#ffe9a8");
  circle(ctx, 566, 66, 30, "#f7ead0");
  circle(ctx, 552, 56, 26, "#141c3d");
  const moonGlow = ctx.createRadialGradient(566, 66, 10, 566, 66, 90);
  moonGlow.addColorStop(0, "rgba(247,234,208,.35)");
  moonGlow.addColorStop(1, "rgba(247,234,208,0)");
  ctx.fillStyle = moonGlow;
  ctx.beginPath(); ctx.arc(566, 66, 90, 0, Math.PI * 2); ctx.fill();

  // Rolling hills and the garden ground.
  poly(ctx, [[0, 300], [140, 258], [320, 292], [480, 262], [640, 296], [640, 480], [0, 480]], "#1e4636");
  poly(ctx, [[0, 348], [200, 322], [440, 344], [640, 330], [640, 480], [0, 480]], "#27604a");
  // Winding stone path.
  poly(ctx, [[286, 480], [316, 392], [330, 348], [356, 348], [372, 396], [398, 480]], "#cbbd97");
  for (const [x, y, rx] of [[338, 368, 15], [344, 398, 19], [340, 434, 24], [352, 466, 28]]) {
    ellipse(ctx, x, y, rx, rx * 0.36, "#b7a67e");
    ellipse(ctx, x - 3, y - 2, rx * 0.8, rx * 0.26, "#d8cba6");
  }

  paintTreeAndOwl(ctx, changed);
  paintStall(ctx, changed, 44, 236, "#b5443c", changed.has("awning") ? "#2e8c7a" : "#fdf3d7", "HONEY");
  paintStall(ctx, changed, 404, 246, "#2e6e8e", "#fdf3d7", "CIDER");

  // Festoon lights over the path — one bulb is dark in the twin.
  festoon(ctx, 120, 150, 330, 118, 30, 8,
    changed.has("dark-bulb") ? [true, true, true, true, true, true, false, true]
                             : [true, true, true, true, true, true, true, true]);
  festoon(ctx, 330, 118, 540, 156, 30, 8, [true, true, true, true, true, true, true, true]);

  paintFenceAndFlowers(ctx, changed);
  paintFox(ctx, changed);
  paintCratesAndSign(ctx, changed);
}

function paintTreeAndOwl(ctx, changed) {
  // Gnarled tree, top-left, with a birdhouse and an owl in a scarf.
  poly(ctx, [[96, 330], [112, 210], [126, 330]], "#4a3421");
  line(ctx, 112, 232, 52, 168, "#4a3421", 13);
  line(ctx, 114, 218, 186, 158, "#4a3421", 11);
  line(ctx, 52, 168, 30, 128, "#4a3421", 8);
  line(ctx, 186, 158, 226, 128, "#4a3421", 7);
  const blobs = [[58, 118, 52], [128, 88, 62], [198, 116, 50], [96, 150, 46], [168, 152, 42]];
  for (const [x, y, r] of blobs) circle(ctx, x, y, r, "#1f5138");
  for (const [x, y, r] of blobs) circle(ctx, x - 8, y - 10, r * 0.72, "#2a6b47");
  for (let i = 0; i < 16; i++) {
    circle(ctx, 36 + ((i * 61) % 210), 52 + ((i * 37) % 118), 4.5, i % 3 ? "#e2703a" : "#f2b84b");
  }
  // Birdhouse hanging from a branch; its heart becomes a circle in the twin.
  line(ctx, 208, 142, 208, 172, "#c9b083", 2.4);
  rect(ctx, 188, 172, 40, 44, "#b45a32");
  poly(ctx, [[182, 174], [234, 174], [208, 150]], "#8c2f39");
  circle(ctx, 208, 190, 8, "#33270e");
  line(ctx, 198, 206, 218, 206, "#5d3d22", 4);
  if (changed.has("birdhouse-mark")) {
    circle(ctx, 208, 206, 0.1, "#000");
    circle(ctx, 208, 205, 5, "#fdf3d7");
  } else {
    poly(ctx, [[208, 212], [198, 202], [203, 197], [208, 201], [213, 197], [218, 202]], "#ffd977");
  }
  // Owl on the branch — its scarf changes colour.
  ellipse(ctx, 150, 176, 19, 24, "#8a6538");
  ellipse(ctx, 150, 184, 12, 15, "#e8d5ae");
  circle(ctx, 142, 164, 8, "#fdf3d7");
  circle(ctx, 158, 164, 8, "#fdf3d7");
  circle(ctx, 142, 165, 3.6, "#20222e");
  circle(ctx, 158, 165, 3.6, "#20222e");
  poly(ctx, [[146, 172], [154, 172], [150, 177]], "#e0a83e");
  poly(ctx, [[134, 150], [128, 136], [142, 146]], "#8a6538");
  poly(ctx, [[166, 150], [172, 136], [158, 146]], "#8a6538");
  const scarf = changed.has("owl-scarf") ? "#2e6e8e" : "#d64541";
  rr(ctx, 132, 190, 36, 10, 5); ctx.fillStyle = scarf; ctx.fill();
  rect(ctx, 158, 198, 10, 20, scarf);
  line(ctx, 158, 212, 168, 212, "#fdf3d7", 3);
  line(ctx, 140, 200, 140, 206, "#e0a83e", 3);
  line(ctx, 160, 200, 160, 206, "#e0a83e", 3);
}

function paintStall(ctx, changed, x, y, stripeA, stripeB, signText) {
  // Market stall: posts, striped awning, counter and jars.
  rect(ctx, x + 6, y + 34, 9, 118, "#4a3421");
  rect(ctx, x + 165, y + 34, 9, 118, "#4a3421");
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[x - 8 + i * 33, y + 40], [x + 8 + i * 33, y], [x + 41 + i * 33, y], [x + 25 + i * 33, y + 40]],
      i % 2 ? stripeB : stripeA);
  }
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(x + 8 + i * 33, y + 40, 16.5, 0, Math.PI);
    ctx.fillStyle = i % 2 ? stripeB : stripeA;
    ctx.fill();
  }
  // Hanging sign.
  rr(ctx, x + 52, y + 48, 76, 26, 5); ctx.fillStyle = "#fdf3d7"; ctx.fill();
  ctx.strokeStyle = "#8a6538"; ctx.lineWidth = 2.5; ctx.stroke();
  label(ctx, signText, x + 90, y + 62, 17, "#5a3a26");
  // Counter with jars and a lantern.
  rect(ctx, x - 2, y + 112, 184, 14, "#7d5730");
  rect(ctx, x + 6, y + 126, 168, 30, "#5d422a");
  for (let i = 0; i < 5; i++) {
    const jx = x + 18 + i * 34;
    rr(ctx, jx, y + 82, 22, 30, 6);
    ctx.fillStyle = ["#f2b84b", "#d64541", "#57d97e", "#e2703a", "#b5443c"][i];
    ctx.fill();
    rect(ctx, jx + 3, y + 76, 16, 8, "#8a6538");
    ellipse(ctx, jx + 8, y + 92, 4, 8, "rgba(255,255,255,.45)");
  }
  // Paper lantern at the stall corner — its colour changes on the honey stall.
  const isHoney = signText === "HONEY";
  const lantern = isHoney && changed.has("lantern") ? "#57d97e" : "#ff9d5c";
  line(ctx, x + 176, y + 40, x + 176, y + 56, "#20222e", 2.4);
  ellipse(ctx, x + 176, y + 72, 14, 17, lantern);
  ellipse(ctx, x + 176, y + 72, 7, 17, "rgba(255,255,255,.35)");
  line(ctx, x + 176, y + 89, x + 176, y + 100, "#d64541", 3);
  const glow = ctx.createRadialGradient(x + 176, y + 72, 2, x + 176, y + 72, 44);
  glow.addColorStop(0, "rgba(255,180,100,.5)");
  glow.addColorStop(1, "rgba(255,180,100,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x + 176, y + 72, 44, 0, Math.PI * 2); ctx.fill();
}

function paintFenceAndFlowers(ctx, changed) {
  // Picket fence across the back of the garden.
  for (let i = 0; i < 16; i++) {
    const x = 8 + i * 40;
    if (x > 280 && x < 400) continue;              // gap for the path
    poly(ctx, [[x, 356], [x + 7, 344], [x + 14, 356], [x + 14, 392], [x, 392]], "#e8dcc0");
  }
  rect(ctx, 0, 364, 292, 6, "#d8cba6");
  rect(ctx, 392, 364, 248, 6, "#d8cba6");
  // Flower beds — one patch blooms a different colour in the twin.
  const beds = [
    { x: 60, color: "#e58aa5" }, { x: 150, color: "#f2b84b" }, { x: 470, color: "#b48ce0" },
    { x: 556, color: changed.has("flower-patch") ? "#7fa8e0" : "#e58aa5" },
  ];
  for (const bed of beds) {
    ellipse(ctx, bed.x, 438, 62, 20, "#1f5138");
    for (let i = 0; i < 9; i++) {
      const fx = bed.x - 46 + i * 12;
      const fy = 428 + ((i * 29) % 18);
      line(ctx, fx, fy + 12, fx, fy + 2, "#2a6b47", 2.4);
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circle(ctx, fx + Math.cos(a) * 4.6, fy + Math.sin(a) * 4.6, 3.6, bed.color);
      }
      circle(ctx, fx, fy, 3, "#ffe9a8");
    }
  }
  // Toadstools by the fence.
  for (const [x, s] of [[252, 1], [272, 0.7], [428, 0.85]]) {
    rect(ctx, x - 4 * s, 404, 8 * s, 14 * s, "#f4ead2");
    ctx.beginPath(); ctx.arc(x, 404, 13 * s, Math.PI, 0); ctx.fillStyle = "#d64541"; ctx.fill();
    circle(ctx, x - 5 * s, 398, 2.4 * s, "#fdf3d7");
    circle(ctx, x + 4 * s, 395, 2 * s, "#fdf3d7");
  }
}

function paintFox(ctx, changed) {
  // A fox sitting on the path's edge — its tail tip is white in the original only.
  const x = 262, y = 428;
  ellipse(ctx, x, y, 24, 28, "#e2703a");
  ellipse(ctx, x, y + 10, 13, 18, "#fdf3d7");
  circle(ctx, x, y - 36, 19, "#e2703a");
  poly(ctx, [[x - 17, y - 46], [x - 20, y - 68], [x - 4, y - 54]], "#e2703a");
  poly(ctx, [[x + 17, y - 46], [x + 20, y - 68], [x + 4, y - 54]], "#e2703a");
  poly(ctx, [[x - 15, y - 50], [x - 17, y - 62], [x - 7, y - 53]], "#5a3426");
  poly(ctx, [[x + 15, y - 50], [x + 17, y - 62], [x + 7, y - 53]], "#5a3426");
  poly(ctx, [[x - 12, y - 28], [x + 12, y - 28], [x, y - 12]], "#fdf3d7");
  circle(ctx, x, y - 16, 3.6, "#20222e");
  circle(ctx, x - 8, y - 40, 2.6, "#20222e");
  circle(ctx, x + 8, y - 40, 2.6, "#20222e");
  ellipse(ctx, x - 14, y + 26, 9, 5, "#5a3426");
  ellipse(ctx, x + 14, y + 26, 9, 5, "#5a3426");
  // Big curled tail.
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 22);
  ctx.quadraticCurveTo(x + 62, y + 30, x + 58, y - 6);
  ctx.quadraticCurveTo(x + 54, y - 26, x + 38, y - 18);
  ctx.quadraticCurveTo(x + 30, y + 2, x + 18, y + 8);
  ctx.closePath();
  ctx.fillStyle = "#e2703a";
  ctx.fill();
  if (!changed.has("fox-tail")) {
    ellipse(ctx, x + 50, y - 14, 11, 13, "#fdf3d7", 0.5);
  }
}

function paintCratesAndSign(ctx, changed) {
  // Apple crates by the cider stall — one apple is missing in the twin.
  rect(ctx, 520, 392, 86, 44, "#8a6538");
  for (let i = 0; i < 3; i++) line(ctx, 520, 404 + i * 12, 606, 404 + i * 12, "#6b4a2f", 3);
  const apples = [[538, 388], [562, 384], [586, 388], [550, 374], [574, 372]];
  apples.forEach(([x, y], i) => {
    if (i === 3 && changed.has("apple")) return;
    circle(ctx, x, y, 11, i % 2 ? "#d64541" : "#b5443c");
    ellipse(ctx, x - 4, y - 4, 3.4, 5, "rgba(255,255,255,.5)", -0.5);
    line(ctx, x, y - 10, x + 2, y - 16, "#5a3426", 2.6);
    ellipse(ctx, x + 8, y - 14, 6, 3.4, "#3f9d5c", -0.5);
  });
  // Price sign — the number changes.
  rect(ctx, 486, 398, 7, 44, "#4a3421");
  rr(ctx, 458, 362, 64, 38, 6); ctx.fillStyle = "#fdf3d7"; ctx.fill();
  ctx.strokeStyle = "#8a6538"; ctx.lineWidth = 3; ctx.stroke();
  label(ctx, "APPLES", 490, 374, 12, "#5a3a26");
  label(ctx, changed.has("price-sign") ? "8c" : "5c", 490, 390, 17, "#b5443c");
  // Butterfly over the flower bed — its wings change colour.
  const wing = changed.has("butterfly") ? "#b48ce0" : "#7fa8e0";
  ellipse(ctx, 417, 262, 13, 8, wing, -0.6);
  ellipse(ctx, 443, 262, 13, 8, wing, 0.6);
  ellipse(ctx, 419, 276, 10, 6.4, wing, 0.5);
  ellipse(ctx, 441, 276, 10, 6.4, wing, -0.5);
  ellipse(ctx, 430, 268, 3.4, 11, "#33270e");
  line(ctx, 430, 258, 421, 248, "#33270e", 2);
  line(ctx, 430, 258, 439, 248, "#33270e", 2);
  circle(ctx, 421, 248, 2.6, "#33270e");
  circle(ctx, 439, 248, 2.6, "#33270e");
}
