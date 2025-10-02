import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import * as Location from 'expo-location';
import moment from 'moment';

import { colors, spacing, borderRadius } from '../constants/theme';
import { PrayerCalculator } from '../utils/prayerCalculator';
import { formatArabicDate, formatHijriDate } from '../utils/dateFormatters';

// Components
import {
  HomeHeader,
  NextPrayerCard,
  PrayerTimesPreview,
  FeatureCard,
  IslamicQuote
} from '../components';

export default function HomeScreen({ navigation }) {
  const [currentTime, setCurrentTime] = useState(moment());
  const [location, setLocation] = useState(null);
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Update time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(moment());
    }, 1000);

    // Get location and calculate prayer times
    getLocationAndPrayerTimes();

    return () => clearInterval(timeInterval);
  }, []);

  const getLocationAndPrayerTimes = async () => {
    try {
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
      const calculator = new PrayerCalculator(
        currentLocation.coords.latitude,
        currentLocation.coords.longitude
      );
      
      const times = calculator.calculatePrayerTimes();
      setPrayerTimes(times);
      
      const next = calculator.getNextPrayer(times);
      setNextPrayer(next);
      
      setLoading(false);
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('خطأ', 'حدث خطأ في الحصول على الموقع');
      setLoading(false);
    }
  };

  const navigateToFeature = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with Islamic greeting */}
      <HomeHeader
        greeting="السلام عليكم ورحمة الله"
        dateArabic={formatArabicDate(currentTime)}
        dateHijri={formatHijriDate(currentTime)}
        currentTime={currentTime.format('HH:mm:ss')}
      />

      {/* Next Prayer Card */}
      <NextPrayerCard nextPrayer={nextPrayer} />

      {/* Prayer Times Preview */}
      <PrayerTimesPreview 
        prayerTimes={prayerTimes} 
        onViewAll={() => navigateToFeature('Prayer')}
      />

      {/* Feature Cards */}
      <View style={styles.featuresContainer}>
        <Text style={styles.sectionTitle}>الخدمات الإسلامية</Text>
        
        <View style={styles.featuresGrid}>
          <FeatureCard
            icon="time"
            title="أوقات الصلاة"
            description="مواقيت الصلاة الدقيقة حسب موقعك"
            onPress={() => navigateToFeature('Prayer')}
            gradient={[colors.primary, colors.primaryLight]}
          />
          
          <FeatureCard
            icon="compass"
            title="اتجاه القبلة"
            description="حدد اتجاه القبلة بدقة"
            onPress={() => navigateToFeature('Qibla')}
            gradient={[colors.secondary, colors.secondaryLight]}
          />
        </View>

        <View style={styles.featuresGrid}>
          <FeatureCard
            icon="book"
            title="القرآن الكريم"
            description="اقرأ القرآن الكريم كاملاً"
            onPress={() => navigateToFeature('Quran')}
            gradient={[colors.accent, '#FFB74D']}
          />
          
          <FeatureCard
            icon="settings"
            title="الإعدادات"
            description="تخصيص التطبيق حسب احتياجاتك"
            onPress={() => navigateToFeature('Settings')}
            gradient={['#607D8B', '#78909C']}
          />
        </View>
      </View>

      {/* Islamic Quote */}
      <IslamicQuote
        quote="وَأَقِمِ الصَّلَاةَ طَرَفَيِ النَّهَارِ وَزُلَفًا مِّنَ اللَّيْلِ"
        source="سورة هود - آية 114"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  featuresContainer: {
    padding: spacing.md,
  },
  featuresGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
});