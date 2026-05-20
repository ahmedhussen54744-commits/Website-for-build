import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';

interface CountdownTimerProps {
  releaseDate: string; // ISO date string
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ releaseDate }) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isReleased, setIsReleased] = useState<boolean>(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = new Date(releaseDate).getTime();
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        setIsReleased(true);
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [releaseDate]);

  if (isReleased) {
    return (
      <View style={[styles.releasedContainer, { backgroundColor: theme.colors.success + '20' }]}>
        <Text style={[styles.releasedText, { color: theme.colors.success, fontSize: 16 * scale }]}>
          Released!
        </Text>
      </View>
    );
  }

  if (!timeLeft) return null;

  const boxes = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds },
  ];

  return (
    <View style={styles.container}>
      {boxes.map((box) => (
        <View
          key={box.label}
          style={[styles.box, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        >
          <Text style={[styles.value, { color: theme.colors.secondary, fontSize: 20 * scale }]}>
            {String(box.value).padStart(2, '0')}
          </Text>
          <Text style={[styles.label, { color: theme.colors.textMuted, fontSize: 10 * scale }]}>
            {box.label}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginVertical: 16,
  },
  box: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 60,
  },
  value: {
    fontWeight: '700',
  },
  label: {
    marginTop: 4,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  releasedContainer: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 12,
  },
  releasedText: {
    fontWeight: '700',
  },
});
