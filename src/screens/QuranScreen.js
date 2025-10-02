import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../constants/theme';
import { 
  surahData, 
  juzData, 
  searchSurahs, 
  getSurahsInJuz,
  QURAN_PAGES 
} from '../utils/quranData';

const { width } = Dimensions.get('window');

export default function QuranScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('surahs'); // 'surahs', 'juz', 'pages'
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredSurahs, setFilteredSurahs] = useState(surahData);
  const [selectedJuz, setSelectedJuz] = useState(null);
  const [showJuzModal, setShowJuzModal] = useState(false);

  useEffect(() => {
    // Filter surahs based on search query
    const filtered = searchSurahs(searchQuery);
    setFilteredSurahs(filtered);
  }, [searchQuery]);

  const navigateToReader = (pageNumber, surahNumber = null) => {
    navigation.navigate('QuranReader', { 
      initialPage: pageNumber,
      surahNumber: surahNumber 
    });
  };

  const TabButton = ({ id, title, icon, isActive, onPress }) => (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.activeTabButton]}
      onPress={onPress}
    >
      <LinearGradient
        colors={isActive ? [colors.primary, colors.primaryLight] : [colors.surface, colors.surface]}
        style={styles.tabGradient}
      >
        <Ionicons 
          name={icon} 
          size={20} 
          color={isActive ? colors.surface : colors.textSecondary} 
        />
        <Text style={[
          styles.tabText,
          isActive && styles.activeTabText
        ]}>
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const SurahCard = ({ surah, index }) => (
    <TouchableOpacity
      style={styles.surahCard}
      onPress={() => navigateToReader(surah.pages[0], surah.number)}
    >
      <LinearGradient
        colors={[colors.surface, colors.background]}
        style={styles.surahGradient}
      >
        <View style={styles.surahNumber}>
          <Text style={styles.surahNumberText}>{surah.number}</Text>
        </View>
        
        <View style={styles.surahInfo}>
          <Text style={styles.surahName}>{surah.name}</Text>
          <Text style={styles.surahNameEn}>{surah.nameEn}</Text>
          <View style={styles.surahMeta}>
            <Text style={styles.surahMetaText}>
              {surah.ayahs} آية
            </Text>
            <Text style={styles.surahMetaText}>
              الصفحات {surah.pages[0]}-{surah.pages[1]}
            </Text>
          </View>
        </View>

        <View style={styles.surahAction}>
          <Ionicons name="book-outline" size={24} color={colors.primary} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const JuzCard = ({ juz }) => (
    <TouchableOpacity
      style={styles.juzCard}
      onPress={() => {
        setSelectedJuz(juz);
        setShowJuzModal(true);
      }}
    >
      <LinearGradient
        colors={[colors.primary, colors.primaryLight]}
        style={styles.juzGradient}
      >
        <View style={styles.juzNumber}>
          <Text style={styles.juzNumberText}>{juz.number}</Text>
        </View>
        
        <View style={styles.juzInfo}>
          <Text style={styles.juzName}>الجزء {juz.number}</Text>
          <Text style={styles.juzNameAr}>{juz.name}</Text>
          <Text style={styles.juzPages}>
            الصفحات {juz.pages[0]} - {juz.pages[1]}
          </Text>
        </View>

        <View style={styles.juzAction}>
          <Ionicons name="chevron-forward" size={24} color={colors.surface} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const PageCard = ({ pageNumber }) => (
    <TouchableOpacity
      style={styles.pageCard}
      onPress={() => navigateToReader(pageNumber)}
    >
      <LinearGradient
        colors={[colors.surface, colors.background]}
        style={styles.pageGradient}
      >
        <View style={styles.pageContent}>
          <Text style={styles.pageNumber}>صفحة {pageNumber}</Text>
          <Ionicons name="document-outline" size={20} color={colors.primary} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const JuzModal = () => {
    if (!selectedJuz) return null;

    const surahs = getSurahsInJuz(selectedJuz.number);

    return (
      <Modal
        visible={showJuzModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowJuzModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowJuzModal(false)}
            >
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              الجزء {selectedJuz.number} - {selectedJuz.name}
            </Text>
          </View>

          <ScrollView style={styles.modalContent}>
            <TouchableOpacity
              style={styles.readJuzButton}
              onPress={() => {
                navigateToReader(selectedJuz.pages[0]);
                setShowJuzModal(false);
              }}
            >
              <LinearGradient
                colors={[colors.primary, colors.primaryLight]}
                style={styles.readJuzGradient}
              >
                <Ionicons name="book" size={24} color={colors.surface} />
                <Text style={styles.readJuzText}>
                  قراءة الجزء كاملاً
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <Text style={styles.modalSectionTitle}>السور في هذا الجزء:</Text>
            
            {surahs.map((surah) => (
              <SurahCard key={surah.number} surah={surah} />
            ))}
          </ScrollView>
        </View>
      </Modal>
    );
  };

  const renderPagesGrid = () => {
    const pages = Array.from({ length: QURAN_PAGES }, (_, i) => i + 1);
    const chunkedPages = [];
    
    for (let i = 0; i < pages.length; i += 3) {
      chunkedPages.push(pages.slice(i, i + 3));
    }

    return (
      <ScrollView style={styles.pagesContainer}>
        {chunkedPages.map((chunk, rowIndex) => (
          <View key={rowIndex} style={styles.pagesRow}>
            {chunk.map((pageNumber) => (
              <PageCard key={pageNumber} pageNumber={pageNumber} />
            ))}
          </View>
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={colors.gradient}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>القرآن الكريم</Text>
        <Text style={styles.headerSubtitle}>كتاب الله المجيد</Text>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TabButton
          id="surahs"
          title="السور"
          icon="list"
          isActive={activeTab === 'surahs'}
          onPress={() => setActiveTab('surahs')}
        />
        <TabButton
          id="juz"
          title="الأجزاء"
          icon="library"
          isActive={activeTab === 'juz'}
          onPress={() => setActiveTab('juz')}
        />
        <TabButton
          id="pages"
          title="الصفحات"
          icon="documents"
          isActive={activeTab === 'pages'}
          onPress={() => setActiveTab('pages')}
        />
      </View>

      {/* Search Bar (only for Surahs) */}
      {activeTab === 'surahs' && (
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Ionicons name="search" size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="ابحث عن سورة..."
              placeholderTextColor={colors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'surahs' && (
          <FlatList
            data={filteredSurahs}
            renderItem={({ item, index }) => <SurahCard surah={item} index={index} />}
            keyExtractor={(item) => item.number.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
        )}

        {activeTab === 'juz' && (
          <FlatList
            data={juzData}
            renderItem={({ item }) => <JuzCard juz={item} />}
            keyExtractor={(item) => item.number.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
            numColumns={2}
            columnWrapperStyle={styles.juzRow}
          />
        )}

        {activeTab === 'pages' && renderPagesGrid()}
      </View>

      {/* Juz Modal */}
      <JuzModal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.surface,
    opacity: 0.9,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    ...shadows.small,
  },
  tabButton: {
    flex: 1,
    marginHorizontal: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  activeTabButton: {
    ...shadows.small,
  },
  tabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  tabText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  activeTabText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    marginLeft: spacing.sm,
    textAlign: 'right',
  },
  content: {
    flex: 1,
  },
  listContainer: {
    padding: spacing.md,
  },
  surahCard: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    ...shadows.small,
  },
  surahGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  surahNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  surahNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  surahNameEn: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  surahMeta: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  surahMetaText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  surahAction: {
    marginLeft: spacing.md,
  },
  juzRow: {
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  juzCard: {
    width: (width - spacing.md * 3) / 2,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  juzGradient: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  juzNumber: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  juzNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  juzInfo: {
    alignItems: 'center',
  },
  juzName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  juzNameAr: {
    fontSize: 14,
    color: colors.surface,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  juzPages: {
    fontSize: 12,
    color: colors.surface,
    opacity: 0.8,
  },
  juzAction: {
    marginTop: spacing.sm,
  },
  pagesContainer: {
    padding: spacing.md,
  },
  pagesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  pageCard: {
    width: (width - spacing.md * 4) / 3,
    borderRadius: borderRadius.md,
    ...shadows.small,
  },
  pageGradient: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  pageContent: {
    alignItems: 'center',
  },
  pageNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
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
  readJuzButton: {
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  readJuzGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  readJuzText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
    marginLeft: spacing.sm,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
});