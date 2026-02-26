import { useTodos } from '../context/TodoContext';

export default function TodoFilters() {
  const { filter, setFilter, allTodos, clearCompleted } = useTodos();

  const pendingCount = allTodos.filter((t) => !t.completed).length;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 text-sm">
      <div className="text-gray-500">
        {pendingCount} tarefa{pendingCount !== 1 ? 's' : ''} pendente{pendingCount !== 1 ? 's' : ''}
      </div>

      <div className="flex gap-1 bg-gray-100 rounded-2xl p-1">
        {['all', 'pending', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-xl font-medium transition ${filter === f
                ? 'bg-white shadow text-violet-600'
                : 'text-gray-600 hover:bg-white/70'
              }`}
          >
            {f === 'all' && 'Todas'}
            {f === 'pending' && 'Pendentes'}
            {f === 'completed' && 'Concluídas'}
          </button>
        ))}
      </div>

      <button
        onClick={clearCompleted}
        className="text-red-500 hover:text-red-600 font-medium transition"
      >
        Limpar concluídas
      </button>
    </div>
  );
}