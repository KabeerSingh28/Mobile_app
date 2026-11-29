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
} from 'react-native';
import { COLORS, CATEGORIES, NOTE_COLORS } from '../constants/theme';
import { addStoredNote } from '../storage/notesStorage';

const MAX_TITLE_LENGTH = 100;

export default function AddNoteScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [selectedColor, setSelectedColor] = useState('white');
  const [isSaving, setIsSaving] = useState(false);

  // Available categories excluding the 'all' filter option
  const selectableCategories = CATEGORIES.filter((cat) => cat.id !== 'all');

  // Word and character count statistics
  const trimmedContent = content.trim();
  const charCount = content.length;
  const wordCount = trimmedContent ? trimmedContent.split(/\s+/).length : 0;
  const isTitleNearLimit = title.length >= MAX_TITLE_LENGTH - 15;

  const handleSave = async () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    // Guard: Title cannot be empty or only whitespace
    if (!cleanTitle) {
      Alert.alert(
        'Missing Title',
        'Please enter a title for your note. Title cannot be empty or just spaces.'
      );
      return;
    }

    // Guard: Content cannot be empty or only whitespace
    if (!cleanContent) {
      Alert.alert(
        'Missing Content',
        'Please write some content for your note before saving.'
      );
      return;
    }

    // Guard: Content length safety limit (10,000 chars)
    if (cleanContent.length > 10000) {
      Alert.alert(
        'Content Too Long',
        'Your note content exceeds the 10,000 character limit. Please shorten it.'
      );
      return;
    }

    try {
      setIsSaving(true);
      await addStoredNote({
        title: cleanTitle,
        content: cleanContent,
        category,
        color: selectedColor,
      });
      // Go back to Home screen
      navigation.goBack();
    } catch (error) {
      console.error('Error saving note:', error);
      Alert.alert('Save Failed', 'An error occurred while saving. Please try again.');
    } finally {
      setIsSaving(false);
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
          placeholder="e.g., Operating Systems Lecture Notes"
          placeholderTextColor={COLORS.textMuted}
          value={title}
          onChangeText={setTitle}
          maxLength={MAX_TITLE_LENGTH}
          returnKeyType="next"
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
          placeholder="Type your note details here..."
          placeholderTextColor={COLORS.textMuted}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        {/* Action Buttons */}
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
            onPress={handleSave}
            disabled={isSaving}
          >
            <Text style={styles.saveButtonText}>
              {isSaving ? 'Saving...' : 'Save Note'}
            </Text>
          </TouchableOpacity>
        </View>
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
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 12,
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
});
