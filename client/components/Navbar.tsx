'use client';

import { useAuthStore } from '@/lib/auth';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { useToastStore } from './Toast';

export default function Navbar() {
  const { user, clearAuth } = useAuthStore();
  const router = useRouter();
  const { addToast } = useToastStore();

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      clearAuth();
      addToast('Logged out successfully', 'success');
      router.push('/login');
    } catch (error) {
      addToast('Logout failed', 'error');
    }
  };

  if (!user) return null;

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-ice-cold shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-purple-pain">Auth App</h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">{user.name}</span>
              <span
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  user.role === 'admin'
                    ? 'bg-purple-pain text-white'
                    : 'bg-medium-purple text-purple-pain'
                }`}
              >
                {user.role}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-purple-pain text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
