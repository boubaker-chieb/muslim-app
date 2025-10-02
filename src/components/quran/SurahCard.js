import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

export default function SurahCard({ surah, onPress }) {
  return (
    <TouchableOpacity
      style={styles.surahCard}
      onPress={() => onPress(surah.pages[0], surah.number)}
    >
      <LinearGradient
        colors={[colors.surface, colors.background]}
        style={styles.surahGradient}
      >
        <View style={styles.surahNumber}>
          <Text style={styles.surahNumberText}>{surah.number}</Text>
        </View>
        
        <View style={styles.surahInfo}>
          <Text style={styles.surahName}>{surah.name}</Text>
          <Text style={styles.surahNameEn}>{surah.nameEn}</Text>
          <View style={styles.surahMeta}>
            <Text style={styles.surahMetaText}>
              {surah.ayahs} آية
            </Text>
            <Text style={styles.surahMetaText}>
              الصفحات {surah.pages[0]}-{surah.pages[1]}
            </Text>
          </View>
        </View>

        <View style={styles.surahAction}>
          <Ionicons name="book-outline" size={24} color={colors.primary} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  surahCard: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    ...shadows.small,
  },
  surahGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  surahNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  surahNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  surahNameEn: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  surahMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  surahMetaText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  surahAction: {
    padding: spacing.sm,
  },
});