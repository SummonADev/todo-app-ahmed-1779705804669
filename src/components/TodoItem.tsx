import { useState, useRef, useEffect } from 'react';
import { Todo } from '@/types';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const PRIORITY_BADGE: Record<string, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

const PRIORITY_BORDER: Record<string, string> = {
  low: 'border-l-green-400',
  medium: 'border-l-yellow-400',
  high: 'border-l-red-400',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  function handleSave() {
    onEdit(todo.id, draft);
    setEditing(false);
  }

  function handleCancel() {
    setDraft(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <li
      className={clsx(
        'bg-white rounded-2xl shadow-sm border border-gray-100 border-l-4 px-4 py-3 flex items-center gap-3 group transition-opacity',
        PRIORITY_BORDER[todo.priority],
        todo.completed && 'opacity-60'
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors',
          todo.completed
            ? 'bg-indigo-500 border-indigo-500 text-white'
            : 'border-gray-300 hover:border-indigo-400'
        )}
        aria-label="Toggle todo"
      >
        {todo.completed && <Check size={11} strokeWidth={3} />}
      </button>

      {/* Text / Edit */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full text-sm outline-none border-b border-indigo-400 pb-0.5 bg-transparent text-gray-800"
          />
        ) : (
          <span
            className={clsx(
              'text-sm text-gray-800 block truncate',
              todo.completed && 'line-through text-gray-400'
            )}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Priority badge */}
      {!editing && (
        <span
          className={clsx(
            'text-xs font-medium px-2 py-0.5 rounded-full capitalize flex-shrink-0',
            PRIORITY_BADGE[todo.priority]
          )}
        >
          {todo.priority}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="text-indigo-500 hover:text-indigo-700 p-1 rounded-lg transition-colors"
              aria-label="Save"
            >
              <Check size={15} />
            </button>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors"
              aria-label="Cancel"
            >
              <X size={15} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                setDraft(todo.text);
                setEditing(true);
              }}
              className="text-gray-300 hover:text-indigo-500 p-1 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="text-gray-300 hover:text-red-500 p-1 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Delete"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
