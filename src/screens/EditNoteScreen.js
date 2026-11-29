import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Share,
} from 'react-native';
import { COLORS, CATEGORIES, NOTE_COLORS } from '../constants/theme';
import { updateStoredNote, deleteStoredNote } from '../storage/notesStorage';

const MAX_TITLE_LENGTH = 100;

export default function EditNoteScreen({ route, navigation }) {
  const initialNote = route.params?.note;

  // Initialize state with note details passed through navigation
  const [title, setTitle] = useState(initialNote?.title || '');
  const [content, setContent] = useState(initialNote?.content || '');
  const [category, setCategory] = useState(initialNote?.category || 'General');
  const [selectedColor, setSelectedColor] = useState(initialNote?.color || 'white');
  const [isSaving, setIsSaving] = useState(false);

  // Available categories excluding the 'all' filter option
  const selectableCategories = CATEGORIES.filter((cat) => cat.id !== 'all');

  // Word and character counts
  const trimmedContent = content.trim();
  const charCount = content.length;
  const wordCount = trimmedContent ? trimmedContent.split(/\s+/).length : 0;
  const isTitleNearLimit = title.length >= MAX_TITLE_LENGTH - 15;

  const handleUpdate = async () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    // Guard: Title cannot be empty
    if (!cleanTitle) {
      Alert.alert(
        'Missing Title',
        'Please enter a title for your note. Title cannot be empty or just spaces.'
      );
      return;
    }

    // Guard: Content cannot be empty
    if (!cleanContent) {
      Alert.alert(
        'Missing Content',
        'Please enter some content for your note before updating.'
      );
      return;
    }

    // Guard: Safety character limit
    if (cleanContent.length > 10000) {
      Alert.alert(
        'Content Too Long',
        'Your note content exceeds the 10,000 character limit. Please shorten it.'
      );
      return;
    }

    try {
      setIsSaving(true);
      await updateStoredNote({
        id: initialNote.id,
        title: cleanTitle,
        content: cleanContent,
        category,
        color: selectedColor,
      });
      navigation.goBack();
    } catch (error) {
      console.error('Error updating note:', error);
      Alert.alert('Update Failed', 'An error occurred while updating. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      `Are you sure you want to delete "${initialNote?.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteStoredNote(initialNote.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: title,
        message: `${title}\n\n${content}\n\n— Shared from Notes App`,
      });
    } catch (error) {
      console.error('Error sharing note:', error);
      Alert.alert('Share Failed', 'Could not share this note.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* Note Metadata Banner */}
        <View style={styles.metaBanner}>
          <Text style={styles.metaText}>
            Created: {initialNote?.createdAt || 'N/A'}  •  Updated: {initialNote?.updatedAt || 'N/A'}
          </Text>
          <TouchableOpacity style={styles.shareBadge} onPress={handleShare}>
            <Text style={styles.shareBadgeText}>↗ Share Note</Text>
          </TouchableOpacity>
        </View>

        {/* Title Input & Char Count */}
        <View style={styles.labelRow}>
          <Text style={styles.label}>Title *</Text>
          <Text
            style={[
              styles.charCounter,
              isTitleNearLimit && styles.charCounterWarning,
            ]}
          >
            {title.length}/{MAX_TITLE_LENGTH}
          </Text>
        </View>
        <TextInput
          style={styles.titleInput}
          placeholder="Note title..."
          placeholderTextColor={COLORS.textMuted}
          value={title}
          onChangeText={setTitle}
          maxLength={MAX_TITLE_LENGTH}
        />

        {/* Category Selector */}
        <Text style={styles.label}>Category</Text>
        <View style={styles.categoryRow}>
          {selectableCategories.map((cat) => {
            const isSelected = category === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  { backgroundColor: isSelected ? cat.color : cat.bg },
                ]}
                onPress={() => setCategory(cat.id)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    { color: isSelected ? '#ffffff' : cat.color },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Note Color Theme Selector */}
        <Text style={styles.label}>Card Color Theme</Text>
        <View style={styles.colorRow}>
          {NOTE_COLORS.map((c) => {
            const isSelected = selectedColor === c.id;
            return (
              <TouchableOpacity
                key={c.id}
                style={[
                  styles.colorCircle,
                  { backgroundColor: c.bg, borderColor: isSelected ? COLORS.primary : c.border },
                  isSelected && styles.colorCircleSelected,
                ]}
                onPress={() => setSelectedColor(c.id)}
              >
                {isSelected && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Note Content Input */}
        <View style={styles.labelRow}>
          <Text style={styles.label}>Note Content *</Text>
          <Text style={styles.statsText}>
            {wordCount} {wordCount === 1 ? 'word' : 'words'} • {charCount} chars
          </Text>
        </View>
        <TextInput
          style={styles.contentInput}
          placeholder="Note content..."
          placeholderTextColor={COLORS.textMuted}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        {/* Save & Cancel Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
            disabled={isSaving}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
            onPress={handleUpdate}
            disabled={isSaving}
          >
            <Text style={styles.saveButtonText}>
              {isSaving ? 'Saving...' : 'Update Note'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Delete Button */}
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>🗑 Delete Note</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  metaBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textMuted,
    flex: 1,
  },
  shareBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginLeft: 8,
  },
  shareBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  charCounter: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  charCounterWarning: {
    color: '#d97706',
    fontWeight: '700',
  },
  statsText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
  },
  titleInput: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorCircleSelected: {
    borderWidth: 2.5,
    borderColor: COLORS.primary,
  },
  checkmark: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  contentInput: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 200,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  saveButton: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
  deleteButton: {
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: COLORS.dangerLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  deleteButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.danger,
  },
});
