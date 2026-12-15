// Painting two: "The Midnight Bookshop" — shelves, a sleeping cat and lamplight.
// `changed` holds the ids of differences active in the twin panel.

import { rr, circle, ellipse, poly, line, rect, label, verticalGradient, sparkle, pottedPlant } from "./paint-helpers.js";

const BOOK_COLORS = ["#b5443c", "#2e6e8e", "#3f7d4e", "#e0a83e", "#7a4a7e", "#d97b4f", "#4a6fa5", "#8c2f39", "#2e8c7a", "#c9a24d"];

export function paintBookshop(ctx, changed) {
  // Deep teal wall with a picture rail, warm floorboards below.
  rect(ctx, 0, 0, 640, 480, verticalGradient(ctx, 0, 480, [[0, "#1f3d44"], [0.72, "#26525a"], [1, "#1a343c"]]));
  rect(ctx, 0, 44, 640, 5, "rgba(246,207,125,.5)");
  for (let i = 0; i < 12; i++) sparkle(ctx, 40 + i * 52, 24, 4, "rgba(246,207,125,.55)");
  rect(ctx, 0, 398, 640, 82, "#6b4a2f");
  for (let i = 0; i < 8; i++) line(ctx, 0, 410 + i * 10, 640, 410 + i * 10, "rgba(0,0,0,.22)", 2);
  for (let i = 0; i < 10; i++) line(ctx, i * 72 + 20, 398, i * 72 - 6, 480, "rgba(0,0,0,.18)", 2);
  rect(ctx, 0, 392, 640, 8, "#4a3421");

  paintBookshelf(ctx, changed);
  paintWindow(ctx, changed);
  paintClock(ctx, changed);
  paintPoster(ctx, changed);

  // Hanging pendant lamp with a warm cone of light.
  line(ctx, 330, 0, 330, 52, "#20222e", 3);
  const cone = ctx.createRadialGradient(330, 96, 6, 330, 150, 190);
  cone.addColorStop(0, "rgba(255,224,150,.5)");
  cone.addColorStop(1, "rgba(255,224,150,0)");
  ctx.fillStyle = cone;
  poly(ctx, [[306, 84], [354, 84], [440, 330], [220, 330]], "rgba(255,224,150,.10)");
  ctx.fillStyle = cone;
  ctx.beginPath(); ctx.arc(330, 140, 180, 0, Math.PI * 2); ctx.fill();
  poly(ctx, [[300, 84], [360, 84], [344, 52], [316, 52]], changed.has("lamp-shade") ? "#2e8c7a" : "#b5443c");
  circle(ctx, 330, 88, 9, "#ffe9a8");

  paintArmchairAndCat(ctx, changed);
  paintTeaTable(ctx, changed);

  // Potted plant by the window — one leaf fewer in the twin.
  pottedPlant(ctx, 596, 392, 1.15, changed.has("plant-leaf") ? 5 : 7, "#3f9d5c");
  // Stack of books on the floor.
  const stack = [["#7a4a7e", 452], ["#2e6e8e", 438], ["#b5443c", 424]];
  stack.forEach(([color, y], i) => {
    rr(ctx, 66 + i * 5, y, 74 - i * 8, 15, 3); ctx.fillStyle = color; ctx.fill();
    rect(ctx, 66 + i * 5, y + 3, 8, 9, "#fdf3d7");
  });
  // Reading rug — its centre stripe changes colour.
  ellipse(ctx, 330, 448, 210, 30, "#7a3b4f");
  ellipse(ctx, 330, 448, 178, 24, "#8c4a5e");
  ellipse(ctx, 330, 448, 140, 18, changed.has("rug-stripe") ? "#2e6e8e" : "#c9a24d");
  ellipse(ctx, 330, 448, 96, 12, "#8c4a5e");
}

