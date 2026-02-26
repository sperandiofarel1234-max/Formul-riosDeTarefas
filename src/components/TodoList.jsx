import TodoItem from './TodoItem';
import { useTodos } from '../context/TodoContext';

export default function TodoList() {
  const { todos } = useTodos();

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        Nenhuma tarefa aqui ainda... 🎉
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}