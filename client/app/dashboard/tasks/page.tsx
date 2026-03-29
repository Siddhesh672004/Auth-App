'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/auth';
import api, { ApiResponse } from '@/lib/api';
import Navbar from '@/components/Navbar';
import TaskCard from '@/components/TaskCard';
import TaskModal from '@/components/TaskModal';
import { useToastStore } from '@/components/Toast';

interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

type TaskFormData = {
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
};

export default function TasksPage() {
  const { isAuthenticated } = useAuthStore();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const router = useRouter();
  const { addToast } = useToastStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    fetchTasks();
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter((task) => task.status === statusFilter));
    }
  }, [statusFilter, tasks]);

  const fetchTasks = async () => {
    try {
      const response = await api.get<ApiResponse>('/tasks');
      if (response.data.success) {
        setTasks(response.data.data.tasks);
        setFilteredTasks(response.data.data.tasks);
      }
    } catch (error) {
      addToast('Failed to fetch tasks', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (data: TaskFormData) => {
    try {
      const response = await api.post<ApiResponse>('/tasks', data);
      if (response.data.success) {
        addToast('Task created successfully', 'success');
        fetchTasks();
        setIsModalOpen(false);
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message || 'Failed to create task';
      addToast(message, 'error');
    }
  };

  const handleUpdateTask = async (data: TaskFormData) => {
    if (!selectedTask) return;

    try {
      const response = await api.put<ApiResponse>(`/tasks/${selectedTask._id}`, data);
      if (response.data.success) {
        addToast('Task updated successfully', 'success');
        fetchTasks();
        setIsModalOpen(false);
        setSelectedTask(null);
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message || 'Failed to update task';
      addToast(message, 'error');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      const response = await api.delete<ApiResponse>(`/tasks/${taskId}`);
      if (response.data.success) {
        addToast('Task deleted successfully', 'success');
        fetchTasks();
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message || 'Failed to delete task';
      addToast(message, 'error');
    }
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleOpenCreateModal = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-freeze-purple">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
          <button
            onClick={handleOpenCreateModal}
            className="px-6 py-3 bg-purple-pain text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center space-x-2"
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
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>New Task</span>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Filter by status:</label>
            <div className="flex space-x-2">
              {['all', 'todo', 'in-progress', 'done'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    statusFilter === status
                      ? 'bg-purple-pain text-white'
                      : 'bg-medium-purple text-purple-pain hover:bg-purple-pain hover:text-white'
                  }`}
                >
                  {status === 'all'
                    ? 'All'
                    : status
                        .split('-')
                        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <svg
              className="w-16 h-16 mx-auto text-gray-400 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600 mb-4">
              {statusFilter === 'all'
                ? 'Get started by creating your first task'
                : `No tasks with status "${statusFilter}"`}
            </p>
            {statusFilter === 'all' && (
              <button
                onClick={handleOpenCreateModal}
                className="px-6 py-2 bg-purple-pain text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Create Task
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={selectedTask ? handleUpdateTask : handleCreateTask}
        task={selectedTask}
      />
    </div>
  );
}
