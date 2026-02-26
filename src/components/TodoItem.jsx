import { memo } from 'react';
import { useTodos } from '../context/TodoContext';

function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo } = useTodos();

  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="w-5 h-5 accent-violet-600 cursor-pointer"
        />
        <span
          className={`text-lg ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-red-500 opacity-0 group-hover:opacity-100 transition hover:scale-110"
      >
        🗑
      </button>
    </div>
  );
}

export default memo(TodoItem);   // ← Memoization!