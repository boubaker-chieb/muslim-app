import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';
import { prayerNames } from '../../utils/prayerCalculator';

const PrayerCard = ({ prayer, time, isNext, nextPrayer, onPress }) => {
  const prayerInfo = prayerNames[prayer];
  if (!prayerInfo) return null;

  const getPrayerIcon = (prayer) => {
    const icons = {
      fajr: 'sunny-outline',
      sunrise: 'sunny',
      dhuhr: 'sunny',
      asr: 'partly-sunny',
      maghrib: 'moon-outline',
      isha: 'moon'
    };
    return icons[prayer] || 'time';
  };

  return (
    <TouchableOpacity 
      style={[styles.prayerCard, isNext && styles.nextPrayerHighlight]}
      onPress={onPress}
    >
      <LinearGradient
        colors={isNext ? [colors.primary, colors.primaryLight] : [colors.surface, colors.surface]}
        style={styles.prayerCardGradient}
      >
        <View style={styles.prayerCardContent}>
          <View style={styles.prayerInfo}>
            <Text style={[styles.prayerName, isNext && styles.nextPrayerText]}>
              {prayerInfo.ar}
            </Text>
            <Text style={[styles.prayerNameEn, isNext && styles.nextPrayerTextEn]}>
              {prayerInfo.en}
            </Text>
          </View>
          
          <View style={styles.prayerTimeContainer}>
            <Text style={[styles.prayerTime, isNext && styles.nextPrayerTime]}>
              {time}
            </Text>
            {isNext && nextPrayer?.timeLeft && (
              <Text style={styles.timeRemaining}>
                بعد {nextPrayer.timeLeft.hours}س {nextPrayer.timeLeft.minutes}د
              </Text>
            )}
          </View>

          <View style={[styles.prayerIcon, isNext && styles.nextPrayerIcon]}>
            <Ionicons 
              name={getPrayerIcon(prayer)} 
              size={24} 
              color={isNext ? colors.surface : colors.primary} 
            />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  prayerCard: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  nextPrayerHighlight: {
    transform: [{ scale: 1.02 }],
    ...shadows.large,
  },
  prayerCardGradient: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  prayerCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  prayerInfo: {
    flex: 1,
  },
  prayerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  nextPrayerText: {
    color: colors.surface,
  },
  prayerNameEn: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: spacing.xs,
  },
  nextPrayerTextEn: {
    color: colors.surface,
    opacity: 0.8,
  },
  prayerTimeContainer: {
    alignItems: 'center',
    marginHorizontal: spacing.md,
  },
  prayerTime: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    fontFamily: 'monospace',
  },
  nextPrayerTime: {
    color: colors.surface,
    fontSize: 22,
  },
  timeRemaining: {
    fontSize: 12,
    color: colors.surface,
    opacity: 0.8,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  prayerIcon: {
    padding: spacing.sm,
  },
  nextPrayerIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.sm,
  },
});

export default PrayerCard;