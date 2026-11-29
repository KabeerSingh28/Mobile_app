import AsyncStorage from '@react-native-async-storage/async-storage';

// Key used to store notes in AsyncStorage
const STORAGE_KEY = '@notes_app_data';

// Initial sample notes to show on first app launch
const INITIAL_NOTES = [
  {
    id: '1',
    title: 'Welcome to Notes App 📝',
    content: 'This is a clean, easy-to-use notes application built with React Native and Expo. You can add, edit, delete, and share your notes.',
    category: 'General',
    createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  },
  {
    id: '2',
    title: 'College Viva Tips 🎓',
    content: '1. Explain React Native components (View, Text, FlatList, TextInput).\n2. Explain AsyncStorage for data persistence.\n3. Explain React Navigation Stack and Share API.',
    category: 'Study',
    createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  },
];

/**
 * Retrieve all notes from AsyncStorage
 * If no notes are stored yet, initializes with initial sample notes.
 */
export async function getStoredNotes() {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue !== null) {
      return JSON.parse(jsonValue);
    } else {
      // First time launch: save and return initial notes
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_NOTES));
      return INITIAL_NOTES;
    }
  } catch (error) {
    console.error('Error reading notes from AsyncStorage:', error);
    return [];
  }
}

/**
 * Save notes array directly to AsyncStorage
 */
export async function saveStoredNotes(notes) {
  try {
    const jsonValue = JSON.stringify(notes);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving notes to AsyncStorage:', error);
    return false;
  }
}

/**
 * Add a new note to storage
 */
export async function addStoredNote(noteData) {
  try {
    const currentNotes = await getStoredNotes();
    const newNote = {
      id: Date.now().toString(),
      title: noteData.title.trim(),
      content: noteData.content.trim(),
      category: noteData.category || 'General',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    const updatedNotes = [newNote, ...currentNotes];
    await saveStoredNotes(updatedNotes);
    return updatedNotes;
  } catch (error) {
    console.error('Error adding note:', error);
    throw error;
  }
}

/**
 * Update an existing note by ID
 */
export async function updateStoredNote(updatedNote) {
  try {
    const currentNotes = await getStoredNotes();
    const updatedNotes = currentNotes.map((note) => {
      if (note.id === updatedNote.id) {
        return {
          ...note,
          title: updatedNote.title.trim(),
          content: updatedNote.content.trim(),
          category: updatedNote.category || note.category,
          updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };
      }
      return note;
    });

    await saveStoredNotes(updatedNotes);
    return updatedNotes;
  } catch (error) {
    console.error('Error updating note:', error);
    throw error;
  }
}

/**
 * Delete a note by ID
 */
export async function deleteStoredNote(noteId) {
  try {
    const currentNotes = await getStoredNotes();
    const filteredNotes = currentNotes.filter((note) => note.id !== noteId);
    await saveStoredNotes(filteredNotes);
    return filteredNotes;
  } catch (error) {
    console.error('Error deleting note:', error);
    throw error;
  }
}
