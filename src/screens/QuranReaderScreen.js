import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  StatusBar,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { FlatList } from 'react-native';

import { colors, spacing, borderRadius, shadows } from '../constants/theme';
import { 
  getQuranPageUrl, 
  getSurahByPage, 
  getJuzByPage,
  QURAN_PAGES 
} from '../utils/quranData';

const { width, height } = Dimensions.get('window');

export default function QuranReaderScreen({ route, navigation }) {
  const { initialPage = 1, surahNumber = null } = route.params || {};
  
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [bookmarks, setBookmarks] = useState([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [imageLoading, setImageLoading] = useState({});
  
  const flatListRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  useEffect(() => {
    // Set initial page
    if (flatListRef.current && initialPage > 1) {
      setTimeout(() => {
        flatListRef.current.scrollToIndex({
          index: initialPage - 1,
          animated: false,
        });
      }, 100);
    }
  }, []);

  useEffect(() => {
    // Update navigation title with current page info
    const surah = getSurahByPage(currentPage);
    const juz = getJuzByPage(currentPage);
    
    let title = `صفحة ${currentPage}`;
    if (surah) {
      title = `${surah.name} - صفحة ${currentPage}`;
    }

    navigation.setOptions({
      title: title,
      headerShown: !isFullscreen,
    });
  }, [currentPage, isFullscreen, navigation]);

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= QURAN_PAGES) {
      setCurrentPage(pageNumber);
      flatListRef.current?.scrollToIndex({
        index: pageNumber - 1,
        animated: true,
      });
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

  const addBookmark = () => {
    const bookmark = {
      page: currentPage,
      surah: getSurahByPage(currentPage),
      timestamp: new Date().toISOString(),
    };
    
    const newBookmarks = [...bookmarks, bookmark];
    setBookmarks(newBookmarks);
    
    Alert.alert('تمت الإضافة', `تم حفظ الصفحة ${currentPage} في المفضلة`);
  };

  const removeBookmark = (page) => {
    const newBookmarks = bookmarks.filter(b => b.page !== page);
    setBookmarks(newBookmarks);
  };

  const isBookmarked = (page) => {
    return bookmarks.some(b => b.page === page);
  };

  const PageImage = ({ pageNumber }) => {
    const imageSource = getQuranPageUrl(pageNumber);
    
    // All sources are remote URLs now (strings)
    const imageSourceProp = { uri: imageSource };
    
    console.log(`Loading page ${pageNumber}:`, imageSource);
    
    return (
      <View style={styles.pageContainer}>
        <ScrollView
          style={styles.imageScrollView}
          contentContainerStyle={styles.imageScrollContent}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          maximumZoomScale={3}
          minimumZoomScale={1}
          bouncesZoom={true}
        >
          <TouchableOpacity 
            activeOpacity={1} 
            onPress={handleScreenTouch}
            style={styles.imageTouchable}
          >
            <Image
              source={imageSourceProp}
              style={styles.pageImage}
              resizeMode="contain"
              onLoadStart={() => {
                console.log(`Started loading page ${pageNumber}`);
                setImageLoading(prev => ({ ...prev, [pageNumber]: true }));
              }}
              onLoadEnd={() => {
                console.log(`Finished loading page ${pageNumber}`);
                setImageLoading(prev => ({ ...prev, [pageNumber]: false }));
              }}
              onError={(error) => {
                console.log(`Error loading page ${pageNumber}:`, error);
                setImageLoading(prev => ({ ...prev, [pageNumber]: false }));
                Alert.alert('خطأ', `فشل في تحميل الصفحة ${pageNumber}`);
              }}
            />
            {imageLoading[pageNumber] && (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={styles.loadingText}>
                  جاري تحميل الصفحة {pageNumber}...
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  };

  const ControlsOverlay = () => {
    if (!showControls) return null;

    const surah = getSurahByPage(currentPage);
    const juz = getJuzByPage(currentPage);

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
              {surah && (
                <Text style={styles.surahInfoText}>
                  {surah.name}
                </Text>
              )}
              {juz && (
                <Text style={styles.juzInfoText}>
                  الجزء {juz.number}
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
            {/* Navigation Controls */}
            <View style={styles.navigationControls}>
              <TouchableOpacity
                style={[styles.navButton, currentPage <= 1 && styles.disabledButton]}
                onPress={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                <Ionicons name="chevron-back" size={24} color={colors.surface} />
              </TouchableOpacity>

              <View style={styles.pageIndicator}>
                <Text style={styles.pageNumber}>{currentPage}</Text>
              </View>

              <TouchableOpacity
                style={[styles.navButton, currentPage >= QURAN_PAGES && styles.disabledButton]}
                onPress={() => goToPage(currentPage + 1)}
                disabled={currentPage >= QURAN_PAGES}
              >
                <Ionicons name="chevron-forward" size={24} color={colors.surface} />
              </TouchableOpacity>
            </View>

            {/* Action Controls */}
            <View style={styles.actionControls}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => setShowBookmarks(true)}
              >
                <Ionicons name="bookmarks" size={20} color={colors.surface} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionButton,
                  isBookmarked(currentPage) && styles.bookmarkedButton
                ]}
                onPress={addBookmark}
              >
                <Ionicons 
                  name={isBookmarked(currentPage) ? "bookmark" : "bookmark-outline"} 
                  size={20} 
                  color={colors.surface} 
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  // Navigate to page selection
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
                }}
              >
                <Ionicons name="search" size={20} color={colors.surface} />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  const BookmarksModal = () => (
    <Modal
      visible={showBookmarks}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setShowBookmarks(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity
            style={styles.modalCloseButton}
            onPress={() => setShowBookmarks(false)}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>المفضلة</Text>
        </View>

        <ScrollView style={styles.modalContent}>
          {bookmarks.length === 0 ? (
            <View style={styles.emptyBookmarks}>
              <Ionicons name="bookmark-outline" size={48} color={colors.textSecondary} />
              <Text style={styles.emptyBookmarksText}>
                لا توجد صفحات محفوظة في المفضلة
              </Text>
            </View>
          ) : (
            bookmarks.map((bookmark, index) => (
              <TouchableOpacity
                key={index}
                style={styles.bookmarkItem}
                onPress={() => {
                  goToPage(bookmark.page);
                  setShowBookmarks(false);
                }}
              >
                <View style={styles.bookmarkInfo}>
                  <Text style={styles.bookmarkPage}>
                    صفحة {bookmark.page}
                  </Text>
                  {bookmark.surah && (
                    <Text style={styles.bookmarkSurah}>
                      {bookmark.surah.name}
                    </Text>
                  )}
                  <Text style={styles.bookmarkDate}>
                    {new Date(bookmark.timestamp).toLocaleDateString('ar')}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.removeBookmarkButton}
                  onPress={() => removeBookmark(bookmark.page)}
                >
                  <Ionicons name="trash-outline" size={20} color={colors.error} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <StatusBar 
        hidden={isFullscreen} 
        barStyle="light-content" 
        backgroundColor={colors.primary} 
      />
      
      <FlatList
        ref={flatListRef}
        data={Array.from({ length: QURAN_PAGES }, (_, i) => i + 1)}
        renderItem={({ item }) => (
          <View style={styles.page}>
            <PageImage pageNumber={item} />
          </View>
        )}
        keyExtractor={(item) => item.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const pageIndex = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentPage(pageIndex + 1);
        }}
        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      <ControlsOverlay />
      <BookmarksModal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  page: {
    flex: 1,
  },
  pageContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageScrollView: {
    flex: 1,
  },
  imageScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageTouchable: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageImage: {
    width: width - 20,
    height: height - 100,
    backgroundColor: colors.surface,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: 16,
    color: colors.text,
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'box-none',
  },
  topControls: {
    paddingTop: spacing.xl,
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
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  bottomControlsContent: {
    alignItems: 'center',
  },
  controlButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.round,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  pageInfo: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: spacing.md,
  },
  pageInfoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
    textAlign: 'center',
  },
  surahInfoText: {
    fontSize: 14,
    color: colors.surface,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  juzInfoText: {
    fontSize: 12,
    color: colors.surface,
    textAlign: 'center',
    opacity: 0.8,
  },
  navigationControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  navButton: {
    padding: spacing.md,
    borderRadius: borderRadius.round,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginHorizontal: spacing.md,
  },
  disabledButton: {
    opacity: 0.3,
  },
  pageIndicator: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
  },
  pageNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.surface,
    minWidth: 30,
    textAlign: 'center',
  },
  actionControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.round,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginHorizontal: spacing.xs,
  },
  bookmarkedButton: {
    backgroundColor: colors.accent,
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.surface,
    ...shadows.small,
  },
  modalCloseButton: {
    padding: spacing.sm,
    marginRight: spacing.md,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
  },
  modalContent: {
    flex: 1,
    padding: spacing.md,
  },
  emptyBookmarks: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyBookmarksText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  bookmarkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    ...shadows.small,
  },
  bookmarkInfo: {
    flex: 1,
  },
  bookmarkPage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  bookmarkSurah: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  bookmarkDate: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  removeBookmarkButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.round,
    backgroundColor: colors.background,
  },
});