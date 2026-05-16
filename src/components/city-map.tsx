"use client";

import { cityMap, CellType } from "@/lib/city-data";
import { useState } from "react";

const getStyle = (type: CellType, active: boolean) => {
  if (active) {
    return "bg-yellow-400 shadow-[0_0_20px_#00ff88]";
  }

  switch (type) {
    case "road":
      return "bg-gray-900";
    case "building":
      return "bg-green-500 shadow-[0_0_15px_#00ff88]";
    case "park":
      return "bg-emerald-400 shadow-[0_0_10px_#00ff88]";
  }
};

export default function CityMap() {
  const [activeCell, setActiveCell] = useState<string | null>(null);

  return (
    <div className="p-4">
      {cityMap.map((row, i) => (
        <div key={i} className="flex">
          {row.map((cell, j) => {
            const id = `${i}-${j}`;
            const active = activeCell === id;

            return (
              <div
                key={j}
                onClick={() => setActiveCell(id)}
                className={`w-16 h-16 m-1 rounded cursor-pointer transition-all hover:scale-110 ${getStyle(
                  cell,
                  active
                )}`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}