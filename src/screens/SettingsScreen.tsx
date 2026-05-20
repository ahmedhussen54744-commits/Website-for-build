import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/i18n';
import { registerForPushNotifications } from '@/services/notifications';

const NOTIFICATIONS_PREF_KEY = 'notifications_enabled';

export const SettingsScreen: React.FC = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { scale, increase, decrease, reset } = useFontSize();
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);

  useEffect(() => {
    loadNotificationPref();
  }, []);

  const loadNotificationPref = async () => {
    try {
      const stored = await AsyncStorage.getItem(NOTIFICATIONS_PREF_KEY);
      if (stored !== null) {
        setNotificationsEnabled(stored === 'true');
      }
    } catch (e) {
      // Use default
    }
  };

  const handleNotificationToggle = async (value: boolean) => {
    setNotificationsEnabled(value);
    try {
      await AsyncStorage.setItem(NOTIFICATIONS_PREF_KEY, String(value));
      if (value) {
        await registerForPushNotifications();
      }
    } catch (e) {
      // Store preference failed, revert UI
      setNotificationsEnabled(!value);
    }
  };

  const handleClearAll = () => {
    Alert.alert(
      t('clear_data'),
      t('clear_data_confirm'),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('clear'),
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
          },
        },
      ]
    );
  };

  const appVersion = Constants.expoConfig?.version || '1.0.0';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Dark Mode */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.colors.text, fontSize: 15 * scale }]}>
            {t('dark_mode')}
          </Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: theme.colors.primary + '80' }}
            thumbColor={isDark ? theme.colors.primary : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Language */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text, fontSize: 15 * scale }]}>
          {t('language')}
        </Text>
        <View style={styles.languageRow}>
          <TouchableOpacity
            style={[
              styles.langButton,
              {
                backgroundColor: language === 'bn' ? theme.colors.primary : theme.colors.card,
                borderColor: language === 'bn' ? theme.colors.primary : theme.colors.border,
              },
            ]}
            onPress={() => setLanguage('bn')}
          >
            <Text
              style={[
                styles.langText,
                { color: language === 'bn' ? '#ffffff' : theme.colors.textSecondary, fontSize: 14 * scale },
              ]}
            >
              {'\u09AC\u09BE\u0982\u09B2\u09BE'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.langButton,
              {
                backgroundColor: language === 'en' ? theme.colors.primary : theme.colors.card,
                borderColor: language === 'en' ? theme.colors.primary : theme.colors.border,
              },
            ]}
            onPress={() => setLanguage('en')}
          >
            <Text
              style={[
                styles.langText,
                { color: language === 'en' ? '#ffffff' : theme.colors.textSecondary, fontSize: 14 * scale },
              ]}
            >
              English
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Font Size */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text, fontSize: 15 * scale }]}>
          {t('font_size')}
        </Text>
        <View style={styles.fontRow}>
          <TouchableOpacity
            style={[styles.fontButton, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            onPress={decrease}
          >
            <Text style={[styles.fontButtonText, { color: theme.colors.text, fontSize: 16 }]}>A-</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.fontButton, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            onPress={reset}
          >
            <Text style={[styles.fontButtonText, { color: theme.colors.textSecondary, fontSize: 12 }]}>
              {(scale * 100).toFixed(0)}%
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.fontButton, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            onPress={increase}
          >
            <Text style={[styles.fontButtonText, { color: theme.colors.text, fontSize: 16 }]}>A+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Notifications */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.colors.text, fontSize: 15 * scale }]}>
            {t('notifications')}
          </Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={handleNotificationToggle}
            trackColor={{ false: '#767577', true: theme.colors.primary + '80' }}
            thumbColor={notificationsEnabled ? theme.colors.primary : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Bookmarks & Wishlist */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <TouchableOpacity
          style={[styles.navRow, { borderBottomColor: theme.colors.border }]}
          onPress={() => navigation.navigate('Bookmarks')}
        >
          <Text style={[styles.label, { color: theme.colors.text, fontSize: 15 * scale }]}>
            {t('my_bookmarks')}
          </Text>
          <Text style={[styles.arrow, { color: theme.colors.textMuted }]}>{'\u203A'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navRow}
          onPress={() => navigation.navigate('Wishlist')}
        >
          <Text style={[styles.label, { color: theme.colors.text, fontSize: 15 * scale }]}>
            {t('my_wishlist')}
          </Text>
          <Text style={[styles.arrow, { color: theme.colors.textMuted }]}>{'\u203A'}</Text>
        </TouchableOpacity>
      </View>

      {/* Clear Data */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <TouchableOpacity style={styles.navRow} onPress={handleClearAll}>
          <Text style={[styles.label, { color: theme.colors.error, fontSize: 15 * scale }]}>
            {t('clear_all_data')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* App Version */}
      <View style={styles.versionContainer}>
        <Text style={[styles.versionText, { color: theme.colors.textMuted, fontSize: 12 * scale }]}>
          Infobd News v{appVersion}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0,
  },
  label: {
    fontWeight: '500',
  },
  arrow: {
    fontSize: 24,
    fontWeight: '300',
  },
  languageRow: {
    flexDirection: 'row',
    gap: 12,
  },
  langButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  langText: {
    fontWeight: '600',
  },
  fontRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  fontButton: {
    width: 56,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fontButtonText: {
    fontWeight: '600',
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  versionText: {
    fontWeight: '400',
  },
});