function paintBookshelf(ctx, changed) {
  // Tall shelf unit, four rows of hand-placed spines.
  rect(ctx, 36, 70, 252, 326, "#4a3421");
  rect(ctx, 46, 80, 232, 306, "#5d422a");
  const rows = [86, 162, 238, 314];
  rows.forEach((top, row) => {
    let x = 54;
    let i = 0;
    while (x < 262) {
      const w = 13 + ((row * 7 + i * 11) % 9);
      const h = 52 + ((row * 13 + i * 7) % 16);
      let color = BOOK_COLORS[(row * 3 + i) % BOOK_COLORS.length];
      // One spine on the second shelf changes colour in the twin.
      if (row === 1 && i === 6 && changed.has("book-spine")) color = "#f2e3c9";
      if (row === 2 && i === 9) {
        // A leaning book with a gap beside it.
        ctx.save();
        ctx.translate(x + 8, top + 68);
        ctx.rotate(-0.22);
        rect(ctx, -7, -h, 14, h, color);
        rect(ctx, -7, -h + 8, 14, 4, "#fdf3d7");
        ctx.restore();
        x += 30;
      } else {
        rect(ctx, x, top + 68 - h, w, h, color);
        rect(ctx, x + 2, top + 68 - h + 7, w - 4, 4, "rgba(253,243,215,.85)");
        rect(ctx, x + 2, top + 68 - h + h - 12, w - 4, 3, "rgba(0,0,0,.25)");
        x += w + 3;
      }
      i++;
    }
    rect(ctx, 46, top + 68, 232, 8, "#4a3421");
  });
  // A tiny brass owl bookend on the top shelf.
  ellipse(ctx, 258, 128, 11, 14, "#c9a24d");
  circle(ctx, 254, 122, 3.4, "#fdf3d7");
  circle(ctx, 262, 122, 3.4, "#fdf3d7");
  circle(ctx, 254, 122, 1.6, "#20222e");
  circle(ctx, 262, 122, 1.6, "#20222e");
  poly(ctx, [[255, 128], [261, 128], [258, 132]], "#8a6538");
  // Ladder leaning on the shelf.
  line(ctx, 300, 396, 272, 96, "#8a6538", 6);
  line(ctx, 326, 396, 298, 96, "#8a6538", 6);
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    line(ctx, 300 - 28 * t + 2, 380 - 268 * t, 326 - 28 * t - 2, 380 - 268 * t, "#a97a45", 5);
  }
}

function paintWindow(ctx, changed) {
  // Arched window onto a starry night, with curtains and a hanging sign.
  rr(ctx, 452, 66, 150, 216, 60); ctx.fillStyle = "#14213d"; ctx.fill();
  ctx.save();
  rr(ctx, 452, 66, 150, 216, 60); ctx.clip();
  for (let i = 0; i < 26; i++) {
    const x = 462 + ((i * 47) % 132);
    const y = 80 + ((i * 61) % 180);
    circle(ctx, x, y, i % 5 === 0 ? 2.2 : 1.3, "rgba(255,250,220,.9)");
  }
  circle(ctx, 556, 112, 21, "#f7ead0");            // moon
  circle(ctx, 548, 106, 18, "#14213d");
  poly(ctx, [[452, 282], [452, 238], [510, 214], [560, 240], [602, 226], [602, 282]], "#1d2c4f");
  for (const [x, y] of [[486, 246], [532, 252], [574, 244]]) rect(ctx, x, y, 9, 11, "#ffd977");
  // Curtains with tie-backs.
  poly(ctx, [[452, 66], [492, 66], [478, 190], [452, 230]], "#8c2f39");
  poly(ctx, [[602, 66], [562, 66], [576, 190], [602, 230]], "#8c2f39");
  for (let i = 0; i < 4; i++) {
    line(ctx, 460 + i * 8, 70, 458 + i * 5, 210, "rgba(0,0,0,.3)", 3);
    line(ctx, 594 - i * 8, 70, 596 - i * 5, 210, "rgba(0,0,0,.3)", 3);
  }
  ctx.restore();
  rr(ctx, 452, 66, 150, 216, 60);
  ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 6; ctx.stroke();
  line(ctx, 527, 68, 527, 280, "#c9a24d", 4);
  line(ctx, 454, 176, 600, 176, "#c9a24d", 4);
  rect(ctx, 442, 280, 170, 10, "#4a3421");
  // Hanging sign — OPEN in the original, CLOSED in the twin.
  line(ctx, 500, 196, 512, 214, "#c9b083", 2);
  line(ctx, 554, 196, 542, 214, "#c9b083", 2);
  rr(ctx, 492, 214, 70, 30, 5); ctx.fillStyle = "#fdf3d7"; ctx.fill();
  ctx.strokeStyle = "#8a6538"; ctx.lineWidth = 2.5; ctx.stroke();
  label(ctx, changed.has("open-sign") ? "CLOSED" : "OPEN", 527, 230, changed.has("open-sign") ? 15 : 18, "#8c2f39");
}

