import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share, Alert } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import * as Clipboard from 'expo-clipboard';

interface ShareButtonsProps {
  title: string;
  url: string;
}

interface ShareButton {
  label: string;
  color: string;
  action: () => void;
}

export const ShareButtons: React.FC<ShareButtonsProps> = ({ title, url }) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  const shareGeneric = async () => {
    try {
      await Share.share({
        message: `${title}\n${url}`,
        title: title,
      });
    } catch (error) {
      // Silently fail
    }
  };

  const copyLink = async () => {
    try {
      if (Clipboard && Clipboard.setStringAsync) {
        await Clipboard.setStringAsync(url);
      }
      Alert.alert('Copied', 'Link copied to clipboard');
    } catch (error) {
      // Silently fail
    }
  };

  const buttons: ShareButton[] = [
    { label: 'Facebook', color: '#1877f2', action: shareGeneric },
    { label: 'Twitter', color: '#1da1f2', action: shareGeneric },
    { label: 'WhatsApp', color: '#25d366', action: shareGeneric },
    { label: 'Telegram', color: '#0088cc', action: shareGeneric },
    { label: 'Copy', color: theme.colors.textMuted, action: copyLink },
  ];

  return (
    <View style={styles.container}>
      {buttons.map((button) => (
        <TouchableOpacity
          key={button.label}
          style={[styles.button, { backgroundColor: button.color + '20', borderColor: button.color }]}
          onPress={button.action}
          activeOpacity={0.7}
        >
          <Text style={[styles.label, { color: button.color, fontSize: 11 * scale }]}>
            {button.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 12,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  label: {
    fontWeight: '600',
  },
});
