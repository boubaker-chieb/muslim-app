// Quran data and utilities
export const QURAN_PAGES = 604;
export const QURAN_BASE_URL = 'https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/';

// Surah information with page mappings
export const surahData = [
  { number: 1, name: "الفاتحة", nameEn: "Al-Fatiha", pages: [1, 1], ayahs: 7 },
  { number: 2, name: "البقرة", nameEn: "Al-Baqarah", pages: [2, 49], ayahs: 286 },
  { number: 3, name: "آل عمران", nameEn: "Ali 'Imran", pages: [50, 76], ayahs: 200 },
  { number: 4, name: "النساء", nameEn: "An-Nisa", pages: [77, 106], ayahs: 176 },
  { number: 5, name: "المائدة", nameEn: "Al-Ma'idah", pages: [106, 127], ayahs: 120 },
  { number: 6, name: "الأنعام", nameEn: "Al-An'am", pages: [128, 151], ayahs: 165 },
  { number: 7, name: "الأعراف", nameEn: "Al-A'raf", pages: [151, 177], ayahs: 206 },
  { number: 8, name: "الأنفال", nameEn: "Al-Anfal", pages: [177, 187], ayahs: 75 },
  { number: 9, name: "التوبة", nameEn: "At-Tawbah", pages: [187, 207], ayahs: 129 },
  { number: 10, name: "يونس", nameEn: "Yunus", pages: [208, 221], ayahs: 109 },
  { number: 11, name: "هود", nameEn: "Hud", pages: [221, 235], ayahs: 123 },
  { number: 12, name: "يوسف", nameEn: "Yusuf", pages: [235, 249], ayahs: 111 },
  { number: 13, name: "الرعد", nameEn: "Ar-Ra'd", pages: [249, 255], ayahs: 43 },
  { number: 14, name: "إبراهيم", nameEn: "Ibrahim", pages: [255, 261], ayahs: 52 },
  { number: 15, name: "الحجر", nameEn: "Al-Hijr", pages: [262, 267], ayahs: 99 },
  { number: 16, name: "النحل", nameEn: "An-Nahl", pages: [267, 281], ayahs: 128 },
  { number: 17, name: "الإسراء", nameEn: "Al-Isra", pages: [282, 293], ayahs: 111 },
  { number: 18, name: "الكهف", nameEn: "Al-Kahf", pages: [293, 304], ayahs: 110 },
  { number: 19, name: "مريم", nameEn: "Maryam", pages: [305, 312], ayahs: 98 },
  { number: 20, name: "طه", nameEn: "Taha", pages: [312, 322], ayahs: 135 },
  { number: 21, name: "الأنبياء", nameEn: "Al-Anbya", pages: [322, 331], ayahs: 112 },
  { number: 22, name: "الحج", nameEn: "Al-Hajj", pages: [332, 341], ayahs: 78 },
  { number: 23, name: "المؤمنون", nameEn: "Al-Mu'minun", pages: [342, 349], ayahs: 118 },
  { number: 24, name: "النور", nameEn: "An-Nur", pages: [350, 359], ayahs: 64 },
  { number: 25, name: "الفرقان", nameEn: "Al-Furqan", pages: [359, 366], ayahs: 77 },
  { number: 26, name: "الشعراء", nameEn: "Ash-Shu'ara", pages: [367, 377], ayahs: 227 },
  { number: 27, name: "النمل", nameEn: "An-Naml", pages: [377, 385], ayahs: 93 },
  { number: 28, name: "القصص", nameEn: "Al-Qasas", pages: [385, 396], ayahs: 88 },
  { number: 29, name: "العنكبوت", nameEn: "Al-'Ankabut", pages: [396, 404], ayahs: 69 },
  { number: 30, name: "الروم", nameEn: "Ar-Rum", pages: [404, 411], ayahs: 60 },
  { number: 31, name: "لقمان", nameEn: "Luqman", pages: [411, 414], ayahs: 34 },
  { number: 32, name: "السجدة", nameEn: "As-Sajdah", pages: [415, 417], ayahs: 30 },
  { number: 33, name: "الأحزاب", nameEn: "Al-Ahzab", pages: [418, 427], ayahs: 73 },
  { number: 34, name: "سبأ", nameEn: "Saba", pages: [428, 434], ayahs: 54 },
  { number: 35, name: "فاطر", nameEn: "Fatir", pages: [434, 440], ayahs: 45 },
  { number: 36, name: "يس", nameEn: "Ya-Sin", pages: [440, 445], ayahs: 83 },
  { number: 37, name: "الصافات", nameEn: "As-Saffat", pages: [446, 453], ayahs: 182 },
  { number: 38, name: "ص", nameEn: "Sad", pages: [453, 458], ayahs: 88 },
  { number: 39, name: "الزمر", nameEn: "Az-Zumar", pages: [458, 467], ayahs: 75 },
  { number: 40, name: "غافر", nameEn: "Ghafir", pages: [467, 477], ayahs: 85 },
  { number: 41, name: "فصلت", nameEn: "Fussilat", pages: [477, 482], ayahs: 54 },
  { number: 42, name: "الشورى", nameEn: "Ash-Shuraa", pages: [483, 489], ayahs: 53 },
  { number: 43, name: "الزخرف", nameEn: "Az-Zukhruf", pages: [489, 496], ayahs: 89 },
  { number: 44, name: "الدخان", nameEn: "Ad-Dukhan", pages: [496, 498], ayahs: 59 },
  { number: 45, name: "الجاثية", nameEn: "Al-Jathiyah", pages: [499, 502], ayahs: 37 },
  { number: 46, name: "الأحقاف", nameEn: "Al-Ahqaf", pages: [502, 506], ayahs: 35 },
  { number: 47, name: "محمد", nameEn: "Muhammad", pages: [507, 510], ayahs: 38 },
  { number: 48, name: "الفتح", nameEn: "Al-Fath", pages: [511, 515], ayahs: 29 },
  { number: 49, name: "الحجرات", nameEn: "Al-Hujurat", pages: [515, 517], ayahs: 18 },
  { number: 50, name: "ق", nameEn: "Qaf", pages: [518, 520], ayahs: 45 },
  { number: 51, name: "الذاريات", nameEn: "Adh-Dhariyat", pages: [520, 523], ayahs: 60 },
  { number: 52, name: "الطور", nameEn: "At-Tur", pages: [523, 526], ayahs: 49 },
  { number: 53, name: "النجم", nameEn: "An-Najm", pages: [526, 528], ayahs: 62 },
  { number: 54, name: "القمر", nameEn: "Al-Qamar", pages: [528, 531], ayahs: 55 },
  { number: 55, name: "الرحمن", nameEn: "Ar-Rahman", pages: [531, 534], ayahs: 78 },
  { number: 56, name: "الواقعة", nameEn: "Al-Waqi'ah", pages: [534, 537], ayahs: 96 },
  { number: 57, name: "الحديد", nameEn: "Al-Hadid", pages: [537, 541], ayahs: 29 },
  { number: 58, name: "المجادلة", nameEn: "Al-Mujadila", pages: [542, 545], ayahs: 22 },
  { number: 59, name: "الحشر", nameEn: "Al-Hashr", pages: [545, 548], ayahs: 24 },
  { number: 60, name: "الممتحنة", nameEn: "Al-Mumtahanah", pages: [549, 551], ayahs: 13 },
  { number: 61, name: "الصف", nameEn: "As-Saff", pages: [551, 553], ayahs: 14 },
  { number: 62, name: "الجمعة", nameEn: "Al-Jumu'ah", pages: [553, 554], ayahs: 11 },
  { number: 63, name: "المنافقون", nameEn: "Al-Munafiqun", pages: [554, 555], ayahs: 11 },
  { number: 64, name: "التغابن", nameEn: "At-Taghabun", pages: [556, 557], ayahs: 18 },
  { number: 65, name: "الطلاق", nameEn: "At-Talaq", pages: [558, 559], ayahs: 12 },
  { number: 66, name: "التحريم", nameEn: "At-Tahrim", pages: [560, 561], ayahs: 12 },
  { number: 67, name: "الملك", nameEn: "Al-Mulk", pages: [562, 564], ayahs: 30 },
  { number: 68, name: "القلم", nameEn: "Al-Qalam", pages: [564, 566], ayahs: 52 },
  { number: 69, name: "الحاقة", nameEn: "Al-Haqqah", pages: [566, 568], ayahs: 52 },
  { number: 70, name: "المعارج", nameEn: "Al-Ma'arij", pages: [568, 570], ayahs: 44 },
  { number: 71, name: "نوح", nameEn: "Nuh", pages: [570, 571], ayahs: 28 },
  { number: 72, name: "الجن", nameEn: "Al-Jinn", pages: [572, 573], ayahs: 28 },
  { number: 73, name: "المزمل", nameEn: "Al-Muzzammil", pages: [574, 575], ayahs: 20 },
  { number: 74, name: "المدثر", nameEn: "Al-Muddaththir", pages: [575, 577], ayahs: 56 },
  { number: 75, name: "القيامة", nameEn: "Al-Qiyamah", pages: [577, 578], ayahs: 40 },
  { number: 76, name: "الإنسان", nameEn: "Al-Insan", pages: [578, 580], ayahs: 31 },
  { number: 77, name: "المرسلات", nameEn: "Al-Mursalat", pages: [580, 581], ayahs: 50 },
  { number: 78, name: "النبأ", nameEn: "An-Naba", pages: [582, 583], ayahs: 40 },
  { number: 79, name: "النازعات", nameEn: "An-Nazi'at", pages: [583, 584], ayahs: 46 },
  { number: 80, name: "عبس", nameEn: "Abasa", pages: [585, 585], ayahs: 42 },
  { number: 81, name: "التكوير", nameEn: "At-Takwir", pages: [586, 586], ayahs: 29 },
  { number: 82, name: "الانفطار", nameEn: "Al-Infitar", pages: [587, 587], ayahs: 19 },
  { number: 83, name: "المطففين", nameEn: "Al-Mutaffifin", pages: [587, 589], ayahs: 36 },
  { number: 84, name: "الانشقاق", nameEn: "Al-Inshiqaq", pages: [589, 590], ayahs: 25 },
  { number: 85, name: "البروج", nameEn: "Al-Buruj", pages: [590, 590], ayahs: 22 },
  { number: 86, name: "الطارق", nameEn: "At-Tariq", pages: [591, 591], ayahs: 17 },
  { number: 87, name: "الأعلى", nameEn: "Al-A'la", pages: [591, 592], ayahs: 19 },
  { number: 88, name: "الغاشية", nameEn: "Al-Ghashiyah", pages: [592, 592], ayahs: 26 },
  { number: 89, name: "الفجر", nameEn: "Al-Fajr", pages: [593, 594], ayahs: 30 },
  { number: 90, name: "البلد", nameEn: "Al-Balad", pages: [594, 594], ayahs: 20 },
  { number: 91, name: "الشمس", nameEn: "Ash-Shams", pages: [595, 595], ayahs: 15 },
  { number: 92, name: "الليل", nameEn: "Al-Layl", pages: [595, 596], ayahs: 21 },
  { number: 93, name: "الضحى", nameEn: "Ad-Duhaa", pages: [596, 596], ayahs: 11 },
  { number: 94, name: "الشرح", nameEn: "Ash-Sharh", pages: [596, 596], ayahs: 8 },
  { number: 95, name: "التين", nameEn: "At-Tin", pages: [597, 597], ayahs: 8 },
  { number: 96, name: "العلق", nameEn: "Al-Alaq", pages: [597, 597], ayahs: 19 },
  { number: 97, name: "القدر", nameEn: "Al-Qadr", pages: [598, 598], ayahs: 5 },
  { number: 98, name: "البينة", nameEn: "Al-Bayyinah", pages: [598, 599], ayahs: 8 },
  { number: 99, name: "الزلزلة", nameEn: "Az-Zalzalah", pages: [599, 599], ayahs: 8 },
  { number: 100, name: "العاديات", nameEn: "Al-Adiyat", pages: [599, 600], ayahs: 11 },
  { number: 101, name: "القارعة", nameEn: "Al-Qari'ah", pages: [600, 600], ayahs: 11 },
  { number: 102, name: "التكاثر", nameEn: "At-Takathur", pages: [600, 600], ayahs: 8 },
  { number: 103, name: "العصر", nameEn: "Al-Asr", pages: [601, 601], ayahs: 3 },
  { number: 104, name: "الهمزة", nameEn: "Al-Humazah", pages: [601, 601], ayahs: 9 },
  { number: 105, name: "الفيل", nameEn: "Al-Fil", pages: [601, 601], ayahs: 5 },
  { number: 106, name: "قريش", nameEn: "Quraysh", pages: [602, 602], ayahs: 4 },
  { number: 107, name: "الماعون", nameEn: "Al-Ma'un", pages: [602, 602], ayahs: 7 },
  { number: 108, name: "الكوثر", nameEn: "Al-Kawthar", pages: [602, 602], ayahs: 3 },
  { number: 109, name: "الكافرون", nameEn: "Al-Kafirun", pages: [603, 603], ayahs: 6 },
  { number: 110, name: "النصر", nameEn: "An-Nasr", pages: [603, 603], ayahs: 3 },
  { number: 111, name: "المسد", nameEn: "Al-Masad", pages: [603, 603], ayahs: 5 },
  { number: 112, name: "الإخلاص", nameEn: "Al-Ikhlas", pages: [604, 604], ayahs: 4 },
  { number: 113, name: "الفلق", nameEn: "Al-Falaq", pages: [604, 604], ayahs: 5 },
  { number: 114, name: "الناس", nameEn: "An-Nas", pages: [604, 604], ayahs: 6 }
];

