import { useTodoStore, useFilteredTodos } from '../store/todoStore';
import { TodoItem } from './TodoItem';
import { ClipboardList } from 'lucide-react';

export function TodoList() {
  const todos = useFilteredTodos();
  const toggleComplete = useTodoStore((state) => state.toggleComplete);
  const setEditingTodo = useTodoStore((state) => state.setEditingTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  const handleEdit = (todo: typeof todos[0]) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">暂无待办事项</p>
        <p className="text-gray-400 text-sm mt-1">点击上方按钮添加一个新的待办事项</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleComplete}
          onEdit={handleEdit}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
}
