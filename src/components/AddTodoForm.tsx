import { useState } from 'react';
import { Priority } from '@/types';
import { Plus } from 'lucide-react';
import clsx from 'clsx';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-green-600' },
  { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
  { value: 'high', label: 'High', color: 'text-red-600' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onAdd(text, priority);
    setText('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4 flex gap-2"
    >
      <input
        type="text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        placeholder="Add a new task…"
        className="flex-1 outline-none text-gray-800 placeholder-gray-400 text-sm bg-transparent"
      />

      <select
        value={priority}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPriority(e.target.value as Priority)}
        className={clsx(
          'text-sm rounded-lg px-2 py-1 border border-gray-200 bg-gray-50 cursor-pointer outline-none',
          priority === 'low' && 'text-green-600',
          priority === 'medium' && 'text-yellow-600',
          priority === 'high' && 'text-red-600'
        )}
      >
        {PRIORITY_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value} className={opt.color}>
            {opt.label}
          </option>
        ))}
      </select>

      <button
        type="submit"
        disabled={!text.trim()}
        className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-3 py-1.5 flex items-center gap-1 text-sm font-medium transition-colors"
      >
        <Plus size={16} />
        Add
      </button>
    </form>
  );
}
