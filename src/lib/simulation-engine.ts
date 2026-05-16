export type CityStats = {
  population: number;
  energy: number;
  traffic: "Low" | "Medium" | "High";
  safety: "Low" | "Medium" | "High";
  money: number;
};

export const initialStats: CityStats = {
  population: 12000,
  energy: 80,
  traffic: "Medium",
  safety: "High",
  money: 5000,
};

export function simulateStep(stats: CityStats): CityStats {
  const growth = Math.floor(Math.random() * 80);

  return {
    population: stats.population + growth,
    energy: Math.max(0, stats.energy - Math.random() * 1.5),
    traffic: randomTraffic(),
    safety: randomSafety(),
    money: stats.money + Math.floor(growth * 0.5),
  };
}

function randomTraffic(): CityStats["traffic"] {
  return ["Low", "Medium", "High"][
    Math.floor(Math.random() * 3)
  ] as CityStats["traffic"];
}

function randomSafety(): CityStats["safety"] {
  return ["Low", "Medium", "High"][
    Math.floor(Math.random() * 3)
  ] as CityStats["safety"];
}