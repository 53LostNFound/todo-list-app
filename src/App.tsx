import { useTodoStore } from './store/todoStore';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { FilterBar } from './components/FilterBar';
import { SearchBar } from './components/SearchBar';
import { Statistics } from './components/Statistics';
import { ClipboardList } from 'lucide-react';

function App() {
  const addTodo = useTodoStore((state) => state.addTodo);
  const updateTodo = useTodoStore((state) => state.updateTodo);
  const editingTodo = useTodoStore((state) => state.editingTodo);
  const setEditingTodo = useTodoStore((state) => state.setEditingTodo);

  const handleSubmit = (data: Parameters<typeof addTodo>[0]) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, data);
      setEditingTodo(null);
    } else {
      addTodo(data);
    }
  };

  const handleCancel = () => {
    setEditingTodo(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardList className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">待办事项</h1>
          </div>
          <p className="text-gray-600">高效管理你的日常任务</p>
        </header>

        <div className="space-y-6">
          <Statistics />

          <TodoForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            editingTodo={editingTodo}
          />

          <SearchBar />

          <FilterBar />

          <TodoList />
        </div>
      </div>
    </div>
  );
}

export default App;
