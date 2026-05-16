"use client";

import { useEffect, useState } from "react";

import CityMap from "@/components/city-map";
import StatsCards from "@/components/stats-cards";
import WeatherWidget from "@/components/weather-widget";
import SecurityAlerts from "@/components/security-alerts";
import TrafficPanel from "@/components/traffic-panel";

import {
  initialStats,
  simulateStep,
  CityStats,
} from "@/lib/simulation-engine";

export default function Page() {
  const [stats, setStats] = useState<CityStats>(initialStats);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => simulateStep(prev));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen p-4 bg-black text-white relative overflow-hidden">

      {/* scanlines overlay */}
      <div className="pointer-events-none absolute inset-0 scanlines" />

      {/* HEADER */}
      <h1 className="neon text-2xl font-bold mb-4">
        🏙 DIGITAL CITY CONTROL SYSTEM
      </h1>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-3 gap-4">

        {/* CITY MAP */}
        <div className="col-span-2 glass p-3">
          <CityMap />
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-4">

          <div className="glass p-3 neon">
            <StatsCards stats={stats} />
          </div>

          <div className="glass p-3">
            <WeatherWidget />
          </div>

          <div className="glass p-3 flicker">
            <SecurityAlerts />
          </div>

          <div className="glass p-3">
            <TrafficPanel />
          </div>

        </div>

      </div>
    </main>
  );
}