import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';

const LocationInfo = ({ location }) => {
  if (!location) return null;

  return (
    <View style={styles.locationContainer}>
      <LinearGradient
        colors={[colors.background, colors.surface]}
        style={styles.locationGradient}
      >
        <Ionicons name="location" size={20} color={colors.primary} />
        <View style={styles.locationText}>
          <Text style={styles.locationTitle}>الموقع الحالي</Text>
          <Text style={styles.locationCoords}>
            {location.coords.latitude.toFixed(4)}, {location.coords.longitude.toFixed(4)}
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  locationContainer: {
    margin: spacing.md,
    borderRadius: borderRadius.md,
    ...shadows.small,
  },
  locationGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  locationText: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  locationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  locationCoords: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: spacing.xs,
    fontFamily: 'monospace',
  },
});

export default LocationInfo;