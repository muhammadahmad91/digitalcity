export type CellType = "road" | "building" | "park";

export const cityMap: CellType[][] = [
  ["road", "road", "building", "road", "park"],
  ["building", "road", "road", "road", "building"],
  ["road", "park", "road", "building", "road"],
  ["road", "road", "building", "road", "road"],
];