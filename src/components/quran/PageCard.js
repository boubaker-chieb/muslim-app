import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

export default function PageCard({ pageNumber, onPress }) {
  return (
    <TouchableOpacity
      style={styles.pageCard}
      onPress={() => onPress(pageNumber)}
    >
      <LinearGradient
        colors={[colors.surface, colors.background]}
        style={styles.pageGradient}
      >
        <Text style={styles.pageNumber}>صفحة {pageNumber}</Text>
        <Ionicons name="document-outline" size={20} color={colors.primary} />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pageCard: {
    flex: 1,
    margin: spacing.xs,
    borderRadius: borderRadius.md,
    ...shadows.small,
    minHeight: 60,
  },
  pageGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    flex: 1,
  },
  pageNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
});