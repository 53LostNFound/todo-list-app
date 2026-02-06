import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Todo, FilterState, TodoFormData } from '../types/todo';

interface TodoState {
  todos: Todo[];
  filter: FilterState;
  searchQuery: string;
  editingTodo: Todo | null;
  
  addTodo: (data: TodoFormData) => void;
  updateTodo: (id: string, data: TodoFormData) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  setFilter: (filter: Partial<FilterState>) => void;
  setSearchQuery: (query: string) => void;
  setEditingTodo: (todo: Todo | null) => void;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      filter: {
        category: 'all',
        priority: 'all',
        status: 'all',
      },
      searchQuery: '',
      editingTodo: null,

      addTodo: (data) => {
        const newTodo: Todo = {
          ...data,
          id: generateId(),
          completed: false,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          todos: [newTodo, ...state.todos],
        }));
      },

      updateTodo: (id, data) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, ...data } : todo
          ),
        }));
      },

      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      toggleComplete: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        }));
      },

      setFilter: (filter) => {
        set((state) => ({
          filter: { ...state.filter, ...filter },
        }));
      },

      setSearchQuery: (query) => {
        set({ searchQuery: query });
      },

      setEditingTodo: (todo) => {
        set({ editingTodo: todo });
      },
    }),
    {
      name: 'todo-storage',
      partialize: (state) => ({ todos: state.todos }),
    }
  )
);

export function useFilteredTodos(): Todo[] {
  const todos = useTodoStore((state) => state.todos);
  const filter = useTodoStore((state) => state.filter);
  const searchQuery = useTodoStore((state) => state.searchQuery);

  return todos.filter((todo) => {
    if (filter.category !== 'all' && todo.category !== filter.category) return false;
    if (filter.priority !== 'all' && todo.priority !== filter.priority) return false;
    if (filter.status === 'completed' && !todo.completed) return false;
    if (filter.status === 'pending' && todo.completed) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchTitle = todo.title.toLowerCase().includes(query);
      const matchDesc = todo.description.toLowerCase().includes(query);
      if (!matchTitle && !matchDesc) return false;
    }
    return true;
  });
}

export function useStatistics() {
  const todos = useTodoStore((state) => state.todos);
  
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return { total, completed, pending, completionRate };
}
