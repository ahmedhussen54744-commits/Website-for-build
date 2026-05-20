import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { FontSizeProvider } from '@/contexts/FontSizeContext';
import { RootNavigator } from '@/navigation/RootNavigator';
import { setupNotificationHandler, registerForPushNotifications } from '@/services/notifications';

const AppContent: React.FC = () => {
  const { theme, isDark } = useTheme();

  useEffect(() => {
    setupNotificationHandler();
    registerForPushNotifications();
  }, []);

  return (
    <NavigationContainer
      theme={{
        dark: isDark,
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.card,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.notification,
        },
      }}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <RootNavigator />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <FontSizeProvider>
          <AppContent />
        </FontSizeProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
