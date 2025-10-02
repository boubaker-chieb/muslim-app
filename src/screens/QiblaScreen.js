import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { Magnetometer } from 'expo-sensors';

import { colors, spacing, shadows } from '../constants/theme';
import { QiblaCalculator } from '../utils/qiblaCalculator';
import {
  QiblaHeader,
  CompassRose,
  CalibrationButton,
  QiblaInstructions,
  LoadingScreen
} from '../components';

export default function QiblaScreen() {
  const [location, setLocation] = useState(null);
  const [magnetometer, setMagnetometer] = useState(0);
  const [qiblaBearing, setQiblaBearing] = useState(0);
  const [distanceToKaaba, setDistanceToKaaba] = useState(0);
  const [isCalibrated, setIsCalibrated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] = useState(null);

  const rotationAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    getLocationAndSetupCompass();
    
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  useEffect(() => {
    // Animate compass rotation
    Animated.timing(rotationAnim, {
      toValue: -magnetometer,
      duration: 200,
      useNativeDriver: true,
    }).start();

    // Check if pointing to Qibla and animate pulse
    const isPointingToQibla = QiblaCalculator.isPointingToQibla(
      magnetometer,
      qiblaBearing,
      10 // 10 degree tolerance
    );

    if (isPointingToQibla) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [magnetometer, qiblaBearing]);

  const getLocationAndSetupCompass = async () => {
    try {
      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('خطأ', 'يرجى السماح بالوصول إلى الموقع لتحديد اتجاه القبلة');
        setLoading(false);
        return;
      }

      // Get current location
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(currentLocation);

      // Calculate Qibla direction
      const bearing = QiblaCalculator.calculateQibla(
        currentLocation.coords.latitude,
        currentLocation.coords.longitude
      );
      setQiblaBearing(bearing);

      // Calculate distance to Kaaba
      const distance = QiblaCalculator.calculateDistanceToKaaba(
        currentLocation.coords.latitude,
        currentLocation.coords.longitude
      );
      setDistanceToKaaba(distance);

      // Setup magnetometer
      setupMagnetometer();
      
      setLoading(false);
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('خطأ', 'حدث خطأ في الحصول على الموقع');
      setLoading(false);
    }
  };

  const setupMagnetometer = async () => {
    try {
      const isAvailable = await Magnetometer.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert('خطأ', 'البوصلة غير متوفرة في هذا الجهاز');
        return;
      }

      Magnetometer.setUpdateInterval(100);
      
      const sub = Magnetometer.addListener((data) => {
        // Calculate heading from magnetometer data
        const heading = Math.atan2(data.y, data.x) * (180 / Math.PI);
        const normalizedHeading = (heading + 360) % 360;
        setMagnetometer(normalizedHeading);
        setIsCalibrated(true);
      });

      setSubscription(sub);
    } catch (error) {
      console.error('Error setting up magnetometer:', error);
      Alert.alert('خطأ', 'حدث خطأ في إعداد البوصلة');
    }
  };

  const calibrateCompass = () => {
    Alert.alert(
      'معايرة البوصلة',
      'لمعايرة البوصلة، قم بتحريك الجهاز في شكل رقم 8 لعدة ثوان',
      [
        { text: 'موافق', onPress: () => setIsCalibrated(true) }
      ]
    );
  };

  if (loading) {
    return <LoadingScreen message="جاري تحديد اتجاه القبلة..." />;
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, colors.surface]}
        style={styles.gradient}
      >
        {/* Header Info */}
        <QiblaHeader 
          qiblaBearing={qiblaBearing}
          distanceToKaaba={distanceToKaaba}
          magnetometer={magnetometer}
        />

        {/* Compass */}
        <View style={styles.compassContainer}>
          <Animated.View
            style={[
              styles.compass,
              {
                transform: [
                  { rotate: rotationAnim.interpolate({
                    inputRange: [0, 360],
                    outputRange: ['0deg', '360deg']
                  }) },
                  { scale: pulseAnim }
                ]
              }
            ]}
          >
            <CompassRose qiblaBearing={qiblaBearing} />
          </Animated.View>
        </View>

        {/* Calibration Button */}
        <CalibrationButton 
          isCalibrated={isCalibrated}
          onCalibrate={calibrateCompass}
        />

        {/* Instructions */}
        <QiblaInstructions />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    paddingTop: spacing.lg,
  },
  compassContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  compass: {
    ...shadows.large,
  },
});