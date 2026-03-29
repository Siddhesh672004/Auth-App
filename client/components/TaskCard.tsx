'use client';

interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  // hand-picked colors for status badges
  const statusColors = {
    todo: { bg: '#d0e8f1', text: '#1a5f7a' },
    'in-progress': { bg: '#fef3c7', text: '#92400e' },
    done: { bg: '#d1fae5', text: '#065f46' },
  };

  const priorityColors = {
    low: { bg: '#dbeafe', text: '#1e40af' },
    medium: { bg: '#fef3c7', text: '#92400e' },
    high: { bg: '#fecaca', text: '#991b1b' },
  };

  return (
    <div className="bg-white rounded-xl border border-ice-cold p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="text-purple-pain hover:opacity-80"
            title="Edit task"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="text-red-500 hover:opacity-80"
            title="Delete task"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          <span
            className="px-3 py-1 rounded-lg text-xs font-semibold"
            style={{
              backgroundColor: statusColors[task.status].bg,
              color: statusColors[task.status].text,
            }}
          >
            {task.status}
          </span>
          <span
            className="px-2.5 py-1 rounded-lg text-xs font-semibold"
            style={{
              backgroundColor: priorityColors[task.priority].bg,
              color: priorityColors[task.priority].text,
            }}
          >
            {task.priority}
          </span>
        </div>

        <span className="text-xs text-gray-500">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}
