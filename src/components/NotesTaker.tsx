'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';

interface Note {
  id: string;
  className: string;
  originalText: string;
  summary: string;
  keywords?: string[];
  createdAt: string;
}

export default function NotesTaker({ onDataChange }: { onDataChange?: () => void }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [noteText, setNoteText] = useState('');
  const [className, setClassName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fetch notes on mount
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setError('');
      const result = await apiClient.get<Note[]>('/api/notes');
      setNotes(result.data || []);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
      setError('Failed to load notes. Please log in.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim() || !className.trim()) return;

    setSubmitting(true);
    try {
      setError('');
      const newNote = await apiClient.post<Note>('/api/notes', {
        className,
        originalText: noteText,
        summaryLength: 'medium',
      });

      const noteToAdd: Note = {
        ...newNote,
        keywords: typeof newNote.keywords === 'string' 
          ? JSON.parse(newNote.keywords)
          : (newNote.keywords || []),
        createdAt: newNote.createdAt || new Date().toISOString(),
      } as Note;

      setNotes([noteToAdd, ...notes]);
      setNoteText('');
      setClassName('');
      onDataChange?.();
    } catch (error) {
      console.error('Failed to save note:', error);
      setError('Failed to save note');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      setError('');
      await apiClient.delete(`/api/notes/${id}`);
      onDataChange?.();
      setNotes(notes.filter((n) => n.id !== id));
    } catch (error) {
      console.error('Failed to delete note:', error);
      setError('Failed to delete note');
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
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Take Notes</h2>
        <form onSubmit={handleAddNote} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Class Name"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 col-span-2"
              required
            />
            <textarea
              placeholder="Write your notes here... (will be automatically summarized)"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 col-span-2 h-32 resize-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {submitting ? 'Summarizing...' : 'Add Note & Summarize'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Notes</h2>
        <div className="space-y-4">
          {notes.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No notes yet. Start taking notes to get summaries!
            </p>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className="p-4 bg-yellow-50 rounded-lg border border-yellow-200 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{note.className}</h3>
                    <p className="text-xs text-gray-500">{note.createdAt}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="text-red-600 hover:text-red-800 font-semibold transition"
                  >
                    Delete
                  </button>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Summary:</p>
                  <p className="text-sm text-gray-600">{note.summary}</p>
                </div>
                {note.keywords && note.keywords.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Key Topics:</p>
                    <div className="flex flex-wrap gap-2">
                      {note.keywords.map((keyword, idx) => (
                        <span
                          key={idx}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <details className="mt-2">
                  <summary className="cursor-pointer text-xs text-blue-600 hover:text-blue-700">
                    View Full Notes
                  </summary>
                  <p className="text-sm text-gray-600 mt-2 bg-white p-2 rounded border border-gray-200">
                    {note.originalText}
                  </p>
                </details>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
