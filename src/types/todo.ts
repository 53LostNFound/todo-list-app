export type Priority = 'low' | 'medium' | 'high';
export type Category = 'work' | 'personal' | 'study' | 'other';

export interface Todo {
  id: string;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  dueDate: string;
  completed: boolean;
  createdAt: string;
}

export interface FilterState {
  category: Category | 'all';
  priority: Priority | 'all';
  status: 'all' | 'completed' | 'pending';
}

export interface TodoFormData {
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  dueDate: string;
}
