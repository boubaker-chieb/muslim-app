import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

export default function JuzCard({ juz, onPress }) {
  return (
    <TouchableOpacity
      style={styles.juzCard}
      onPress={() => onPress(juz)}
    >
      <LinearGradient
        colors={[colors.primary, colors.primaryLight]}
        style={styles.juzGradient}
      >
        <View style={styles.juzNumber}>
          <Text style={styles.juzNumberText}>{juz.number}</Text>
        </View>
        
        <View style={styles.juzInfo}>
          <Text style={styles.juzName}>الجزء {juz.number}</Text>
          <Text style={styles.juzNameAr}>{juz.name}</Text>
          <Text style={styles.juzPages}>
            الصفحات {juz.pages[0]} - {juz.pages[1]}
          </Text>
        </View>

        <View style={styles.juzAction}>
          <Ionicons name="chevron-forward" size={24} color={colors.surface} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  juzCard: {
    flex: 1,
    margin: spacing.xs,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  juzGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    minHeight: 80,
  },
  juzNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  juzNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
  juzInfo: {
    flex: 1,
  },
  juzName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  juzNameAr: {
    fontSize: 12,
    color: colors.surface,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  juzPages: {
    fontSize: 10,
    color: colors.surface,
    opacity: 0.8,
  },
  juzAction: {
    padding: spacing.xs,
  },
});