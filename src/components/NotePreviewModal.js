import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { COLORS, CATEGORIES, NOTE_COLORS } from '../constants/theme';

export default function NotePreviewModal({ visible, note, onClose, onEdit }) {
  if (!note) return null;

  const categoryConfig = CATEGORIES.find(
    (cat) => cat.id.toLowerCase() === (note.category || 'general').toLowerCase()
  ) || { color: '#64748b', bg: '#f1f5f9' };

  const noteTheme = NOTE_COLORS.find((c) => c.id === note.color) || NOTE_COLORS[0];

  const charCount = note.content ? note.content.length : 0;
  const wordCount = note.content && note.content.trim() ? note.content.trim().split(/\s+/).length : 0;

  const handleShare = async () => {
    try {
      await Share.share({
        title: note.title,
        message: `${note.title}\n\n${note.content}\n\n— Shared from Notes App`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: noteTheme.bg }]}>
          {/* Header Bar */}
          <View style={styles.header}>
            <View style={styles.headerBadges}>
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

            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Title and Metadata */}
          <Text style={styles.title}>{note.title}</Text>
          <Text style={styles.metaText}>
            Updated: {note.updatedAt || note.createdAt} • {wordCount} words • {charCount} chars
          </Text>

          <View style={styles.divider} />

          {/* Scrollable Content */}
          <ScrollView
            style={styles.contentScroll}
            contentContainerStyle={styles.scrollInner}
            showsVerticalScrollIndicator={true}
          >
            <Text style={styles.bodyContent}>{note.content}</Text>
          </ScrollView>

          {/* Action Footer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.footerAction} onPress={handleShare}>
              <Text style={styles.shareText}>↗ Share</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.footerAction, styles.editAction]}
              onPress={() => {
                onClose();
                onEdit(note);
              }}
            >
              <Text style={styles.editText}>✏️ Edit Note</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'flex-end',
  },
  container: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 32,
    maxHeight: '88%',
    minHeight: '55%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerBadges: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  pinnedBadge: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  pinnedBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4338ca',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 6,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 14,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.07)',
    marginBottom: 14,
  },
  contentScroll: {
    flex: 1,
  },
  scrollInner: {
    paddingBottom: 20,
  },
  bodyContent: {
    fontSize: 16,
    lineHeight: 25,
    color: COLORS.text,
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.07)',
    paddingTop: 14,
    marginTop: 10,
  },
  footerAction: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  editAction: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  editText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
});
