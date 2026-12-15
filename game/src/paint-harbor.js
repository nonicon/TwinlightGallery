// Painting one: "Harbor at Dusk" — lighthouse, fishing boats and a lamplit pier.
// `changed` holds the ids of differences active in the twin panel.

import { rr, circle, ellipse, poly, line, rect, label, verticalGradient, cloud, bird, sittingCat, crate, festoon } from "./paint-helpers.js";

export function paintHarbor(ctx, changed) {
  // Sunset sky and low sun.
  rect(ctx, 0, 0, 640, 480, verticalGradient(ctx, 0, 320, [[0, "#2e3a6e"], [0.45, "#7a4a7e"], [0.78, "#e2703a"], [1, "#f7b267"]]));
  const sunGlow = ctx.createRadialGradient(330, 292, 8, 330, 292, 150);
  sunGlow.addColorStop(0, "rgba(255,214,140,.95)");
  sunGlow.addColorStop(0.35, "rgba(255,170,90,.45)");
  sunGlow.addColorStop(1, "rgba(255,170,90,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(150, 130, 380, 220);
  circle(ctx, 330, 292, 40, "#ffd98c");
  circle(ctx, 330, 292, 33, "#ffe9b0");

  cloud(ctx, 60, 62, 1.0, "rgba(70,58,110,.85)");
  cloud(ctx, 250, 44, 0.8, "rgba(96,66,116,.8)");
  cloud(ctx, 470, 70, 1.1, "rgba(70,58,110,.85)");
  cloud(ctx, 150, 118, 0.65, "rgba(214,120,110,.55)");
  cloud(ctx, 520, 130, 0.6, "rgba(214,120,110,.5)");

  // Gulls — one of them vanishes in the twin.
  bird(ctx, 205, 92, 1.0, "#2b2b44");
  bird(ctx, 248, 70, 0.8, "#2b2b44");
  if (!changed.has("gull")) bird(ctx, 432, 84, 1.05, "#2b2b44");
  bird(ctx, 478, 108, 0.75, "#2b2b44");
  bird(ctx, 392, 120, 0.65, "#3a3358");

  // Distant headland.
  poly(ctx, [[0, 300], [120, 262], [250, 292], [330, 300]], "#4a3a63");
  poly(ctx, [[470, 300], [560, 270], [640, 288], [640, 300]], "#4a3a63");

  // Sea with a glitter path under the sun.
  rect(ctx, 0, 300, 640, 180, verticalGradient(ctx, 300, 480, [[0, "#e88a4e"], [0.18, "#8a5a7e"], [0.55, "#3d4479"], [1, "#232c52"]]));
  for (let i = 0; i < 46; i++) {
    const y = 308 + i * 3.7;
    const spread = 26 + i * 2.6;
    const x = 330 + Math.sin(i * 12.9898) * spread;
    const w = 12 + (i % 5) * 7;
    rect(ctx, x - w / 2, y, w, 2.4, i % 3 ? "rgba(255,205,130,.75)" : "rgba(255,235,190,.9)");
  }
  for (let i = 0; i < 34; i++) {
    const x = (i * 97) % 640;
    const y = 312 + ((i * 53) % 150);
    line(ctx, x, y, x + 16 + (i % 4) * 6, y, "rgba(190,205,255,.35)", 2);
  }

  paintLighthouse(ctx, changed);
  paintHarborHouse(ctx, changed);
  paintBigBoat(ctx, changed);
  paintSmallBoat(ctx, changed);

  // Festoon lights strung across the pier.
  festoon(ctx, 128, 96, 336, 168, 26, 7, [true, true, true, true, true, true, true]);
  festoon(ctx, 336, 168, 520, 150, 24, 6, [true, true, true, true, true, true]);

  // Channel buoy — its paint changes in the twin.
  ellipse(ctx, 578, 356, 26, 7, "rgba(20,24,48,.45)");
  poly(ctx, [[562, 352], [594, 352], [586, 324], [570, 324]], changed.has("buoy") ? "#2e9e6b" : "#d64541");
  rect(ctx, 566, 336, 24, 7, "#fdf3d7");
  circle(ctx, 578, 318, 6, "#ffd977");
  line(ctx, 578, 324, 578, 318, "#33334d", 3);

  // A leaping fish beside the buoy.
  ctx.beginPath();
  ctx.arc(520, 386, 20, Math.PI * 1.05, Math.PI * 1.75);
  ctx.strokeStyle = "rgba(210,230,255,.8)";
  ctx.lineWidth = 3;
  ctx.stroke();
  poly(ctx, [[498, 372], [514, 362], [512, 378]], "#bcd8f5");
  ellipse(ctx, 522, 374, 13, 6, "#d7e9fb", -0.5);

  paintDock(ctx, changed);
}

function paintLighthouse(ctx, changed) {
  // Rocky point.
  poly(ctx, [[18, 480], [30, 372], [78, 338], [150, 352], [178, 420], [182, 480]], "#3a3358");
  poly(ctx, [[30, 372], [78, 338], [104, 392], [52, 430]], "#4a4270");
  ellipse(ctx, 60, 452, 44, 12, "rgba(255,255,255,.14)");
  // Tapered tower with painted bands; the middle band changes colour.
  const band = changed.has("lighthouse-band") ? "#1f8a8c" : "#d64541";
  poly(ctx, [[82, 352], [138, 352], [132, 300], [88, 300]], "#f4ead2");
  poly(ctx, [[88, 300], [132, 300], [128, 252], [92, 252]], band);
  poly(ctx, [[92, 252], [128, 252], [124, 206], [96, 206]], "#f4ead2");
  poly(ctx, [[96, 206], [124, 206], [121, 168], [99, 168]], "#d64541");
  rect(ctx, 104, 272, 13, 20, "#ffd977");            // lit window
  rect(ctx, 104, 272, 13, 20, "rgba(0,0,0,0)");
  ctx.strokeStyle = "#5a4326"; ctx.lineWidth = 2; ctx.strokeRect(104, 272, 13, 20);
  rect(ctx, 102, 316, 16, 36, "#5a3a26");            // door
  circle(ctx, 114, 335, 2.4, "#ffd977");
  // Gallery, lamp room and roof.
  rect(ctx, 88, 158, 44, 10, "#33334d");
  for (let i = 0; i < 6; i++) line(ctx, 92 + i * 8, 158, 92 + i * 8, 146, "#33334d", 2.4);
  rect(ctx, 96, 122, 28, 26, "#ffe9a8");
  ctx.strokeStyle = "#33334d"; ctx.lineWidth = 3; ctx.strokeRect(96, 122, 28, 26);
  line(ctx, 110, 122, 110, 148, "#33334d", 3);
  const beam = ctx.createRadialGradient(110, 135, 2, 110, 135, 60);
  beam.addColorStop(0, "rgba(255,233,168,.9)");
  beam.addColorStop(1, "rgba(255,233,168,0)");
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.arc(110, 135, 60, 0, Math.PI * 2); ctx.fill();
  poly(ctx, [[90, 122], [130, 122], [110, 94]], "#8c2f39");
  circle(ctx, 110, 92, 4, "#33334d");
}

function paintHarborHouse(ctx, changed) {
  // Timber harbour-master house on stilts.
  for (const x of [492, 540, 588]) rect(ctx, x, 292, 9, 58, "#4a3421");
  rect(ctx, 478, 196, 146, 100, "#7a4a63");
  for (let i = 0; i < 7; i++) line(ctx, 478, 210 + i * 14, 624, 210 + i * 14, "rgba(0,0,0,.18)", 2);
  poly(ctx, [[466, 198], [636, 198], [598, 152], [504, 152]], "#3d3358");
  poly(ctx, [[504, 152], [598, 152], [584, 138], [518, 138]], "#4a4270");
  rect(ctx, 576, 116, 18, 34, "#6b4a3a");            // chimney
  ellipse(ctx, 585, 104, 10, 7, "rgba(240,240,250,.55)");
  ellipse(ctx, 596, 90, 13, 8, "rgba(240,240,250,.4)");
  // Windows — the upper-right one goes dark in the twin.
  const windows = [[496, 216, true], [540, 216, true], [584, 216, !changed.has("house-window")], [496, 256, true]];
  for (const [x, y, lit] of windows) {
    rect(ctx, x, y, 26, 30, lit ? "#ffd977" : "#2b3358");
    ctx.strokeStyle = "#f4ead2"; ctx.lineWidth = 3; ctx.strokeRect(x, y, 26, 30);
    line(ctx, x + 13, y, x + 13, y + 30, "#f4ead2", 2);
    line(ctx, x, y + 15, x + 26, y + 15, "#f4ead2", 2);
  }
  rect(ctx, 548, 250, 30, 46, "#4a2f4f");            // door
  circle(ctx, 571, 274, 3, "#ffd977");
  // Painted sign over the door.
  rr(ctx, 512, 176, 84, 24, 5); ctx.fillStyle = "#fdf3d7"; ctx.fill();
  ctx.strokeStyle = "#8a6538"; ctx.lineWidth = 2; ctx.stroke();
  label(ctx, "HARBOUR", 554, 189, 16, "#5a3a26");
}

function paintBigBoat(ctx, changed) {
  // Main fishing boat, centre stage.
  ellipse(ctx, 330, 352, 96, 10, "rgba(20,24,48,.4)");
  line(ctx, 336, 168, 336, 322, "#4a3421", 5);      // mast
  line(ctx, 336, 176, 268, 318, "rgba(40,36,60,.7)", 2);
  line(ctx, 336, 176, 404, 318, "rgba(40,36,60,.7)", 2);
  // Mainsail — cream in the original, coral in the twin.
  const sail = changed.has("sail") ? "#e2703a" : "#fdf3d7";
  poly(ctx, [[342, 182], [342, 312], [402, 312]], sail);
  poly(ctx, [[342, 182], [342, 312], [402, 312]], "rgba(0,0,0,0)");
  ctx.strokeStyle = "rgba(122,90,50,.55)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(342, 182); ctx.lineTo(342, 312); ctx.lineTo(402, 312); ctx.closePath(); ctx.stroke();
  line(ctx, 342, 226, 382, 226, "rgba(122,90,50,.4)", 2);
  line(ctx, 342, 270, 392, 270, "rgba(122,90,50,.4)", 2);
  // Jib.
  poly(ctx, [[330, 196], [330, 312], [276, 312]], "#f7e3b8");
  ctx.strokeStyle = "rgba(122,90,50,.55)";
  ctx.beginPath(); ctx.moveTo(330, 196); ctx.lineTo(330, 312); ctx.lineTo(276, 312); ctx.closePath(); ctx.stroke();
  circle(ctx, 336, 164, 6, "#ffd977");              // masthead lamp
  // Hull with a painted stripe and name.
  poly(ctx, [[252, 318], [416, 318], [392, 352], [282, 352]], "#7a3b4f");
  poly(ctx, [[252, 318], [416, 318], [408, 332], [262, 332]], "#fdf3d7");
  label(ctx, "MV LARK", 334, 343, 15, "#fdf3d7");
  circle(ctx, 292, 325, 5, "#33334d");
  circle(ctx, 376, 325, 5, "#33334d");
  // Fisherman with a lantern.
  circle(ctx, 300, 296, 9, "#e8b08a");
  poly(ctx, [[288, 290], [312, 290], [306, 280], [294, 280]], "#2e6e8e");   // sou'wester
  poly(ctx, [[292, 318], [308, 318], [306, 304], [294, 304]], "#2e6e8e");
  line(ctx, 306, 308, 320, 300, "#e8b08a", 4);
  rect(ctx, 317, 292, 9, 13, "#ffd977");
  ctx.strokeStyle = "#33334d"; ctx.lineWidth = 2; ctx.strokeRect(317, 292, 9, 13);
}

function paintSmallBoat(ctx, changed) {
  // Little dinghy to the right, flying a pennant in the original only.
  ellipse(ctx, 468, 338, 52, 7, "rgba(20,24,48,.4)");
  line(ctx, 468, 238, 468, 322, "#4a3421", 4);
  if (!changed.has("pennant")) {
    poly(ctx, [[468, 240], [468, 256], [496, 248]], "#57d97e");
  }
  poly(ctx, [[474, 256], [474, 316], [510, 316]], "#cfe4ff");
  poly(ctx, [[462, 264], [462, 316], [430, 316]], "#e8f1fd");
  poly(ctx, [[420, 318], [520, 318], [500, 340], [440, 340]], "#2e6e8e");
  poly(ctx, [[420, 318], [520, 318], [514, 328], [428, 328]], "#fdf3d7");
}

function paintDock(ctx, changed) {
  // Foreground pier planks.
  poly(ctx, [[0, 480], [0, 414], [452, 414], [486, 480]], "#6b4a2f");
  for (let i = 0; i < 9; i++) {
    const x = i * 56;
    line(ctx, x, 414, x - 18, 480, "rgba(0,0,0,.3)", 3);
  }
  line(ctx, 0, 436, 464, 436, "rgba(0,0,0,.25)", 3);
  line(ctx, 0, 458, 476, 458, "rgba(0,0,0,.25)", 3);
  rect(ctx, 0, 408, 456, 9, "#7d5730");
  for (const x of [36, 196, 356, 436]) {             // mooring posts with rope
    rect(ctx, x, 388, 13, 30, "#4a3421");
    ellipse(ctx, x + 6, 388, 9, 4, "#5d422a");
  }
  ctx.beginPath();
  ctx.moveTo(42, 396);
  ctx.quadraticCurveTo(120, 424, 202, 396);
  ctx.strokeStyle = "#c9b083"; ctx.lineWidth = 3; ctx.stroke();

  // Crates — the stencilled number changes.
  crate(ctx, 96, 356, 54, changed.has("crate-number") ? "3" : "7");
  crate(ctx, 152, 372, 42, "");
  crate(ctx, 108, 316, 40, "2");
  // Barrels.
  for (const [x, color] of [[212, "#8a5a34"], [244, "#7a4a2c"]]) {
    rr(ctx, x, 366, 30, 46, 8); ctx.fillStyle = color; ctx.fill();
    line(ctx, x, 378, x + 30, 378, "#5d3d22", 3);
    line(ctx, x, 398, x + 30, 398, "#5d3d22", 3);
    ellipse(ctx, x + 15, 367, 15, 4, "#a97a45");
  }
  // Coiled rope and a bucket of fish.
  ellipse(ctx, 316, 402, 26, 9, "#c9b083");
  ellipse(ctx, 316, 400, 17, 6, "#b39a68");
  poly(ctx, [[352, 378], [386, 378], [380, 410], [358, 410]], "#8c9bb5");
  poly(ctx, [[360, 378], [372, 362], [376, 378]], "#bcd8f5");
  poly(ctx, [[370, 378], [384, 366], [386, 378]], "#9fc3e8");

  // The pier cat — its white chest patch is gone in the twin.
  sittingCat(ctx, 286, 392, 0.92, "#33334d", changed.has("cat-patch") ? null : "#fdf3d7");

  // Pier sign — the number changes.
  rect(ctx, 430, 352, 8, 62, "#4a3421");
  rr(ctx, 396, 318, 78, 38, 6); ctx.fillStyle = "#fdf3d7"; ctx.fill();
  ctx.strokeStyle = "#8a6538"; ctx.lineWidth = 3; ctx.stroke();
  label(ctx, changed.has("pier-sign") ? "PIER 9" : "PIER 7", 435, 338, 19, "#5a3a26");
}
