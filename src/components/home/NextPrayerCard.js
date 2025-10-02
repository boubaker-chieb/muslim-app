import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';
import { prayerNames } from '../../utils/prayerCalculator';

const NextPrayerCard = ({ nextPrayer }) => {
  if (!nextPrayer) return null;

  return (
    <View style={styles.nextPrayerCard}>
      <LinearGradient
        colors={[colors.primary, colors.primaryLight]}
        style={styles.nextPrayerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.nextPrayerContent}>
          <Text style={styles.nextPrayerLabel}>الصلاة القادمة</Text>
          <Text style={styles.nextPrayerName}>
            {prayerNames[nextPrayer.name]?.ar || nextPrayer.name}
          </Text>
          <Text style={styles.nextPrayerTime}>{nextPrayer.time}</Text>
          {nextPrayer.timeLeft && (
            <Text style={styles.nextPrayerCountdown}>
              متبقي: {nextPrayer.timeLeft.hours}س {nextPrayer.timeLeft.minutes}د
            </Text>
          )}
        </View>
        <View style={styles.nextPrayerIcon}>
          <Ionicons name="time" size={40} color={colors.surface} />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  nextPrayerCard: {
    marginHorizontal: spacing.md,
    marginTop: -spacing.xl,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  nextPrayerGradient: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextPrayerContent: {
    flex: 1,
  },
  nextPrayerLabel: {
    fontSize: 14,
    color: colors.surface,
    opacity: 0.9,
    textAlign: 'right',
  },
  nextPrayerName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.surface,
    textAlign: 'right',
    marginVertical: spacing.xs,
  },
  nextPrayerTime: {
    fontSize: 20,
    color: colors.surface,
    textAlign: 'right',
    fontFamily: 'monospace',
  },
  nextPrayerCountdown: {
    fontSize: 14,
    color: colors.surface,
    opacity: 0.8,
    textAlign: 'right',
    marginTop: spacing.xs,
  },
  nextPrayerIcon: {
    marginLeft: spacing.md,
  },
});

export default NextPrayerCard;