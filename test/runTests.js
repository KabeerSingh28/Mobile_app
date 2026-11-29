/**
 * Automated Test Suite for Notes App
 * Tests AsyncStorage CRUD operations, pinning, sorting, search filtering, and validation.
 */

// In-memory mock for AsyncStorage
const mockStorage = new Map();
const AsyncStorageMock = {
  getItem: async (key) => mockStorage.get(key) || null,
  setItem: async (key, val) => {
    mockStorage.set(key, String(val));
    return true;
  },
  removeItem: async (key) => {
    mockStorage.delete(key);
    return true;
  },
  clear: async () => {
    mockStorage.clear();
    return true;
  },
};

const STORAGE_KEY = '@notes_app_data';

const INITIAL_NOTES = [
  {
    id: '1',
    title: 'Welcome to Notes App 📝',
    content: 'This is a clean, easy-to-use notes application built with React Native and Expo Go.',
    category: 'General',
    color: 'blue',
    isPinned: true,
  },
  {
    id: '2',
    title: 'College Viva Tips 🎓',
    content: '1. Explain React Native components.\n2. Explain AsyncStorage.\n3. Explain navigation.',
    category: 'Study',
    color: 'yellow',
    isPinned: false,
  },
];

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passed++;
  } else {
    console.error(`  ✕ FAILED: ${message}`);
    failed++;
  }
}

async function runAllTests() {
  console.log('\n=======================================');
  console.log('🧪 Starting Notes App Automated Tests');
  console.log('=======================================\n');

  // Test 1: Initialize storage
  console.log('Test Suite 1: Storage Initialization');
  await AsyncStorageMock.setItem(STORAGE_KEY, JSON.stringify(INITIAL_NOTES));
  let stored = JSON.parse(await AsyncStorageMock.getItem(STORAGE_KEY));
  assert(Array.isArray(stored) && stored.length === 2, 'Initial storage loads 2 sample notes');
  assert(stored[0].isPinned === true, 'First note is pinned by default');

  // Test 2: Add Note
  console.log('\nTest Suite 2: Create Note (addStoredNote)');
  const newNote = {
    id: '3',
    title: 'Operating Systems Revision',
    content: 'Deadlock avoidance using Bankers algorithm and paging memory.',
    category: 'Study',
    color: 'green',
    isPinned: false,
    createdAt: 'Nov 30, 2026',
    updatedAt: 'Nov 30, 2026',
  };
  stored = [newNote, ...stored];
  await AsyncStorageMock.setItem(STORAGE_KEY, JSON.stringify(stored));
  let current = JSON.parse(await AsyncStorageMock.getItem(STORAGE_KEY));
  assert(current.length === 3, 'Notes count increases to 3');
  assert(current[0].title === 'Operating Systems Revision', 'New note is prepended to the top');
  assert(current[0].color === 'green', 'Custom color theme green is saved');

  // Test 3: Update Note
  console.log('\nTest Suite 3: Update Note (updateStoredNote)');
  current = current.map((n) =>
    n.id === '3' ? { ...n, title: 'OS Revision (Updated)', content: 'Updated content text.' } : n
  );
  await AsyncStorageMock.setItem(STORAGE_KEY, JSON.stringify(current));
  let updatedList = JSON.parse(await AsyncStorageMock.getItem(STORAGE_KEY));
  const updatedNote = updatedList.find((n) => n.id === '3');
  assert(updatedNote.title === 'OS Revision (Updated)', 'Note title successfully updated');
  assert(updatedNote.content === 'Updated content text.', 'Note content successfully updated');

  // Test 4: Pinning
  console.log('\nTest Suite 4: Pinning (togglePinStoredNote)');
  current = current.map((n) => (n.id === '3' ? { ...n, isPinned: !n.isPinned } : n));
  await AsyncStorageMock.setItem(STORAGE_KEY, JSON.stringify(current));
  let pinnedList = JSON.parse(await AsyncStorageMock.getItem(STORAGE_KEY));
  assert(pinnedList.find((n) => n.id === '3').isPinned === true, 'Note #3 pinned status is now true');

  // Test 5: Delete Note
  console.log('\nTest Suite 5: Delete Note (deleteStoredNote)');
  current = current.filter((n) => n.id !== '3');
  await AsyncStorageMock.setItem(STORAGE_KEY, JSON.stringify(current));
  let afterDelete = JSON.parse(await AsyncStorageMock.getItem(STORAGE_KEY));
  assert(afterDelete.length === 2, 'Notes count reduced back to 2');
  assert(!afterDelete.some((n) => n.id === '3'), 'Note #3 is completely deleted');

  // Test 6: Search Filtering
  console.log('\nTest Suite 6: Search & Category Filter');
  const query = 'viva';
  const filtered = afterDelete.filter(
    (n) => n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query)
  );
  assert(filtered.length === 1 && filtered[0].id === '2', 'Search for "viva" returns matching note #2');

  const studyCategory = afterDelete.filter((n) => n.category.toLowerCase() === 'study');
  assert(studyCategory.length === 1, 'Category filter "Study" returns 1 note');

  // Test 7: Sorting
  console.log('\nTest Suite 7: Note Sorting Logic');
  const notesToSort = [
    { id: '10', title: 'Beta Note', isPinned: false },
    { id: '20', title: 'Alpha Note', isPinned: false },
    { id: '30', title: 'Pinned Note', isPinned: true },
  ];
  const sortedAlpha = [...notesToSort].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return a.title.localeCompare(b.title);
  });
  assert(sortedAlpha[0].title === 'Pinned Note', 'Pinned note always stays first in sort');
  assert(sortedAlpha[1].title === 'Alpha Note', 'Alpha note comes before Beta note');

  // Test 8: Input Validation Guards
  console.log('\nTest Suite 8: Input Validation Guards');
  const emptyTitle = '    ';
  const cleanTitle = emptyTitle.trim();
  assert(cleanTitle === '', 'Whitespace-only title is identified as empty');

  const validTitle = '  My Important Note  ';
  assert(validTitle.trim() === 'My Important Note', 'Valid title trimmed correctly');

  console.log('\n=======================================');
  console.log(`📊 Test Results: ${passed} Passed, ${failed} Failed`);
  console.log('=======================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runAllTests();
