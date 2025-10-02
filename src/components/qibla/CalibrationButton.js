import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

export default function CalibrationButton({ isCalibrated, onCalibrate }) {
  if (isCalibrated) return null;

  return (
    <TouchableOpacity style={styles.calibrateButton} onPress={onCalibrate}>
      <LinearGradient
        colors={[colors.warning, colors.accent]}
        style={styles.calibrateGradient}
      >
        <Ionicons name="warning" size={20} color={colors.surface} />
        <Text style={styles.calibrateText}>معايرة البوصلة</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  calibrateButton: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  calibrateGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  calibrateText: {
    fontSize: 16,
    color: colors.surface,
    marginLeft: spacing.sm,
    fontWeight: 'bold',
  },
});