import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import StatsBar from '@/components/StatsBar';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const todosApi = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-10 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-indigo-500 text-white rounded-xl p-2.5 shadow-md">
            <CheckSquare size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight">My Todos</h1>
            <p className="text-sm text-gray-500">Stay organised, get things done.</p>
          </div>
        </div>

        {/* Add Form */}
        <AddTodoForm onAdd={todosApi.addTodo} />

        {/* Stats */}
        <StatsBar
          activeCount={todosApi.activeCount}
          completedCount={todosApi.completedCount}
          total={todosApi.todos.length}
        />

        {/* Filter */}
        <FilterBar
          filter={todosApi.filter}
          onFilterChange={todosApi.setFilter}
          onClearCompleted={todosApi.clearCompleted}
          completedCount={todosApi.completedCount}
          onToggleAll={todosApi.toggleAll}
          hasTodos={todosApi.todos.length > 0}
        />

        {/* List */}
        <TodoList
          todos={todosApi.filtered}
          onToggle={todosApi.toggleTodo}
          onDelete={todosApi.deleteTodo}
          onEdit={todosApi.editTodo}
        />

        {todosApi.filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <CheckSquare size={48} className="mx-auto mb-3 opacity-30" />
            <p className="text-lg font-medium">
              {todosApi.filter === 'completed'
                ? 'No completed tasks yet.'
                : todosApi.filter === 'active'
                ? 'No active tasks — great job!'
                : 'Nothing here. Add a task above!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
