// The four postcards in route order. Difficulty rises two ways at once:
// more differences per card, and less time to find them.
import { paintReef, reefDifferences } from "./paint/reef.js";
import { paintAurora, auroraDifferences } from "./paint/aurora.js";
import { paintOasis, oasisDifferences } from "./paint/oasis.js";
import { paintRainforest, rainforestDifferences } from "./paint/rainforest.js";

export const scenes = [
  {
    id: "reef",
    name: "Terumbu Pagi",
    place: "Kartu 1 · laut dangkal",
    seconds: 150,
    paint: paintReef,
    differences: reefDifferences,
  },
  {
    id: "aurora",
    name: "Pos Aurora",
    place: "Kartu 2 · kabin salju",
    seconds: 140,
    paint: paintAurora,
    differences: auroraDifferences,
  },
  {
    id: "oasis",
    name: "Karavan Oasis",
    place: "Kartu 3 · tepi gurun",
    seconds: 130,
    paint: paintOasis,
    differences: oasisDifferences,
  },
  {
    id: "rainforest",
    name: "Kanopi Hujan",
    place: "Kartu 4 · air terjun",
    seconds: 120,
    paint: paintRainforest,
    differences: rainforestDifferences,
  },
];

export const totalDifferences = scenes.reduce(
  (sum, scene) => sum + scene.differences.length,
  0,
);
