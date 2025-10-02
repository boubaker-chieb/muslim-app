import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  RefreshControl,
} from 'react-native';
import * as Location from 'expo-location';
import moment from 'moment';

import { colors, spacing } from '../constants/theme';
import { PrayerCalculator } from '../utils/prayerCalculator';
import {
  PrayerCard,
  LocationInfo,
  DateNavigation,
  LoadingScreen
} from '../components';

export default function PrayerTimesScreen() {
  const [location, setLocation] = useState(null);
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedDate, setSelectedDate] = useState(moment());

  useEffect(() => {
    getLocationAndCalculatePrayers();
  }, [selectedDate]);

  const getLocationAndCalculatePrayers = async () => {
    try {
      setLoading(true);
      
      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('خطأ', 'يرجى السماح بالوصول إلى الموقع لحساب أوقات الصلاة');
        setLoading(false);
        return;
      }

      // Get current location
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);

      // Calculate prayer times
      calculatePrayerTimes(currentLocation);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('خطأ', 'حدث خطأ في جلب البيانات');
      setLoading(false);
    }
  };

  const calculatePrayerTimes = (currentLocation) => {
    try {
      const calculator = new PrayerCalculator(
        currentLocation.coords.latitude,
        currentLocation.coords.longitude
      );
      
      const times = calculator.calculatePrayerTimes(selectedDate.toDate());
      setPrayerTimes(times);
      
      const next = calculator.getNextPrayer(times);
      setNextPrayer(next);
    } catch (error) {
      console.error('Error calculating prayer times:', error);
      Alert.alert('خطأ', 'حدث خطأ في حساب أوقات الصلاة');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await getLocationAndCalculatePrayers();
    setRefreshing(false);
  };

  const changeDate = (direction) => {
    setSelectedDate(prev => prev.clone().add(direction, 'day'));
  };

  const goToToday = () => {
    setSelectedDate(moment());
  };

  if (loading && !prayerTimes) {
    return <LoadingScreen message="جاري حساب أوقات الصلاة..." />;
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Date Navigation */}
      <DateNavigation 
        selectedDate={selectedDate}
        onDateChange={changeDate}
        onGoToToday={goToToday}
      />

      {/* Location Info */}
      <LocationInfo location={location} />

      {/* Prayer Times */}
      {prayerTimes && (
        <View style={styles.prayersContainer}>
          <PrayerCard 
            prayer="fajr" 
            time={prayerTimes.fajr}
            isNext={nextPrayer?.name === 'fajr'}
            nextPrayer={nextPrayer}
          />
          
          <PrayerCard 
            prayer="sunrise" 
            time={prayerTimes.sunrise}
            isNext={nextPrayer?.name === 'sunrise'}
            nextPrayer={nextPrayer}
          />
          
          <PrayerCard 
            prayer="dhuhr" 
            time={prayerTimes.dhuhr}
            isNext={nextPrayer?.name === 'dhuhr'}
            nextPrayer={nextPrayer}
          />
          
          <PrayerCard 
            prayer="asr" 
            time={prayerTimes.asr}
            isNext={nextPrayer?.name === 'asr'}
            nextPrayer={nextPrayer}
          />
          
          <PrayerCard 
            prayer="maghrib" 
            time={prayerTimes.maghrib}
            isNext={nextPrayer?.name === 'maghrib'}
            nextPrayer={nextPrayer}
          />
          
          <PrayerCard 
            prayer="isha" 
            time={prayerTimes.isha}
            isNext={nextPrayer?.name === 'isha'}
            nextPrayer={nextPrayer}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  prayersContainer: {
    paddingBottom: spacing.xl,
  },
});