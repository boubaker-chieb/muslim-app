import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

export default function QiblaInstructions() {
  return (
    <View style={styles.instructionsContainer}>
      <LinearGradient
        colors={[colors.surface, colors.background]}
        style={styles.instructionsGradient}
      >
        <Ionicons name="information-circle" size={24} color={colors.primary} />
        <View style={styles.instructionsText}>
          <Text style={styles.instructionTitle}>كيفية الاستخدام:</Text>
          <Text style={styles.instructionStep}>
            1. امسك الجهاز بشكل مسطح أفقياً
          </Text>
          <Text style={styles.instructionStep}>
            2. وجه الجهاز نحو الخط الأخضر (اتجاه القبلة)
          </Text>
          <Text style={styles.instructionStep}>
            3. عندما يتطابق الخط الأحمر مع الأخضر، ستكون متجهاً نحو القبلة
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  instructionsContainer: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    ...shadows.small,
  },
  instructionsGradient: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'flex-start',
  },
  instructionsText: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  instructionStep: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    lineHeight: 20,
  },
});