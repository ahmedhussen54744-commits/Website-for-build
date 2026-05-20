import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface WishlistButtonProps {
  isActive: boolean;
  onToggle: () => void;
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({ isActive, onToggle }) => {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: isActive ? theme.colors.primary + '20' : 'transparent',
        },
      ]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <Text style={[styles.icon, { color: isActive ? theme.colors.primary : theme.colors.textMuted }]}>
        {isActive ? '\u2764' : '\u2661'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
});
