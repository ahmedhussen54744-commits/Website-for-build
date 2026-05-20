import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface BackToTopProps {
  onPress: () => void;
  visible: boolean;
}

export const BackToTop: React.FC<BackToTopProps> = ({ onPress, visible }) => {
  const { theme } = useTheme();

  if (!visible) return null;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: theme.colors.primary,
          ...theme.shadows.md,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.icon}>{'\u2191'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  icon: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
