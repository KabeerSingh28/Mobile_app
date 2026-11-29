// Theme configuration for the Notes App
// Provides consistent colors, spacing, and styling across all screens

export const COLORS = {
  primary: '#4f46e5',       // Indigo primary accent
  primaryLight: '#eef2ff',  // Soft primary background for badges/buttons
  primaryDark: '#3730a3',
  background: '#f8fafc',    // Clean slate background
  cardBg: '#ffffff',        // Pure white card background
  text: '#0f172a',          // Dark slate for main headings and titles
  textSecondary: '#64748b', // Medium slate for body text and descriptions
  textMuted: '#94a3b8',     // Light slate for timestamps and placeholders
  border: '#e2e8f0',        // Subtle card and divider borders
  danger: '#ef4444',        // Red for delete actions
  dangerLight: '#fef2f2',   // Light red for delete button background
  success: '#10b981',       // Green for save feedback
};

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'General', label: 'General', color: '#64748b', bg: '#f1f5f9' },
  { id: 'Study', label: 'Study', color: '#047857', bg: '#d1fae5' },
  { id: 'Work', label: 'Work', color: '#4338ca', bg: '#e0e7ff' },
  { id: 'Personal', label: 'Personal', color: '#b45309', bg: '#fef3c7' },
  { id: 'Ideas', label: 'Ideas', color: '#7e22ce', bg: '#f3e8ff' },
];

export const FONTS = {
  regular: 'normal',
  medium: '500',
  semiBold: '600',
  bold: '700',
};
