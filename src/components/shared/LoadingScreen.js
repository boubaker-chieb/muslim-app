import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../../constants/theme';

const LoadingScreen = ({ message = "جاري التحميل..." }) => {
  return (
    <View style={styles.loadingContainer}>
      <LinearGradient
        colors={colors.gradient}
        style={styles.loadingGradient}
      >
        <Ionicons name="time" size={48} color={colors.surface} />
        <Text style={styles.loadingText}>{message}</Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  loadingGradient: {
    padding: spacing.xl,
    borderRadius: 20,
    alignItems: 'center',
    minWidth: 200,
  },
  loadingText: {
    fontSize: 16,
    color: colors.surface,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});

export default LoadingScreen;