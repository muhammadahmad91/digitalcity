export default function StatsCards({ stats }: any) {
  return (
    <div className="grid grid-cols-2 gap-3 text-white">

      <div className="p-3 rounded bg-white/5 border border-green-500/20 backdrop-blur-md">
        <p className="text-green-400">👥 Population</p>
        <p className="text-xl font-bold">{stats.population}</p>
      </div>

      <div className="p-3 rounded bg-white/5 border border-blue-500/20 backdrop-blur-md">
        <p className="text-blue-400">⚡ Energy</p>
        <p className="text-xl font-bold">{stats.energy.toFixed(1)}%</p>
      </div>

      <div className="p-3 rounded bg-white/5 border border-yellow-500/20 backdrop-blur-md">
        <p className="text-yellow-400">🚦 Traffic</p>
        <p className="text-xl font-bold">{stats.traffic}</p>
      </div>

      <div className="p-3 rounded bg-white/5 border border-red-500/20 backdrop-blur-md">
        <p className="text-red-400">🛡 Safety</p>
        <p className="text-xl font-bold">{stats.safety}</p>
      </div>

      <div className="col-span-2 p-3 rounded bg-white/5 border border-purple-500/20 backdrop-blur-md">
        <p className="text-purple-400">💰 Economy</p>
        <p className="text-xl font-bold">${stats.money}</p>
      </div>

    </div>
  );
}