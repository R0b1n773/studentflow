'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import ScheduleManager from '@/components/ScheduleManager';
import NotesTaker from '@/components/NotesTaker';
import { useAuth } from '@/hooks/useAuth';

interface Class {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  day: string;
  room?: string;
}

interface Note {
  id: string;
  className: string;
  summary: string;
  keywords?: string[];
  createdAt: string;
}

export default function Dashboard() {
  const router = useRouter();
  const { user, loading: authLoading, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'schedule' | 'notes' | 'dashboard'>(
    'dashboard'
  );
  const [schedules, setSchedules] = useState<Class[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [todayClasses, setTodayClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);

  // Get current day name
  const getTodayName = () => {
    const days = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    return days[new Date().getDay()];
  };

  // Check authentication status
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [authLoading, isAuthenticated, router]);

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return;

      const [schedulesRes, notesRes] = await Promise.all([
        fetch('/api/schedules', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/notes', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const schedulesData = await schedulesRes.json();
      const notesData = await notesRes.json();

      setSchedules(schedulesData.data || []);
      setNotes(notesData.data || []);

      // Filter today's classes
      const today = getTodayName();
      const todaySchedules = (schedulesData.data || []).filter(
        (s: Class) => s.day === today
      );
      setTodayClasses(todaySchedules);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated, fetchData]);

  const calculateStudyTime = () => {
    const totalMinutes = schedules.reduce((acc, cls) => {
      const [startHour, startMin] = cls.startTime.split(':').map(Number);
      const [endHour, endMin] = cls.endTime.split(':').map(Number);
      const start = startHour * 60 + startMin;
      const end = endHour * 60 + endMin;
      return acc + (end - start);
    }, 0);

    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SF</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">StudentFlow</h1>
            </div>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-lg transition font-semibold ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('schedule')}
                className={`px-4 py-2 rounded-lg transition font-semibold ${
                  activeTab === 'schedule'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Schedule
              </button>
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-4 py-2 rounded-lg transition font-semibold ${
                  activeTab === 'notes'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Notes
              </button>
              <div className="ml-4 flex items-center gap-2 border-l border-gray-200 pl-4">
                <span className="text-sm text-gray-600">{user?.name}</span>
                <button
                  onClick={logout}
                  className="text-sm text-red-600 hover:text-red-700 font-semibold"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Welcome Back, {user?.name?.split(' ')[0]}!
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {schedules.length}
                  </div>
                  <p className="text-gray-600">Classes Added</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {notes.length}
                  </div>
                  <p className="text-gray-600">Notes Taken</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="text-4xl font-bold text-purple-600 mb-2">
                    {calculateStudyTime()}
                  </div>
                  <p className="text-gray-600">Total Study Time</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Today's Classes ({getTodayName()})
                </h3>
                <div className="space-y-3">
                  {todayClasses.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No classes today. Enjoy your day!
                    </p>
                  ) : (
                    todayClasses.map((cls) => (
                      <div
                        key={cls.id}
                        className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600"
                      >
                        <p className="font-semibold text-gray-900">{cls.name}</p>
                        <p className="text-sm text-gray-600">
                          {cls.startTime} - {cls.endTime}
                          {cls.room && ` • ${cls.room}`}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Recent Notes
                </h3>
                <div className="space-y-3">
                  {notes.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No notes yet. Start taking notes!
                    </p>
                  ) : (
                    notes.slice(0, 3).map((note) => (
                      <div
                        key={note.id}
                        className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-600"
                      >
                        <p className="font-semibold text-gray-900">
                          {note.className}
                        </p>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {note.summary}
                        </p>
                      </div>
                    ))
                  )}
                  {notes.length > 0 && (
                    <button
                      onClick={() => setActiveTab('notes')}
                      className="w-full mt-4 text-blue-600 hover:text-blue-700 font-semibold transition"
                    >
                      View All Notes &rarr;
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'schedule' && <ScheduleManager onDataChange={fetchData} />}

        {activeTab === 'notes' && <NotesTaker onDataChange={fetchData} />}
      </div>
    </main>
  );
}
