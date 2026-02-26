
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import { TodoProvider } from './context/TodoContext';

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-fuchsia-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-gray-800 mb-2">✅ Todo List</h1>
            <p className="text-gray-500">Avançado com React + Context + Memo</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <TodoForm />
            <TodoList />
            <TodoFilters />
          </div>

          <p className="text-center text-xs text-gray-400 mt-8">
            Feito com ❤️ usando Context API, Custom Hook e Memoization
          </p>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;