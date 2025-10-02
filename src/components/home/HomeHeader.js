import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../../constants/theme';

const { height } = Dimensions.get('window');

const HomeHeader = ({ greeting, dateArabic, dateHijri, currentTime }) => {
  return (
    <LinearGradient
      colors={colors.gradient}
      style={styles.header}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.headerContent}>
        <Text style={styles.greeting}>{greeting}</Text>
        <Text style={styles.dateArabic}>{dateArabic}</Text>
        <Text style={styles.dateHijri}>{dateHijri}</Text>
        <Text style={styles.currentTime}>{currentTime}</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  header: {
    height: height * 0.35,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.surface,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  dateArabic: {
    fontSize: 16,
    color: colors.surface,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  dateHijri: {
    fontSize: 14,
    color: colors.surface,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: spacing.sm,
  },
  currentTime: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.surface,
    textAlign: 'center',
    fontFamily: 'monospace',
  },
});

export default HomeHeader;