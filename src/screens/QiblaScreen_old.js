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

  const getDirectionText = () => {
    const direction = QiblaCalculator.getCompassDirection(qiblaBearing);
    return direction.ar;
  };

  const getQiblaAccuracy = () => {
    const diff = Math.abs(QiblaCalculator.bearingDifference(magnetometer, qiblaBearing));
    
    if (diff <= 5) return { text: 'دقيق جداً', color: colors.success };
    if (diff <= 15) return { text: 'دقيق', color: colors.accent };
    if (diff <= 45) return { text: 'تقريبي', color: colors.warning };
    return { text: 'غير دقيق', color: colors.error };
  };

  const CompassRose = () => (
    <Svg width={compassSize} height={compassSize}>
      {/* Outer circle */}
      <Circle
        cx={centerX}
        cy={centerY}
        r={radius}
        fill="none"
        stroke={colors.border}
        strokeWidth="2"
      />
      
      {/* Inner circles */}
      <Circle
        cx={centerX}
        cy={centerY}
        r={radius * 0.8}
        fill="none"
        stroke={colors.border}
        strokeWidth="1"
        opacity="0.5"
      />
      <Circle
        cx={centerX}
        cy={centerY}
        r={radius * 0.6}
        fill="none"
        stroke={colors.border}
        strokeWidth="1"
        opacity="0.3"
      />

      {/* Direction markers */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
        const isCardinal = angle % 90 === 0;
        const startRadius = radius * (isCardinal ? 0.85 : 0.9);
        const endRadius = radius;
        
        const startX = centerX + startRadius * Math.sin(angle * Math.PI / 180);
        const startY = centerY - startRadius * Math.cos(angle * Math.PI / 180);
        const endX = centerX + endRadius * Math.sin(angle * Math.PI / 180);
        const endY = centerY - endRadius * Math.cos(angle * Math.PI / 180);

        return (
          <Line
            key={angle}
            x1={startX}
            y1={startY}
            x2={endX}
            y2={endY}
            stroke={colors.textSecondary}
            strokeWidth={isCardinal ? "3" : "1"}
          />
        );
      })}

      {/* Cardinal directions */}
      <SvgText
        x={centerX}
        y={centerY - radius * 0.7}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        ش
      </SvgText>
      <SvgText
        x={centerX + radius * 0.7}
        y={centerY + 6}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        ق
      </SvgText>
      <SvgText
        x={centerX}
        y={centerY + radius * 0.7 + 12}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        ج
      </SvgText>
      <SvgText
        x={centerX - radius * 0.7}
        y={centerY + 6}
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill={colors.text}
      >
        غ
      </SvgText>

      {/* Qibla direction indicator */}
      <G>
        <Line
          x1={centerX}
          y1={centerY}
          x2={centerX + (radius * 0.8) * Math.sin(qiblaBearing * Math.PI / 180)}
          y2={centerY - (radius * 0.8) * Math.cos(qiblaBearing * Math.PI / 180)}
          stroke={colors.primary}
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Kaaba icon at end of Qibla line */}
        <Circle
          cx={centerX + (radius * 0.8) * Math.sin(qiblaBearing * Math.PI / 180)}
          cy={centerY - (radius * 0.8) * Math.cos(qiblaBearing * Math.PI / 180)}
          r="8"
          fill={colors.primary}
        />
      </G>

      {/* North pointer */}
      <G>
        <Line
          x1={centerX}
          y1={centerY}
          x2={centerX}
          y2={centerY - radius * 0.5}
          stroke={colors.error}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Circle
          cx={centerX}
          cy={centerY - radius * 0.5}
          r="6"
          fill={colors.error}
        />
      </G>

      {/* Center dot */}
      <Circle
        cx={centerX}
        cy={centerY}
        r="4"
        fill={colors.text}
      />
    </Svg>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LinearGradient
          colors={colors.gradient}
          style={styles.loadingGradient}
        >
          <Ionicons name="compass" size={48} color={colors.surface} />
          <Text style={styles.loadingText}>جاري تحديد اتجاه القبلة...</Text>
        </LinearGradient>
      </View>
    );
  }

  const accuracy = getQiblaAccuracy();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, colors.surface]}
        style={styles.gradient}
      >
        {/* Header Info */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>اتجاه القبلة الشريفة</Text>
          <Text style={styles.subtitle}>مكة المكرمة - المملكة العربية السعودية</Text>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>الاتجاه</Text>
              <Text style={styles.infoValue}>{getDirectionText()}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>الزاوية</Text>
              <Text style={styles.infoValue}>{QiblaCalculator.formatBearing(qiblaBearing)}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>المسافة</Text>
              <Text style={styles.infoValue}>{Math.round(distanceToKaaba)} كم</Text>
            </View>
          </View>

          <View style={[styles.accuracyIndicator, { backgroundColor: accuracy.color }]}>
            <Text style={styles.accuracyText}>{accuracy.text}</Text>
          </View>
        </View>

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
            <CompassRose />
          </Animated.View>
        </View>

        {/* Calibration Status */}
        {!isCalibrated && (
          <TouchableOpacity style={styles.calibrateButton} onPress={calibrateCompass}>
            <LinearGradient
              colors={[colors.warning, colors.accent]}
              style={styles.calibrateGradient}
            >
              <Ionicons name="warning" size={20} color={colors.surface} />
              <Text style={styles.calibrateText}>معايرة البوصلة</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <LinearGradient
            colors={[colors.surface, colors.background]}
            style={styles.instructionsGradient}
          >
            <Ionicons name="information-circle" size={24} color={colors.primary} />
            <View style={styles.instructionsText}>
              <Text style={styles.instructionTitle}>كيفية الاستخدام:</Text>
              <Text style={styles.instructionStep}>
                1. امسك الجهاز بشكل مسطح أفقياً
              </Text>
              <Text style={styles.instructionStep}>
                2. وجه الجهاز نحو الخط الأخضر (اتجاه القبلة)
              </Text>
              <Text style={styles.instructionStep}>
                3. عندما يتطابق الخط الأحمر مع الأخضر، ستكون متجهاً نحو القبلة
              </Text>
            </View>
          </LinearGradient>
        </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingGradient: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    margin: spacing.lg,
  },
  loadingText: {
    fontSize: 16,
    color: colors.surface,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: spacing.md,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  accuracyIndicator: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  accuracyText: {
    fontSize: 14,
    color: colors.surface,
    fontWeight: 'bold',
  },
  compassContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  compass: {
    ...shadows.large,
  },
  calibrateButton: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  calibrateGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  calibrateText: {
    fontSize: 16,
    color: colors.surface,
    marginLeft: spacing.sm,
    fontWeight: 'bold',
  },
  instructionsContainer: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    ...shadows.small,
  },
  instructionsGradient: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'flex-start',
  },
  instructionsText: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  instructionStep: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    lineHeight: 20,
  },
});