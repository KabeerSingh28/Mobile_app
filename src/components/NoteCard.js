import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, CATEGORIES } from '../constants/theme';

export default function NoteCard({ note, onPress, onShare, onDelete }) {
  // Find category color configuration
  const categoryConfig = CATEGORIES.find(
    (cat) => cat.id.toLowerCase() === (note.category || 'general').toLowerCase()
  ) || { color: '#64748b', bg: '#f1f5f9' };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Top Header: Category Tag & Date */}
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: categoryConfig.bg }]}>
          <Text style={[styles.badgeText, { color: categoryConfig.color }]}>
            {note.category || 'General'}
          </Text>
        </View>
        <Text style={styles.date}>{note.updatedAt || note.createdAt}</Text>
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
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2, // Android shadow
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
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
    borderTopColor: '#f1f5f9',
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
    backgroundColor: COLORS.primaryLight,
  },
  shareText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: COLORS.dangerLight,
  },
  deleteText: {
    fontSize: 13,
    color: COLORS.danger,
    fontWeight: '600',
  },
});