function paintClock(ctx, changed) {
  // Wall clock — the hands tell a different time in the twin.
  circle(ctx, 388, 108, 34, "#fdf3d7");
  ctx.beginPath(); ctx.arc(388, 108, 34, 0, Math.PI * 2);
  ctx.strokeStyle = "#8a6538"; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 388 + Math.cos(a) * 26, 108 + Math.sin(a) * 26, 388 + Math.cos(a) * 30, 108 + Math.sin(a) * 30, "#5a4326", 2.4);
  }
  const hourAngle = changed.has("clock") ? -Math.PI / 2 + 0.9 : -Math.PI / 2 - 2.2;
  const minuteAngle = changed.has("clock") ? Math.PI / 2 : -Math.PI / 2 + 0.5;
  line(ctx, 388, 108, 388 + Math.cos(hourAngle) * 17, 108 + Math.sin(hourAngle) * 17, "#33270e", 5);
  line(ctx, 388, 108, 388 + Math.cos(minuteAngle) * 25, 108 + Math.sin(minuteAngle) * 25, "#33270e", 3.4);
  circle(ctx, 388, 108, 4, "#b5443c");
}

function paintPoster(ctx, changed) {
  // Framed poster of a rocket — its big star is missing in the twin.
  rect(ctx, 356, 168, 76, 100, "#fdf3d7");
  rect(ctx, 362, 174, 64, 88, "#24365e");
  ctx.strokeStyle = "#8a6538"; ctx.lineWidth = 4; ctx.strokeRect(356, 168, 76, 100);
  ellipse(ctx, 394, 216, 11, 24, "#e8eef7");
  circle(ctx, 394, 208, 6, "#7fa8e0");
  poly(ctx, [[384, 232], [372, 252], [386, 246]], "#d64541");
  poly(ctx, [[404, 232], [416, 252], [402, 246]], "#d64541");
  poly(ctx, [[388, 240], [400, 240], [394, 258]], "#f2b84b");
  if (!changed.has("poster-star")) sparkle(ctx, 374, 190, 9, "#ffd977");
  sparkle(ctx, 416, 196, 6, "#ffd977");
  circle(ctx, 414, 182, 7, "#f7ead0");
  label(ctx, "TO THE STARS", 394, 262, 9, "#fdf3d7");
}

