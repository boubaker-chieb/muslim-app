import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../constants/theme';
import moment from 'moment';

const DateNavigation = ({ selectedDate, onDateChange, onGoToToday }) => {
  const formatDate = () => {
    const today = moment();
    if (selectedDate.isSame(today, 'day')) {
      return 'اليوم';
    } else if (selectedDate.isSame(today.clone().add(1, 'day'), 'day')) {
      return 'غداً';
    } else if (selectedDate.isSame(today.clone().subtract(1, 'day'), 'day')) {
      return 'أمس';
    } else {
      return selectedDate.format('DD/MM/YYYY');
    }
  };

  return (
    <View style={styles.dateContainer}>
      <TouchableOpacity 
        style={styles.dateButton}
        onPress={() => onDateChange(-1)}
      >
        <Ionicons name="chevron-back" size={24} color={colors.primary} />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.dateCenter} onPress={onGoToToday}>
        <Text style={styles.dateText}>{formatDate()}</Text>
        <Text style={styles.dateDetails}>
          {selectedDate.format('dddd، DD MMMM YYYY')}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.dateButton}
        onPress={() => onDateChange(1)}
      >
        <Ionicons name="chevron-forward" size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.small,
  },
  dateButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  dateCenter: {
    flex: 1,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  dateDetails: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});

export default DateNavigation;