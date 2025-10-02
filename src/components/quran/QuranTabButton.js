import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius } from '../../constants/theme';

export default function QuranTabButton({ id, title, icon, isActive, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.activeTabButton]}
      onPress={onPress}
    >
      <LinearGradient
        colors={isActive ? [colors.primary, colors.primaryLight] : [colors.surface, colors.surface]}
        style={styles.tabGradient}
      >
        <Ionicons 
          name={icon} 
          size={20} 
          color={isActive ? colors.surface : colors.textSecondary} 
        />
        <Text style={[
          styles.tabText,
          isActive && styles.activeTabText
        ]}>
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tabButton: {
    flex: 1,
    marginHorizontal: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  activeTabButton: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  tabText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  activeTabText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});