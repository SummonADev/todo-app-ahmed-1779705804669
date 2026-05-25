import clsx from 'clsx';
import { FilterType } from '@/types';
import { Trash2, CheckCheck, ListFilter } from 'lucide-react';

type FilterBarProps = {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  onClearCompleted: () => void;
  completedCount: number;
  onToggleAll: () => void;
  hasTodos: boolean;
};

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  onClearCompleted,
  completedCount,
  onToggleAll,
  hasTodos,
}: FilterBarProps) {
  return (
    <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
      <div className="flex items-center gap-1 bg-white rounded-xl border border-gray-100 shadow-sm p-1">
        <ListFilter size={14} className="text-gray-400 ml-1" />
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={clsx(
              'px-3 py-1 rounded-lg text-sm font-medium transition-colors',
              filter === f.value
                ? 'bg-indigo-500 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        {hasTodos && (
          <button
            onClick={onToggleAll}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-indigo-600 bg-white border border-gray-100 rounded-xl px-3 py-1.5 shadow-sm transition-colors"
          >
            <CheckCheck size={14} />
            Toggle All
          </button>
        )}
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 bg-white border border-gray-100 rounded-xl px-3 py-1.5 shadow-sm transition-colors"
          >
            <Trash2 size={14} />
            Clear Done ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}
