import React from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

interface ReadingProgressBarProps {
  progress: number; // 0 to 1
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const ReadingProgressBar: React.FC<ReadingProgressBarProps> = ({ progress }) => {
  const clampedProgress = Math.min(1, Math.max(0, progress));
  const barWidth = clampedProgress * SCREEN_WIDTH;

  return (
    <View style={styles.container}>
      <View style={[styles.bar, { width: barWidth }]}>
        <View style={styles.gradientBar} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'transparent',
    zIndex: 100,
  },
  bar: {
    height: 3,
    overflow: 'hidden',
  },
  gradientBar: {
    flex: 1,
    backgroundColor: '#ff2d55',
    // Gradient effect approximated: primary accent color
    // In production, use LinearGradient from expo-linear-gradient
    // Colors: #ff2d55 -> #ffd60a -> #00d4ff
  },
});
