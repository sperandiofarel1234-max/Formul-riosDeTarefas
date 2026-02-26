import { useState } from 'react';
import { useTodos } from '../context/TodoContext';

export default function TodoForm() {
  const [text, setText] = useState('');
  const { addTodo } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nova tarefa..."
        className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-violet-500"
      />
      <button
        type="submit"
        className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl font-semibold transition"
      >
        Adicionar
      </button>
    </form>
  );
}