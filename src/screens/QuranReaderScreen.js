import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../constants/theme';
import { getQuranPageUrl, getSurahByPage, getJuzByPage, QURAN_PAGES } from '../utils/quranData';

const { width, height } = Dimensions.get('window');

export default function QuranReaderScreen({ route, navigation }) {
  const { initialPage = 1 } = route.params || {};
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [imageLoading, setImageLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  
  const controlsTimeoutRef = useRef(null);

  useEffect(() => {
    // Update navigation title with Surah info
    const surah = getSurahByPage(currentPage);
    const juz = getJuzByPage(currentPage);
    
    navigation.setOptions({
      headerShown: !isFullscreen,
      title: surah ? `${surah.name} - صفحة ${currentPage}` : `صفحة ${currentPage}`,
    });
  }, [currentPage, isFullscreen, navigation]);

  const goToNextPage = () => {
    if (currentPage < QURAN_PAGES) {
      setImageLoading(true);
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setImageLoading(true);
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= QURAN_PAGES && pageNumber !== currentPage) {
      setImageLoading(true);
      setCurrentPage(pageNumber);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    setShowControls(!isFullscreen);
  };

  const hideControlsAfterDelay = () => {
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    
    controlsTimeoutRef.current = setTimeout(() => {
      if (isFullscreen) {
        setShowControls(false);
      }
    }, 3000);
  };

  const handleScreenTouch = () => {
    if (isFullscreen) {
      setShowControls(!showControls);
      if (!showControls) {
        hideControlsAfterDelay();
      }
    }
  };

  const handlePageJump = () => {
    Alert.prompt(
      'انتقال إلى صفحة',
      `أدخل رقم الصفحة (1-${QURAN_PAGES})`,
      [
        { text: 'إلغاء', style: 'cancel' },
        { 
          text: 'انتقال', 
          onPress: (text) => {
            const pageNum = parseInt(text);
            if (pageNum && pageNum >= 1 && pageNum <= QURAN_PAGES) {
              goToPage(pageNum);
            } else {
              Alert.alert('خطأ', 'رقم صفحة غير صحيح');
            }
          }
        }
      ],
      'plain-text',
      currentPage.toString()
    );
  };

  const imageSource = getQuranPageUrl(currentPage);
  const currentSurah = getSurahByPage(currentPage);
  const currentJuz = getJuzByPage(currentPage);

  const ControlsOverlay = () => {
    if (!showControls) return null;

    return (
      <View style={styles.controlsOverlay}>
        {/* Top Controls */}
        <LinearGradient
          colors={['rgba(0,0,0,0.7)', 'transparent']}
          style={styles.topControls}
        >
          <View style={styles.topControlsContent}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color={colors.surface} />
            </TouchableOpacity>
            
            <View style={styles.pageInfo}>
              <Text style={styles.pageInfoText}>
                صفحة {currentPage} من {QURAN_PAGES}
              </Text>
              {currentSurah && (
                <Text style={styles.surahInfoText}>
                  {currentSurah.name}
                </Text>
              )}
              {currentJuz && (
                <Text style={styles.juzInfoText}>
                  الجزء {currentJuz.number}
                </Text>
              )}
            </View>

            <TouchableOpacity
              style={styles.controlButton}
              onPress={toggleFullscreen}
            >
              <Ionicons 
                name={isFullscreen ? "contract" : "expand"} 
                size={24} 
                color={colors.surface} 
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Bottom Controls */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.bottomControls}
        >
          <View style={styles.bottomControlsContent}>
            {/* Navigation Controls - RTL Layout */}
            <View style={styles.navigationControls}>
              <TouchableOpacity
                style={[styles.navButton, currentPage >= QURAN_PAGES && styles.disabledButton]}
                onPress={() => goToPage(currentPage + 1)}
                disabled={currentPage >= QURAN_PAGES}
              >
                <Ionicons 
                  name="chevron-back" 
                  size={20} 
                  color={currentPage >= QURAN_PAGES ? colors.textSecondary : colors.surface} 
                />
                <Text style={[
                  styles.navButtonText,
                  currentPage >= QURAN_PAGES && styles.disabledText
                ]}>
                  التالية
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.navButton, currentPage <= 1 && styles.disabledButton]}
                onPress={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                <Text style={[
                  styles.navButtonText,
                  currentPage <= 1 && styles.disabledText
                ]}>
                  السابقة
                </Text>
                <Ionicons 
                  name="chevron-forward" 
                  size={20} 
                  color={currentPage <= 1 ? colors.textSecondary : colors.surface} 
                />
              </TouchableOpacity>
            </View>
            
            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={handlePageJump}
              >
                <Ionicons name="search" size={20} color={colors.surface} />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        hidden={isFullscreen} 
        barStyle="light-content" 
        backgroundColor={colors.primary} 
      />
      
      <View style={styles.pageContainer}>
        <TouchableOpacity 
          activeOpacity={1} 
          onPress={handleScreenTouch}
          style={styles.imageTouchable}
        >
          <Image
            source={imageSource}
            style={styles.pageImage}
            resizeMode="contain"
            onLoadStart={() => setImageLoading(true)}
            onLoadEnd={() => setImageLoading(false)}
            onError={() => setImageLoading(false)}
          />
          
          {/* Loading Indicator */}
          {imageLoading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.loadingText}>جاري تحميل الصفحة...</Text>
            </View>
          )}
        </TouchableOpacity>
        
        {/* Touch Navigation Areas - RTL: Left=Next, Right=Previous */}
        <TouchableOpacity 
          style={styles.leftTouchArea}
          onPress={goToPreviousPage}
          activeOpacity={0.1}
        />
        <TouchableOpacity 
          style={styles.rightTouchArea}
          onPress={goToNextPage}
          activeOpacity={0.1}
        />
      </View>

      <ControlsOverlay />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  pageContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageTouchable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageImage: {
    width: width,
    height: height,
    backgroundColor: colors.surface,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  leftTouchArea: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: width * 0.3,
    zIndex: 1,
  },
  rightTouchArea: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: width * 0.3,
    zIndex: 1,
  },
  
  // Controls Overlay Styles
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  topControls: {
    paddingTop: 44,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  topControlsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingBottom: 34,
  },
  bottomControlsContent: {
    flexDirection: 'column',
    gap: spacing.md,
  },
  
  // Control Elements
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageInfo: {
    alignItems: 'center',
  },
  pageInfoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.surface,
  },
  surahInfoText: {
    fontSize: 14,
    color: colors.surface,
    opacity: 0.9,
    marginTop: 2,
  },
  juzInfoText: {
    fontSize: 12,
    color: colors.surface,
    opacity: 0.8,
    marginTop: 1,
  },
  
  // Navigation Controls
  navigationControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  disabledButton: {
    opacity: 0.5,
  },
  navButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '500',
    marginHorizontal: spacing.xs,
  },
  disabledText: {
    color: colors.textSecondary,
  },
  
  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});