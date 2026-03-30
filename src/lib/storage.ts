// In-memory data store with localStorage persistence
interface StorageData {
  schedules: any[];
  notes: any[];
  user: any;
}

const STORAGE_KEY = 'studentflow_data';

let dataStore: StorageData = {
  schedules: [],
  notes: [],
  user: null,
};

// Initialize from localStorage
function loadFromStorage() {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        dataStore = JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load data from storage:', e);
      }
    }
  }
}

// Save to localStorage
function saveToStorage() {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataStore));
  }
}

// Schedule operations
export function addSchedule(schedule: any) {
  loadFromStorage();
  const newSchedule = {
    ...schedule,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  dataStore.schedules.push(newSchedule);
  saveToStorage();
  return newSchedule;
}

export function getSchedules() {
  loadFromStorage();
  return dataStore.schedules;
}

export function deleteSchedule(id: string) {
  loadFromStorage();
  dataStore.schedules = dataStore.schedules.filter(s => s.id !== id);
  saveToStorage();
}

export function updateSchedule(id: string, updates: any) {
  loadFromStorage();
  const schedule = dataStore.schedules.find(s => s.id === id);
  if (schedule) {
    Object.assign(schedule, updates);
    saveToStorage();
  }
  return schedule;
}

// Notes operations
export function addNote(note: any) {
  loadFromStorage();
  const newNote = {
    ...note,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  dataStore.notes.unshift(newNote);
  saveToStorage();
  return newNote;
}

export function getNotes() {
  loadFromStorage();
  return dataStore.notes;
}

export function deleteNote(id: string) {
  loadFromStorage();
  dataStore.notes = dataStore.notes.filter(n => n.id !== id);
  saveToStorage();
}

export function updateNote(id: string, updates: any) {
  loadFromStorage();
  const note = dataStore.notes.find(n => n.id === id);
  if (note) {
    Object.assign(note, updates);
    saveToStorage();
  }
  return note;
}

// User operations
export function setUser(user: any) {
  loadFromStorage();
  dataStore.user = user;
  saveToStorage();
}

export function getUser() {
  loadFromStorage();
  return dataStore.user;
}

export function logout() {
  loadFromStorage();
  dataStore.user = null;
  saveToStorage();
}
