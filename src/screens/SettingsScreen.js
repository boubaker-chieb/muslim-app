import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius, shadows } from '../constants/theme';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    notifications: true,
    prayerAlerts: true,
    locationServices: true,
    darkMode: false,
    arabicNumerals: true,
    hijriCalendar: true,
    soundEnabled: true,
    vibrationEnabled: true,
  });

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const SettingItem = ({ 
    icon, 
    title, 
    description, 
    value, 
    onToggle, 
    type = 'switch',
    onPress 
  }) => (
    <TouchableOpacity 
      style={styles.settingItem}
      onPress={type === 'button' ? onPress : undefined}
      disabled={type === 'switch'}
    >
      <LinearGradient
        colors={[colors.surface, colors.background]}
        style={styles.settingGradient}
      >
        <View style={styles.settingIcon}>
          <Ionicons name={icon} size={24} color={colors.primary} />
        </View>
        
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{title}</Text>
          {description && (
            <Text style={styles.settingDescription}>{description}</Text>
          )}
        </View>

        {type === 'switch' ? (
          <Switch
            value={value}
            onValueChange={onToggle}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={value ? colors.primary : colors.textSecondary}
          />
        ) : (
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        )}
      </LinearGradient>
    </TouchableOpacity>
  );

  const SectionHeader = ({ title }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );

  const handleAbout = () => {
    Alert.alert(
      'حول التطبيق',
      'تطبيق المسلم - تطبيق شامل للخدمات الإسلامية\n\nالإصدار: 1.0.0\n\nيوفر التطبيق:\n• أوقات الصلاة الدقيقة\n• اتجاه القبلة\n• القرآن الكريم كاملاً\n• وأكثر...\n\nجُعل في خدمة المسلمين حول العالم',
      [{ text: 'موافق' }]
    );
  };

  const handleHelp = () => {
    Alert.alert(
      'المساعدة',
      'للحصول على المساعدة أو الإبلاغ عن مشكلة:\n\n• تأكد من منح التطبيق إذن الوصول للموقع\n• تأكد من اتصالك بالإنترنت\n• أعد تشغيل التطبيق إذا واجهت مشاكل\n\nللدعم الفني: support@muslimapp.com',
      [{ text: 'موافق' }]
    );
  };

  const handlePrivacy = () => {
    Alert.alert(
      'سياسة الخصوصية',
      'نحن نحترم خصوصيتك:\n\n• لا نجمع بيانات شخصية\n• بيانات الموقع تُستخدم فقط لحساب القبلة وأوقات الصلاة\n• لا نشارك بياناتك مع أطراف ثالثة\n• جميع البيانات تُحفظ محلياً على جهازك\n\nلمزيد من التفاصيل، راجع سياسة الخصوصية الكاملة على موقعنا.',
      [{ text: 'موافق' }]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      'إعادة تعيين الإعدادات',
      'هل أنت متأكد من إعادة تعيين جميع الإعدادات إلى القيم الافتراضية؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { 
          text: 'إعادة تعيين', 
          style: 'destructive',
          onPress: () => {
            setSettings({
              notifications: true,
              prayerAlerts: true,
              locationServices: true,
              darkMode: false,
              arabicNumerals: true,
              hijriCalendar: true,
              soundEnabled: true,
              vibrationEnabled: true,
            });
            Alert.alert('تم', 'تم إعادة تعيين الإعدادات بنجاح');
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={colors.gradient}
        style={styles.header}
      >
        <Ionicons name="settings" size={32} color={colors.surface} />
        <Text style={styles.headerTitle}>الإعدادات</Text>
        <Text style={styles.headerSubtitle}>تخصيص التطبيق حسب احتياجاتك</Text>
      </LinearGradient>

      {/* Prayer Settings */}
      <SectionHeader title="إعدادات الصلاة" />
      
      <SettingItem
        icon="notifications"
        title="تنبيهات الصلاة"
        description="تفعيل التنبيهات لأوقات الصلاة"
        value={settings.prayerAlerts}
        onToggle={(value) => updateSetting('prayerAlerts', value)}
      />

      <SettingItem
        icon="volume-high"
        title="الصوت"
        description="تشغيل الأصوات في التطبيق"
        value={settings.soundEnabled}
        onToggle={(value) => updateSetting('soundEnabled', value)}
      />

      <SettingItem
        icon="phone-portrait"
        title="الاهتزاز"
        description="تفعيل الاهتزاز مع التنبيهات"
        value={settings.vibrationEnabled}
        onToggle={(value) => updateSetting('vibrationEnabled', value)}
      />

      {/* Location Settings */}
      <SectionHeader title="إعدادات الموقع" />

      <SettingItem
        icon="location"
        title="خدمات الموقع"
        description="السماح بالوصول للموقع لحساب أوقات الصلاة والقبلة"
        value={settings.locationServices}
        onToggle={(value) => updateSetting('locationServices', value)}
      />

      {/* Display Settings */}
      <SectionHeader title="إعدادات العرض" />

      <SettingItem
        icon="moon"
        title="الوضع الليلي"
        description="تفعيل المظهر الداكن"
        value={settings.darkMode}
        onToggle={(value) => updateSetting('darkMode', value)}
      />

      <SettingItem
        icon="text"
        title="الأرقام العربية"
        description="استخدام الأرقام العربية في العرض"
        value={settings.arabicNumerals}
        onToggle={(value) => updateSetting('arabicNumerals', value)}
      />

      <SettingItem
        icon="calendar"
        title="التقويم الهجري"
        description="عرض التاريخ الهجري"
        value={settings.hijriCalendar}
        onToggle={(value) => updateSetting('hijriCalendar', value)}
      />

      {/* General Settings */}
      <SectionHeader title="إعدادات عامة" />

      <SettingItem
        icon="notifications-outline"
        title="التنبيهات العامة"
        description="تفعيل جميع أنواع التنبيهات"
        value={settings.notifications}
        onToggle={(value) => updateSetting('notifications', value)}
      />

      {/* App Info */}
      <SectionHeader title="معلومات التطبيق" />

      <SettingItem
        icon="information-circle"
        title="حول التطبيق"
        description="معلومات عن التطبيق والإصدار"
        type="button"
        onPress={handleAbout}
      />

      <SettingItem
        icon="help-circle"
        title="المساعدة والدعم"
        description="الحصول على المساعدة والدعم الفني"
        type="button"
        onPress={handleHelp}
      />

      <SettingItem
        icon="shield-checkmark"
        title="سياسة الخصوصية"
        description="كيف نحمي بياناتك الشخصية"
        type="button"
        onPress={handlePrivacy}
      />

      {/* Reset Settings */}
      <View style={styles.resetSection}>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleResetSettings}
        >
          <LinearGradient
            colors={[colors.error, '#EF5350']}
            style={styles.resetGradient}
          >
            <Ionicons name="refresh" size={20} color={colors.surface} />
            <Text style={styles.resetText}>إعادة تعيين الإعدادات</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* App Version */}
      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>تطبيق المسلم الشامل v1.0.0</Text>
        <Text style={styles.copyrightText}>
          صُنع بحب في خدمة المسلمين
        </Text>
      </View>
    </ScrollView>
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
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.surface,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.surface,
    opacity: 0.9,
    textAlign: 'center',
  },
  sectionHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  settingItem: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: borderRadius.lg,
    ...shadows.small,
  },
  settingGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  settingDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  resetSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  resetButton: {
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  resetGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  resetText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
    marginLeft: spacing.sm,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  versionText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  copyrightText: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});