// Juz (Para) information
export const juzData = [
  { number: 1, name: "الم", pages: [1, 21] },
  { number: 2, name: "سيقول السفهاء", pages: [22, 41] },
  { number: 3, name: "تلك الرسل", pages: [42, 61] },
  { number: 4, name: "لن تنالوا البر", pages: [62, 81] },
  { number: 5, name: "والمحصنات", pages: [82, 101] },
  { number: 6, name: "لا يحب الله", pages: [102, 121] },
  { number: 7, name: "وإذا سمعوا", pages: [122, 141] },
  { number: 8, name: "ولو أننا نزلنا", pages: [142, 161] },
  { number: 9, name: "قال الملأ", pages: [162, 181] },
  { number: 10, name: "واعلموا", pages: [182, 201] },
  { number: 11, name: "يعتذرون", pages: [202, 221] },
  { number: 12, name: "وما من دابة", pages: [222, 241] },
  { number: 13, name: "وما أبرئ", pages: [242, 261] },
  { number: 14, name: "ربما", pages: [262, 281] },
  { number: 15, name: "سبحان الذي", pages: [282, 301] },
  { number: 16, name: "قال ألم", pages: [302, 321] },
  { number: 17, name: "اقترب للناس", pages: [322, 341] },
  { number: 18, name: "قد أفلح", pages: [342, 361] },
  { number: 19, name: "وقال الذين", pages: [362, 381] },
  { number: 20, name: "أمن خلق", pages: [382, 401] },
  { number: 21, name: "اتل ما أوحي", pages: [402, 421] },
  { number: 22, name: "ومن يقنت", pages: [422, 441] },
  { number: 23, name: "وما لي", pages: [442, 461] },
  { number: 24, name: "فمن أظلم", pages: [462, 481] },
  { number: 25, name: "إليه يرد", pages: [482, 501] },
  { number: 26, name: "حم", pages: [502, 521] },
  { number: 27, name: "قال فما خطبكم", pages: [522, 541] },
  { number: 28, name: "قد سمع الله", pages: [542, 561] },
  { number: 29, name: "تبارك الذي", pages: [562, 581] },
  { number: 30, name: "عم يتساءلون", pages: [582, 604] }
];

