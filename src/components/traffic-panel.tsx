export default function TrafficPanel() {
  return (
    <div className="p-4 text-white space-y-2">
      <h2 className="text-green-400 font-bold">Traffic Control</h2>

      <button className="bg-blue-600 px-3 py-1 rounded w-full">
        Reduce Traffic
      </button>

      <button className="bg-yellow-600 px-3 py-1 rounded w-full">
        Normal Mode
      </button>

      <button className="bg-red-600 px-3 py-1 rounded w-full">
        Emergency Mode
      </button>
    </div>
  );
}