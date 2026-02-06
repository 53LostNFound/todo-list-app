import { useTodoStore } from '../store/todoStore';
import { Filter, X } from 'lucide-react';
import type { Category, Priority } from '../types/todo';

const categories: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: '全部分类' },
  { value: 'work', label: '工作' },
  { value: 'personal', label: '个人' },
  { value: 'study', label: '学习' },
  { value: 'other', label: '其他' },
];

const priorities: { value: Priority | 'all'; label: string }[] = [
  { value: 'all', label: '全部优先级' },
  { value: 'high', label: '高' },
  { value: 'medium', label: '中' },
  { value: 'low', label: '低' },
];

const statuses: { value: 'all' | 'completed' | 'pending'; label: string }[] = [
  { value: 'all', label: '全部状态' },
  { value: 'pending', label: '进行中' },
  { value: 'completed', label: '已完成' },
];

export function FilterBar() {
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);

  const hasActiveFilters = 
    filter.category !== 'all' || 
    filter.priority !== 'all' || 
    filter.status !== 'all';

  const clearFilters = () => {
    setFilter({ category: 'all', priority: 'all', status: 'all' });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-gray-700">
          <Filter className="w-4 h-4" />
          <span className="font-medium">筛选</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            <X className="w-3 h-3" />
            清除筛选
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs text-gray-500 mb-1">分类</label>
          <select
            value={filter.category}
            onChange={(e) => setFilter({ category: e.target.value as Category | 'all' })}
            className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">优先级</label>
          <select
            value={filter.priority}
            onChange={(e) => setFilter({ priority: e.target.value as Priority | 'all' })}
            className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {priorities.map((pri) => (
              <option key={pri.value} value={pri.value}>
                {pri.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">状态</label>
          <select
            value={filter.status}
            onChange={(e) => setFilter({ status: e.target.value as 'all' | 'completed' | 'pending' })}
            className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
