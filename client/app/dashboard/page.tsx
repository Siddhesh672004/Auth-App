'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/auth';
import api, { ApiResponse } from '@/lib/api';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

interface TaskStats {
  total: number;
  todo: number;
  inProgress: number;
  done: number;
}

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const [stats, setStats] = useState<TaskStats>({
    total: 0,
    todo: 0,
    inProgress: 0,
    done: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const response = await api.get<ApiResponse>('/tasks/stats');
        if (response.data.success) {
          setStats(response.data.data.stats);
        }
      } catch (error) {
        console.error('Failed to fetch task stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-freeze-purple">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">Here's an overview of your tasks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-purple-pain">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Tasks</h3>
            <p className="text-3xl font-bold text-purple-pain">
              {isLoading ? '...' : stats.total}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm px-6 py-5 border-l-4 border-ice-cold">
            <h3 className="text-sm font-medium text-gray-600 mb-2">To Do</h3>
            <p className="text-3xl font-bold text-gray-900">
              {isLoading ? '...' : stats.todo}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-medium-purple">
            <h3 className="text-sm font-medium text-gray-600 mb-2">In Progress</h3>
            <p className="text-3xl font-bold text-gray-900">
              {isLoading ? '...' : stats.inProgress}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm px-6 py-5 border-l-4 border-green-500">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Done</h3>
            <p className="text-3xl font-bold text-green-600">
              {isLoading ? '...' : stats.done}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/dashboard/tasks"
              className="p-6 border-2 border-ice-cold rounded-xl hover:border-purple-pain hover:shadow-md transition-all group"
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-medium-purple rounded-lg group-hover:bg-purple-pain transition-colors">
                  <svg
                    className="w-6 h-6 text-purple-pain group-hover:text-white"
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
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Manage Tasks</h3>
                  <p className="text-sm text-gray-600">View, create, and edit your tasks</p>
                </div>
              </div>
            </Link>

            <div className="p-6 border-2 border-ice-cold rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-medium-purple rounded-lg">
                  <svg
                    className="w-6 h-6 text-purple-pain"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Profile</h3>
                  <p className="text-sm text-gray-600">
                    {user.email} ({user.role})
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="text-center text-sm text-gray-500 mt-8 pb-4">
          Built with Next.js + Express • {new Date().toLocaleDateString()}
        </footer>
      </main>
    </div>
  );
}
