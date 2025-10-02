import moment from 'moment';
import 'moment/locale/ar';

export const formatArabicDate = (currentTime) => {
  moment.locale('ar');
  return currentTime.format('dddd، DD MMMM YYYY');
};

export const formatHijriDate = (currentTime) => {
  // This is a simplified Hijri date calculation
  // In a real app, you'd use a proper Hijri calendar library
  const hijriMonths = [
    'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
    'جمادى الأولى', 'جمادى الثانية', 'رجب', 'شعبان',
    'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
  ];
  
  // Simple approximation - in reality you'd use a proper conversion
  const hijriYear = currentTime.year() - 579;
  const monthIndex = (currentTime.month() + 1) % 12;
  
  return `${currentTime.date()} ${hijriMonths[monthIndex]} ${hijriYear}هـ`;
};