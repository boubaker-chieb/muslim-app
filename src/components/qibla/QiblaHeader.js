import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors, spacing, borderRadius } from '../../constants/theme';
import { QiblaCalculator } from '../../utils/qiblaCalculator';

export default function QiblaHeader({ 
  qiblaBearing, 
  distanceToKaaba, 
  magnetometer 
}) {
  const getDirectionText = () => {
    const direction = QiblaCalculator.getCompassDirection(qiblaBearing);
    return direction.ar;
  };

  const getQiblaAccuracy = () => {
    const diff = Math.abs(QiblaCalculator.bearingDifference(magnetometer, qiblaBearing));
    
    if (diff <= 5) return { text: 'دقيق جداً', color: colors.success };
    if (diff <= 15) return { text: 'دقيق', color: colors.accent };
    if (diff <= 45) return { text: 'تقريبي', color: colors.warning };
    return { text: 'غير دقيق', color: colors.error };
  };

  const accuracy = getQiblaAccuracy();

  return (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>اتجاه القبلة الشريفة</Text>
      <Text style={styles.subtitle}>مكة المكرمة - المملكة العربية السعودية</Text>
      
      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>الاتجاه</Text>
          <Text style={styles.infoValue}>{getDirectionText()}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>الزاوية</Text>
          <Text style={styles.infoValue}>{QiblaCalculator.formatBearing(qiblaBearing)}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>المسافة</Text>
          <Text style={styles.infoValue}>{Math.round(distanceToKaaba)} كم</Text>
        </View>
      </View>

      <View style={[styles.accuracyIndicator, { backgroundColor: accuracy.color }]}>
        <Text style={styles.accuracyText}>{accuracy.text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: spacing.md,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  accuracyIndicator: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  accuracyText: {
    fontSize: 14,
    color: colors.surface,
    fontWeight: 'bold',
  },
});