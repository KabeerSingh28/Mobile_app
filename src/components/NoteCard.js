import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, CATEGORIES, NOTE_COLORS } from '../constants/theme';

export default function NoteCard({ note, onPress, onShare, onDelete, onTogglePin }) {
  // Find category color configuration
  const categoryConfig = CATEGORIES.find(
    (cat) => cat.id.toLowerCase() === (note.category || 'general').toLowerCase()
  ) || { color: '#64748b', bg: '#f1f5f9' };

  // Find note color theme
  const noteTheme = NOTE_COLORS.find((c) => c.id === note.color) || NOTE_COLORS[0];

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: noteTheme.bg, borderColor: note.isPinned ? '#a5b4fc' : noteTheme.border },
        note.isPinned && styles.cardPinned,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Top Header: Category Tag & Pin / Date */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.badge, { backgroundColor: categoryConfig.bg }]}>
            <Text style={[styles.badgeText, { color: categoryConfig.color }]}>
              {note.category || 'General'}
            </Text>
          </View>
          {note.isPinned && (
            <View style={styles.pinnedBadge}>
              <Text style={styles.pinnedBadgeText}>📌 Pinned</Text>
            </View>
          )}
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.pinButton}
            onPress={onTogglePin}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={[styles.pinIcon, note.isPinned && styles.pinIconActive]}>
              {note.isPinned ? '📌' : '📍'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.date}>{note.updatedAt || note.createdAt}</Text>
        </View>
      </View>

      {/* Note Title */}
      <Text style={styles.title} numberOfLines={1}>
        {note.title}
      </Text>

      {/* Note Description / Snippet */}
      <Text style={styles.description} numberOfLines={2}>
        {note.content}
      </Text>

      {/* Bottom Action Footer */}
      <View style={styles.footer}>
        <Text style={styles.tapToEdit}>Tap to edit</Text>

        <View style={styles.actions}>
          {/* Share Button */}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={onShare}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.shareText}>↗ Share</Text>
          </TouchableOpacity>

          {/* Delete Button */}
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={onDelete}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.deleteText}>✕ Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2, // Android shadow
  },
  cardPinned: {
    borderWidth: 1.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  pinnedBadge: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  pinnedBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4338ca',
  },
  pinButton: {
    padding: 2,
  },
  pinIcon: {
    fontSize: 14,
    opacity: 0.5,
  },
  pinIconActive: {
    opacity: 1,
  },
  date: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 10,
  },
  tapToEdit: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  actionButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
  },
  shareText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  deleteText: {
    fontSize: 13,
    color: COLORS.danger,
    fontWeight: '600',
  },
});