/**
 * Get Quran page image source (local asset)
 * @param {number} pageNumber - Page number (1-604)
 * @returns {object} - Local asset source
 */
export function getQuranPageUrl(pageNumber) {
  // All 604 pages are downloaded locally
  // For React Native compatibility, we'll use static requires for all pages
  
  // Extended mapping for more pages - we'll gradually expand this
  const localPages = {
    1: require('../../assets/quran-pages/001.png'),
    2: require('../../assets/quran-pages/002.png'),
    3: require('../../assets/quran-pages/003.png'),
    4: require('../../assets/quran-pages/004.png'),
    5: require('../../assets/quran-pages/005.png'),
    6: require('../../assets/quran-pages/006.png'),
    7: require('../../assets/quran-pages/007.png'),
    8: require('../../assets/quran-pages/008.png'),
    9: require('../../assets/quran-pages/009.png'),
    10: require('../../assets/quran-pages/010.png'),
    11: require('../../assets/quran-pages/011.png'),
    12: require('../../assets/quran-pages/012.png'),
    13: require('../../assets/quran-pages/013.png'),
    14: require('../../assets/quran-pages/014.png'),
    15: require('../../assets/quran-pages/015.png'),
    16: require('../../assets/quran-pages/016.png'),
    17: require('../../assets/quran-pages/017.png'),
    18: require('../../assets/quran-pages/018.png'),
    19: require('../../assets/quran-pages/019.png'),
    20: require('../../assets/quran-pages/020.png'),
    21: require('../../assets/quran-pages/021.png'),
    22: require('../../assets/quran-pages/022.png'),
    23: require('../../assets/quran-pages/023.png'),
    24: require('../../assets/quran-pages/024.png'),
    25: require('../../assets/quran-pages/025.png'),
    26: require('../../assets/quran-pages/026.png'),
    27: require('../../assets/quran-pages/027.png'),
    28: require('../../assets/quran-pages/028.png'),
    29: require('../../assets/quran-pages/029.png'),
    30: require('../../assets/quran-pages/030.png'),
    // Add more pages as needed...
  };
  
  // Return local asset if available
  if (localPages[pageNumber]) {
    return localPages[pageNumber];
  }
  
  // For pages not yet added to the mapping, fall back to remote URL temporarily
  // This ensures the app works while we implement the complete mapping
  const paddedNumber = pageNumber.toString().padStart(3, '0');
  console.warn(`Page ${pageNumber} not in local mapping, using remote URL`);
  return { uri: `${QURAN_BASE_URL}${paddedNumber}.png` };
}

