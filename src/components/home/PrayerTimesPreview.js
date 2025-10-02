import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../../constants/theme';
import { prayerNames } from '../../utils/prayerCalculator';

const PrayerTimesPreview = ({ prayerTimes, onViewAll }) => {
  if (!prayerTimes) return null;

  const mainPrayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  return (
    <View style={styles.prayerTimesContainer}>
      <Text style={styles.sectionTitle}>أوقات الصلاة اليوم</Text>
      <View style={styles.prayerTimesGrid}>
        {mainPrayers.map((prayer) => (
          <View key={prayer} style={styles.prayerTimeItem}>
            <Text style={styles.prayerTimeName}>
              {prayerNames[prayer]?.ar}
            </Text>
            <Text style={styles.prayerTimeValue}>
              {prayerTimes[prayer]}
            </Text>
          </View>
        ))}
      </View>
      <TouchableOpacity
        style={styles.viewAllButton}
        onPress={onViewAll}
      >
        <Text style={styles.viewAllButtonText}>عرض جميع الأوقات</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  prayerTimesContainer: {
    margin: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  prayerTimesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  prayerTimeItem: {
    width: '48%',
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  prayerTimeName: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  prayerTimeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    fontFamily: 'monospace',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
  },
  viewAllButtonText: {
    fontSize: 16,
    color: colors.primary,
    marginRight: spacing.xs,
  },
});

export default PrayerTimesPreview;