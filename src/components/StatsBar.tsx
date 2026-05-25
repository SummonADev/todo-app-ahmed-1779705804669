type StatsBarProps = {
  activeCount: number;
  completedCount: number;
  total: number;
};

export default function StatsBar({ activeCount, completedCount, total }: StatsBarProps) {
  if (total === 0) return null;

  const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
      <div className="flex justify-between text-xs text-gray-500 mb-2">
        <span>{activeCount} remaining</span>
        <span>{pct}% complete</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex gap-4 mt-3 text-xs text-gray-500">
        <span>
          <span className="font-semibold text-gray-800">{total}</span> total
        </span>
        <span>
          <span className="font-semibold text-indigo-600">{completedCount}</span> done
        </span>
        <span>
          <span className="font-semibold text-orange-500">{activeCount}</span> active
        </span>
      </div>
    </div>
  );
}
