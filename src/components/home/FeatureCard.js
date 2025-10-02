import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

const FeatureCard = ({ icon, title, description, onPress, gradient }) => (
  <TouchableOpacity style={styles.featureCard} onPress={onPress}>
    <LinearGradient
      colors={gradient}
      style={styles.featureGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.featureIconContainer}>
        <Ionicons name={icon} size={32} color={colors.surface} />
      </View>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  featureCard: {
    flex: 1,
    margin: spacing.xs,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  featureGradient: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    minHeight: 120,
    justifyContent: 'center',
  },
  featureIconContainer: {
    marginBottom: spacing.sm,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  featureDescription: {
    fontSize: 12,
    color: colors.surface,
    textAlign: 'center',
    opacity: 0.9,
  },
});

export default FeatureCard;