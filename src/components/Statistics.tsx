import { useStatistics } from '../store/todoStore';
import { CheckCircle2, Circle, ListTodo, TrendingUp } from 'lucide-react';

export function Statistics() {
  const stats = useStatistics();

  const cards = [
    {
      title: '全部待办',
      value: stats.total,
      icon: ListTodo,
      textColor: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: '已完成',
      value: stats.completed,
      icon: CheckCircle2,
      textColor: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: '进行中',
      value: stats.pending,
      icon: Circle,
      textColor: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      title: '完成率',
      value: `${stats.completionRate}%`,
      icon: TrendingUp,
      textColor: 'text-purple-500',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-lg shadow-sm p-4 flex items-center gap-3"
        >
          <div className={`${card.bgColor} p-3 rounded-lg`}>
            <card.icon className={`w-5 h-5 ${card.textColor}`} />
          </div>
          <div>
            <p className="text-sm text-gray-500">{card.title}</p>
            <p className="text-xl font-bold text-gray-800">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
