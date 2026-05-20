import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { Game } from '@/types';
import { ScoreCircle } from './ScoreCircle';

interface GameCardProps {
  game: Game;
  onPress: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onPress }) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.colors.card, ...theme.shadows.md }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: `https://infobd.online/wp-json/wp/v2/media/${game.featured_media}` }}
        style={styles.thumbnail}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text
          style={[styles.title, { color: theme.colors.text, fontSize: 14 * scale }]}
          numberOfLines={2}
        >
          {game.title.rendered}
        </Text>
        <Text style={[styles.developer, { color: theme.colors.textSecondary, fontSize: 11 * scale }]}>
          {game.meta._game_developer}
        </Text>
        <View style={styles.bottomRow}>
          <ScoreCircle score={game.meta._game_score} size={36} />
          <View style={styles.platformBadges}>
            {game.game_platform.slice(0, 3).map((platformId) => (
              <View
                key={platformId}
                style={[styles.platformBadge, { backgroundColor: theme.colors.surface }]}
              >
                <Text style={[styles.platformText, { color: theme.colors.textMuted, fontSize: 9 * scale }]}>
                  Platform
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 160,
  },
  content: {
    padding: 12,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  developer: {
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  platformBadges: {
    flexDirection: 'row',
    gap: 4,
  },
  platformBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  platformText: {
    fontWeight: '500',
  },
});