function paintArmchairAndCat(ctx, changed) {
  // Plump armchair with a sleeping cat; the cat's bow vanishes in the twin.
  rr(ctx, 392, 268, 118, 104, 26); ctx.fillStyle = "#7a3b4f"; ctx.fill();
  rr(ctx, 404, 280, 94, 70, 20); ctx.fillStyle = "#8c4a5e"; ctx.fill();
  rr(ctx, 380, 316, 36, 62, 16); ctx.fillStyle = "#6e3446"; ctx.fill();
  rr(ctx, 486, 316, 36, 62, 16); ctx.fillStyle = "#6e3446"; ctx.fill();
  rr(ctx, 408, 340, 86, 34, 12); ctx.fillStyle = "#9c576c"; ctx.fill();
  for (const x of [402, 492]) rect(ctx, x, 378, 10, 20, "#4a3421");
  // Cushion with a stitched diamond.
  rr(ctx, 414, 292, 44, 44, 9); ctx.fillStyle = "#e0a83e"; ctx.fill();
  poly(ctx, [[436, 300], [450, 314], [436, 328], [422, 314]], "#b5443c");
  // Sleeping cat curled on the seat.
  ellipse(ctx, 468, 352, 30, 16, "#e8eef7");
  circle(ctx, 446, 344, 13, "#e8eef7");
  poly(ctx, [[436, 336], [434, 324], [444, 332]], "#e8eef7");
  poly(ctx, [[452, 334], [456, 322], [460, 334]], "#e8eef7");
  ctx.beginPath();
  ctx.arc(446, 346, 6, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = "#8c9bb5"; ctx.lineWidth = 2; ctx.stroke();   // closed eye
  ctx.beginPath();
  ctx.arc(492, 356, 13, -0.6, Math.PI * 0.8);
  ctx.strokeStyle = "#d5deec"; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.stroke();
  for (let i = 0; i < 3; i++) line(ctx, 462 + i * 10, 340, 460 + i * 10, 352, "#c3cfe0", 3);
  if (!changed.has("cat-bow")) {
    poly(ctx, [[456, 330], [468, 324], [468, 338]], "#d64541");
    poly(ctx, [[456, 330], [446, 322], [444, 336]], "#d64541");
    circle(ctx, 456, 330, 4, "#b5443c");
  }
  label(ctx, "z", 428, 318, 17, "rgba(253,243,215,.85)", "center", "italic 700");
  label(ctx, "z", 416, 302, 13, "rgba(253,243,215,.6)", "center", "italic 700");
}

function paintTeaTable(ctx, changed) {
  // Side table with a teapot and — in the original — a steaming mug.
  ellipse(ctx, 330, 372, 58, 12, "#5d422a");
  rect(ctx, 324, 372, 12, 34, "#4a3421");
  ellipse(ctx, 330, 408, 34, 7, "#4a3421");
  // Teapot.
  ellipse(ctx, 306, 350, 24, 18, "#2e8c7a");
  poly(ctx, [[284, 346], [266, 336], [282, 358]], "#2e8c7a");
  ctx.beginPath();
  ctx.arc(332, 348, 12, -1.1, 1.1);
  ctx.strokeStyle = "#2e8c7a"; ctx.lineWidth = 6; ctx.stroke();
  ellipse(ctx, 306, 334, 12, 5, "#25705f");
  circle(ctx, 306, 330, 4.5, "#c9a24d");
  circle(ctx, 298, 350, 4, "#fdf3d7");
  circle(ctx, 312, 356, 3, "#fdf3d7");
  if (!changed.has("mug")) {
    rr(ctx, 344, 342, 24, 26, 5); ctx.fillStyle = "#d64541"; ctx.fill();
    ctx.beginPath();
    ctx.arc(372, 355, 8, -1.2, 1.2);
    ctx.strokeStyle = "#d64541"; ctx.lineWidth = 5; ctx.stroke();
    ellipse(ctx, 356, 343, 12, 3.6, "#6b3a26");
    ctx.beginPath();
    ctx.moveTo(350, 334); ctx.quadraticCurveTo(346, 326, 351, 318);
    ctx.moveTo(360, 334); ctx.quadraticCurveTo(356, 326, 361, 318);
    ctx.strokeStyle = "rgba(253,243,215,.75)"; ctx.lineWidth = 2.4; ctx.stroke();
  }
  // Open book left on the table edge.
  poly(ctx, [[286, 368], [306, 362], [306, 374], [286, 378]], "#fdf3d7");
  poly(ctx, [[326, 368], [306, 362], [306, 374], [326, 378]], "#f3e3b8");
  line(ctx, 306, 362, 306, 374, "#c9b083", 2);
}
