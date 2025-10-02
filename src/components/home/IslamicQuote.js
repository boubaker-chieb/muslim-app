import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../../constants/theme';

const IslamicQuote = ({ quote, source }) => {
  return (
    <View style={styles.quoteContainer}>
      <LinearGradient
        colors={[colors.surface, colors.background]}
        style={styles.quoteGradient}
      >
        <Ionicons name="chatbox-ellipses" size={24} color={colors.primary} />
        <Text style={styles.quoteText}>{quote}</Text>
        <Text style={styles.quoteSource}>{source}</Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  quoteContainer: {
    margin: spacing.md,
    borderRadius: borderRadius.lg,
  },
  quoteGradient: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  quoteText: {
    fontSize: 16,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 24,
    marginVertical: spacing.md,
    fontStyle: 'italic',
  },
  quoteSource: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default IslamicQuote;