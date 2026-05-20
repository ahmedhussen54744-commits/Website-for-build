import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ScoreCircleProps {
  score: number;
  size?: number;
}

export const ScoreCircle: React.FC<ScoreCircleProps> = ({ score, size = 60 }) => {
  const getColor = (s: number): string => {
    if (s >= 7) return '#00c853';
    if (s >= 5) return '#ffab00';
    return '#ff1744';
  };

  const color = getColor(score);
  const borderWidth = size * 0.06;

  return (
    <View
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: color,
          borderWidth: borderWidth,
        },
      ]}
    >
      <Text style={[styles.score, { color, fontSize: size * 0.35 }]}>
        {score.toFixed(1)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  score: {
    fontWeight: '700',
  },
});
