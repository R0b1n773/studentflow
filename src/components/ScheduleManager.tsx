'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';

interface Class {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  day: string;
  room?: string;
}

export default function ScheduleManager({ onDataChange }: { onDataChange?: () => void }) {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    startTime: '',
    endTime: '',
    day: '',
    room: '',
  });

  // Fetch schedules on mount
  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      setError('');
      const result = await apiClient.get<Class[]>('/api/schedules');
      setClasses(result.data || []);
    } catch (error) {
      console.error('Failed to fetch schedules:', error);
      setError('Failed to load schedules. Please log in.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.startTime && formData.endTime && formData.day) {
      try {
        setError('');
        const response = await apiClient.post<Class>('/api/schedules', formData);
        const newClass = response as Class;
        setClasses([...classes, newClass]);
        setFormData({ name: '', startTime: '', endTime: '', day: '', room: '' });
        onDataChange?.();
      } catch (error) {
        console.error('Failed to add class:', error);
        setError('Failed to add class');
      }
    }
  };

  const handleDeleteClass = async (id: string) => {
    try {
      setError('');
      await apiClient.delete(`/api/schedules/${id}`);
      onDataChange?.();
      setClasses(classes.filter((c) => c.id !== id));
    } catch (error) {
      console.error('Failed to delete class:', error);
      setError('Failed to delete class');
    }
  };

  return (
    <div className="space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">{error}</p>
        </div>
      )}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Class</h2>
        <form onSubmit={handleAddClass} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Class Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <select
              value={formData.day}
              onChange={(e) =>
                setFormData({ ...formData, day: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Day</option>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
            </select>
            <input
              type="time"
              value={formData.startTime}
              onChange={(e) =>
                setFormData({ ...formData, startTime: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="time"
              value={formData.endTime}
              onChange={(e) =>
                setFormData({ ...formData, endTime: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Room (optional)"
              value={formData.room}
              onChange={(e) =>
                setFormData({ ...formData, room: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 col-span-2"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add Class
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Schedule</h2>
        <div className="space-y-4">
          {classes.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No classes added yet. Add one to get started!
            </p>
          ) : (
            classes.map((cls) => (
              <div
                key={cls.id}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">{cls.name}</h3>
                  <p className="text-sm text-gray-600">
                    {cls.day} • {cls.startTime} - {cls.endTime}
                    {cls.room && ` • ${cls.room}`}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteClass(cls.id)}
                  className="text-red-600 hover:text-red-800 font-semibold transition"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
