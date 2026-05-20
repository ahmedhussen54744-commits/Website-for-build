import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface AdSlotProps {
  size?: 'banner' | 'rectangle' | 'leaderboard';
  slot?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ size = 'banner', slot }) => {
  const { theme } = useTheme();

  const getHeight = () => {
    switch (size) {
      case 'banner':
        return 60;
      case 'rectangle':
        return 250;
      case 'leaderboard':
        return 90;
      default:
        return 60;
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          height: getHeight(),
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <Text style={[styles.text, { color: theme.colors.textMuted }]}>
        Ad Space
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 8,
    marginVertical: 8,
  },
  text: {
    fontSize: 12,
    fontStyle: 'italic',
  },
});
