// The three paintings in the gallery, with every difference and where it hides.
// Coordinates are in the 640x480 painting space shared by both panels.

import { paintHarbor } from "./paint-harbor.js";
import { paintBookshop } from "./paint-bookshop.js";
import { paintGarden } from "./paint-garden.js";

export const SCENES = [
  {
    id: "harbor",
    name: "Harbor at Dusk",
    sub: "Painting I · gentle",
    paint: paintHarbor,
    differences: [
      { id: "lighthouse-band", x: 110, y: 276, r: 38, label: "The lighthouse band changed colour" },
      { id: "sail", x: 368, y: 262, r: 42, label: "The mainsail turned coral" },
      { id: "pennant", x: 482, y: 248, r: 32, label: "The little boat lost its pennant" },
      { id: "gull", x: 432, y: 84, r: 32, label: "A gull flew away" },
      { id: "house-window", x: 597, y: 231, r: 32, label: "A harbour-house window went dark" },
      { id: "buoy", x: 578, y: 338, r: 34, label: "The buoy was repainted green" },
      { id: "crate-number", x: 123, y: 383, r: 36, label: "The crate number changed" },
      { id: "cat-patch", x: 286, y: 384, r: 36, label: "The pier cat lost its white chest" },
      { id: "pier-sign", x: 435, y: 337, r: 38, label: "The pier sign renumbered itself" },
    ],
  },
  {
    id: "bookshop",
    name: "The Midnight Bookshop",
    sub: "Painting II · trickier",
    paint: paintBookshop,
    differences: [
      { id: "book-spine", x: 184, y: 200, r: 32, label: "One book spine turned cream" },
      { id: "lamp-shade", x: 330, y: 68, r: 36, label: "The pendant shade changed colour" },
      { id: "clock", x: 388, y: 108, r: 40, label: "The clock tells a different time" },
      { id: "poster-star", x: 374, y: 190, r: 30, label: "A star vanished from the poster" },
      { id: "open-sign", x: 527, y: 229, r: 38, label: "The shop sign flipped to CLOSED" },
      { id: "cat-bow", x: 456, y: 330, r: 32, label: "The sleeping cat lost its bow" },
      { id: "mug", x: 356, y: 354, r: 34, label: "The steaming mug is gone" },
      { id: "plant-leaf", x: 596, y: 336, r: 42, label: "The plant shed some leaves" },
      { id: "rug-stripe", x: 330, y: 448, r: 38, label: "The rug stripe changed colour" },
    ],
  },
  {
    id: "garden",
    name: "The Night Market Garden",
    sub: "Painting III · for keen eyes",
    paint: paintGarden,
    differences: [
      { id: "big-star", x: 196, y: 58, r: 30, label: "The brightest star winked out" },
      { id: "owl-scarf", x: 150, y: 192, r: 34, label: "The owl swapped its scarf" },
      { id: "birdhouse-mark", x: 208, y: 200, r: 32, label: "The birdhouse heart became a dot" },
      { id: "awning", x: 134, y: 256, r: 44, label: "The honey awning stripes turned teal" },
      { id: "lantern", x: 220, y: 308, r: 32, label: "The paper lantern turned green" },
      { id: "dark-bulb", x: 291, y: 160, r: 32, label: "One festoon bulb went dark" },
      { id: "flower-patch", x: 556, y: 436, r: 42, label: "A flower bed bloomed blue" },
      { id: "fox-tail", x: 312, y: 414, r: 34, label: "The fox lost its white tail tip" },
      { id: "apple", x: 550, y: 374, r: 32, label: "An apple went missing" },
      { id: "price-sign", x: 490, y: 382, r: 36, label: "The apple price crept up" },
      { id: "butterfly", x: 430, y: 268, r: 34, label: "The butterfly changed its wings" },
    ],
  },
];
