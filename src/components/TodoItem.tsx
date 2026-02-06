import { Check, Trash2, Edit2, Calendar } from 'lucide-react';
import { format, isPast, isToday, parseISO } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { Todo, Priority, Category } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const priorityConfig: Record<Priority, { label: string; color: string; bgColor: string }> = {
  low: { label: '低', color: 'text-green-600', bgColor: 'bg-green-100' },
  medium: { label: '中', color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
  high: { label: '高', color: 'text-red-600', bgColor: 'bg-red-100' },
};

const categoryConfig: Record<Category, { label: string; color: string }> = {
  work: { label: '工作', color: 'bg-blue-100 text-blue-800' },
  personal: { label: '个人', color: 'bg-purple-100 text-purple-800' },
  study: { label: '学习', color: 'bg-indigo-100 text-indigo-800' },
  other: { label: '其他', color: 'bg-gray-100 text-gray-800' },
};

export function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const priority = priorityConfig[todo.priority];
  const category = categoryConfig[todo.category];
  
  const getDueDateStatus = () => {
    if (!todo.dueDate || todo.completed) return null;
    const due = parseISO(todo.dueDate);
    if (isPast(due) && !isToday(due)) {
      return { text: '已逾期', color: 'text-red-600 bg-red-50' };
    }
    if (isToday(due)) {
      return { text: '今天到期', color: 'text-orange-600 bg-orange-50' };
    }
    return null;
  };

  const dueStatus = getDueDateStatus();

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border transition-all duration-200 ${
        todo.completed ? 'border-gray-200 opacity-75' : 'border-gray-200 hover:shadow-md'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <button
            onClick={() => onToggle(todo.id)}
            className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
              todo.completed
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 hover:border-green-400'
            }`}
          >
            {todo.completed && <Check className="w-3 h-3 text-white" />}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4
                className={`font-medium text-gray-900 ${
                  todo.completed ? 'line-through text-gray-500' : ''
                }`}
              >
                {todo.title}
              </h4>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => onEdit(todo)}
                  className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  title="编辑"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(todo.id)}
                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  title="删除"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {todo.description && (
              <p className={`mt-1 text-sm ${todo.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                {todo.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className={`px-2 py-0.5 text-xs rounded-full ${category.color}`}>
                {category.label}
              </span>
              <span className={`px-2 py-0.5 text-xs rounded-full ${priority.bgColor} ${priority.color}`}>
                {priority.label}优先级
              </span>
              
              {todo.dueDate && (
                <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${
                  dueStatus ? dueStatus.color : 'text-gray-500 bg-gray-100'
                }`}>
                  <Calendar className="w-3 h-3" />
                  {format(parseISO(todo.dueDate), 'MM月dd日', { locale: zhCN })}
                  {dueStatus && <span className="font-medium">({dueStatus.text})</span>}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
