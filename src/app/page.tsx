'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/auth/register');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SF</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">StudentFlow</h1>
            </div>
            <div className="flex gap-4 items-center">
              <Link href="/" className="text-gray-600 hover:text-gray-900 font-medium">Home</Link>
              <Link href="/auth/login" className="text-gray-600 hover:text-gray-900 font-medium">Sign In</Link>
              <Link href="/auth/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Never Miss a Class Again
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Manage your school schedule and take intelligent notes all in one place
          </p>
          <button onClick={handleGetStarted} className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
            Get Started Free
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Smart Schedule
            </h3>
            <p className="text-gray-600">
              Add your classes and get automatic time management suggestions
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              AI-Powered Notes
            </h3>
            <p className="text-gray-600">
              Automatic note summarization powered by intelligent algorithms
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">⏰</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Time Tracking
            </h3>
            <p className="text-gray-600">
              Track study time and get insights on your productivity patterns
            </p>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4">
            <h3 className="text-white text-lg font-semibold">Dashboard Preview</h3>
          </div>
          <div className="p-8 grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Today's Classes</h4>
              <div className="space-y-3">
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                  <p className="font-semibold text-gray-900">Mathematics</p>
                  <p className="text-sm text-gray-600">9:00 AM - 10:00 AM</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
                  <p className="font-semibold text-gray-900">English Literature</p>
                  <p className="text-sm text-gray-600">10:30 AM - 11:30 AM</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600">
                  <p className="font-semibold text-gray-900">Physics</p>
                  <p className="text-sm text-gray-600">1:00 PM - 2:00 PM</p>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Smart Notes</h4>
              <div className="space-y-3">
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700">Mathematics Summary</p>
                  <p className="text-xs text-gray-600 mt-2">
                    Key topics: Algebra, Calculus fundamentals, Problem-solving techniques
                  </p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700">English Notes</p>
                  <p className="text-xs text-gray-600 mt-2">
                    Covered: Shakespeare analysis, Literary devices, Essay writing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