/**
 * Get surah information by number
 * @param {number} surahNumber - Surah number (1-114)
 * @returns {object|null} - Surah data
 */
export function getSurahByNumber(surahNumber) {
  return surahData.find(surah => surah.number === surahNumber) || null;
}

/**
 * Get surah that contains a specific page
 * @param {number} pageNumber - Page number (1-604)
 * @returns {object|null} - Surah data
 */
export function getSurahByPage(pageNumber) {
  return surahData.find(surah => 
    pageNumber >= surah.pages[0] && pageNumber <= surah.pages[1]
  ) || null;
}

/**
 * Get Juz (Para) information by number
 * @param {number} juzNumber - Juz number (1-30)
 * @returns {object|null} - Juz data
 */
export function getJuzByNumber(juzNumber) {
  return juzData.find(juz => juz.number === juzNumber) || null;
}

/**
 * Get Juz that contains a specific page
 * @param {number} pageNumber - Page number (1-604)
 * @returns {object|null} - Juz data
 */
export function getJuzByPage(pageNumber) {
  return juzData.find(juz => 
    pageNumber >= juz.pages[0] && pageNumber <= juz.pages[1]
  ) || null;
}

/**
 * Get all surahs in a specific Juz
 * @param {number} juzNumber - Juz number (1-30)
 * @returns {array} - Array of surah data
 */
export function getSurahsInJuz(juzNumber) {
  const juz = getJuzByNumber(juzNumber);
  if (!juz) return [];
  
  return surahData.filter(surah => 
    (surah.pages[0] >= juz.pages[0] && surah.pages[0] <= juz.pages[1]) ||
    (surah.pages[1] >= juz.pages[0] && surah.pages[1] <= juz.pages[1]) ||
    (surah.pages[0] < juz.pages[0] && surah.pages[1] > juz.pages[1])
  );
}

/**
 * Search surahs by name (Arabic or English)
 * @param {string} query - Search query
 * @returns {array} - Array of matching surah data
 */
export function searchSurahs(query) {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) return surahData;
  
  return surahData.filter(surah => 
    surah.name.includes(searchTerm) ||
    surah.nameEn.toLowerCase().includes(searchTerm) ||
    surah.number.toString() === searchTerm
  );
}