import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
  Share,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, CATEGORIES } from '../constants/theme';
import {
  getStoredNotes,
  deleteStoredNote,
  togglePinStoredNote,
  resetSampleStoredNotes,
  clearAllStoredNotes,
} from '../storage/notesStorage';
import NoteCard from '../components/NoteCard';
import EmptyState from '../components/EmptyState';
import NotePreviewModal from '../components/NotePreviewModal';

const SORT_OPTIONS = [
  { id: 'newest', label: '📅 Newest' },
  { id: 'oldest', label: '⏳ Oldest' },
  { id: 'alpha', label: '🔤 A-Z' },
];

export default function HomeScreen({ navigation }) {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [previewNote, setPreviewNote] = useState(null);

  // Load notes from AsyncStorage whenever the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  );

  const loadNotes = async () => {
    const stored = await getStoredNotes();
    setNotes(stored);
  };

  // Toggle pinned status of note
  const handleTogglePin = async (note) => {
    const updated = await togglePinStoredNote(note.id);
    setNotes(updated);
  };

  // Reset all active search and category filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  // Handle note deletion with confirmation dialog
  const handleDeleteNote = (note) => {
    Alert.alert(
      'Delete Note',
      `Are you sure you want to delete "${note.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updated = await deleteStoredNote(note.id);
            setNotes(updated);
          },
        },
      ]
    );
  };

  // Handle storage management options
  const handleOpenStorageMenu = () => {
    Alert.alert(
      'Notebook Options',
      'Manage your notes storage or restore initial sample data.',
      [
        {
          text: '🔄 Restore Sample Notes',
          onPress: () => {
            Alert.alert(
              'Restore Samples?',
              'This will reset your notebook to the initial sample notes.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Restore',
                  onPress: async () => {
                    const samples = await resetSampleStoredNotes();
                    setNotes(samples);
                  },
                },
              ]
            );
          },
        },
        {
          text: '🗑 Clear All Notes',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Clear All Notes?',
              'Are you sure you want to delete all saved notes? This action cannot be undone.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Clear All',
                  style: 'destructive',
                  onPress: async () => {
                    const empty = await clearAllStoredNotes();
                    setNotes(empty);
                  },
                },
              ]
            );
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  // Handle sharing note content using native Share API
  const handleShareNote = async (note) => {
    try {
      await Share.share({
        title: note.title,
        message: `${note.title}\n\n${note.content}\n\n— Shared from Notes App`,
      });
    } catch (error) {
      console.error('Error sharing note:', error);
      Alert.alert('Share Failed', 'Could not share this note.');
    }
  };

  const isFiltering = searchQuery.length > 0 || selectedCategory !== 'all';
  const pinnedCount = notes.filter((n) => n.isPinned).length;

  // Filter notes based on active search text and selected category
  const filteredNotes = notes
    .filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' ||
        (note.category && note.category.toLowerCase() === selectedCategory.toLowerCase());

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      // Pinned notes always stay on top
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;

      // Apply chosen sorting criterion
      if (sortBy === 'oldest') {
        return (a.id || 0) > (b.id || 0) ? 1 : -1;
      }
      if (sortBy === 'alpha') {
        return a.title.localeCompare(b.title);
      }
      // Default: newest first (highest id/timestamp first)
      return (b.id || 0) > (a.id || 0) ? 1 : -1;
    });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Search Bar & Options Button */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notes by title or content..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Options Button */}
        <TouchableOpacity
          style={styles.optionsButton}
          onPress={handleOpenStorageMenu}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.optionsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filter Chips */}
      <View style={styles.filterWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.chip,
                  isSelected && styles.chipSelected,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text
                  style={[
                    styles.chipText,
                    isSelected && styles.chipTextSelected,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Sub-bar: Summary Banner & Sort Options */}
      <View style={styles.sortBar}>
        <View style={styles.summaryContainer}>
          <Text style={styles.countText}>
            {isFiltering ? `${filteredNotes.length} of ${notes.length}` : `${notes.length}`} {notes.length === 1 ? 'note' : 'notes'}
            {pinnedCount > 0 && ` • 📌 ${pinnedCount}`}
          </Text>
          {isFiltering && (
            <TouchableOpacity style={styles.clearFilterPill} onPress={handleResetFilters}>
              <Text style={styles.clearFilterPillText}>Reset</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.sortOptionsGroup}>
          {SORT_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              style={[
                styles.sortChip,
                sortBy === opt.id && styles.sortChipActive,
              ]}
              onPress={() => setSortBy(opt.id)}
            >
              <Text
                style={[
                  styles.sortChipText,
                  sortBy === opt.id && styles.sortChipTextActive,
                ]}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Notes List or Empty State */}
      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => setPreviewNote(item)}
            onShare={() => handleShareNote(item)}
            onDelete={() => handleDeleteNote(item)}
            onTogglePin={() => handleTogglePin(item)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            isSearching={isFiltering}
            searchQuery={searchQuery}
            onAddPress={() => navigation.navigate('AddNote')}
            onResetFilters={handleResetFilters}
          />
        }
      />

      {/* Note Full-screen Reader Preview Modal */}
      <NotePreviewModal
        visible={previewNote !== null}
        note={previewNote}
        onClose={() => setPreviewNote(null)}
        onEdit={(note) => navigation.navigate('EditNote', { note })}
      />

      {/* Floating Action Button (FAB) to Add Note */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddNote')}
        activeOpacity={0.85}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    gap: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    padding: 0,
  },
  clearIcon: {
    fontSize: 14,
    color: COLORS.textMuted,
    paddingHorizontal: 4,
  },
  optionsButton: {
    width: 44,
    height: 44,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionsIcon: {
    fontSize: 18,
  },
  filterWrapper: {
    marginBottom: 8,
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  sortBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  summaryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  clearFilterPill: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  clearFilterPillText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
  },
  sortOptionsGroup: {
    flexDirection: 'row',
    gap: 6,
  },
  sortChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  sortChipActive: {
    backgroundColor: COLORS.primaryLight,
  },
  sortChipText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  sortChipTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 90, // Leave space for FAB
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  fabIcon: {
    color: '#ffffff',
    fontSize: 32,
    lineHeight: 34,
    fontWeight: '300',
  },
});
