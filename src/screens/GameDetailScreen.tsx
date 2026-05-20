import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { fetchGame } from '@/services/api';
import { Game } from '@/types';
import { ScoreCircle } from '@/components/gaming/ScoreCircle';
import { CountdownTimer } from '@/components/gaming/CountdownTimer';
import { SystemRequirements } from '@/components/gaming/SystemRequirements';
import { ErrorView } from '@/components/common/ErrorView';
import RenderHtml from 'react-native-render-html';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const GameDetailScreen: React.FC = () => {
  const route = useRoute<any>();
  const { gameId } = route.params;
  const { theme } = useTheme();
  const { scale } = useFontSize();

  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);

  useEffect(() => {
    loadGame();
  }, [gameId]);

  const loadGame = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchGame(gameId);
      setGame(data);

      // Extract hero image from _embedded data
      const embeddedMedia = data._embedded?.['wp:featuredmedia']?.[0];
      if (embeddedMedia?.source_url) {
        setHeroImageUrl(embeddedMedia.source_url);
      }
    } catch (err) {
      setError('Failed to load game');
    } finally {
      setLoading(false);
    }
  };

  const isUpcoming = (dateStr: string): boolean => {
    return new Date(dateStr).getTime() > Date.now();
  };

  if (error) {
    return <ErrorView message={error} onRetry={loadGame} />;
  }

  if (loading || !game) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Image */}
      {heroImageUrl && (
        <Image
          source={{ uri: heroImageUrl }}
          style={styles.heroImage}
          resizeMode="cover"
        />
      )}

      <View style={styles.content}>
        {/* Title */}
        <Text style={[styles.title, { color: theme.colors.text, fontSize: 22 * scale }]}>
          {game.title.rendered}
        </Text>

        {/* Developer & Release */}
        <View style={styles.metaRow}>
          <Text style={[styles.developer, { color: theme.colors.textSecondary, fontSize: 14 * scale }]}>
            {game.meta._game_developer}
          </Text>
          <Text style={[styles.releaseDate, { color: theme.colors.textMuted, fontSize: 12 * scale }]}>
            {new Date(game.meta._game_release).toLocaleDateString()}
          </Text>
        </View>

        {/* Score Circle */}
        <View style={styles.scoreSection}>
          <ScoreCircle score={game.meta._game_score} size={90} />
        </View>

        {/* Platform Badges */}
        <View style={styles.platformRow}>
          {game.game_platform.map((platformId) => (
            <View
              key={platformId}
              style={[styles.platformBadge, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            >
              <Text style={[styles.platformText, { color: theme.colors.textSecondary, fontSize: 12 * scale }]}>
                Platform {platformId}
              </Text>
            </View>
          ))}
        </View>

        {/* Countdown Timer */}
        {isUpcoming(game.meta._game_release) && (
          <CountdownTimer releaseDate={game.meta._game_release} />
        )}

        {/* System Requirements */}
        {game.meta._game_sysreq && (
          <SystemRequirements requirements={game.meta._game_sysreq} />
        )}

        {/* HTML Content */}
        <View style={styles.htmlContent}>
          <RenderHtml
            contentWidth={SCREEN_WIDTH - 32}
            source={{ html: game.content.rendered }}
            baseStyle={{
              color: theme.colors.text,
              fontSize: 15 * scale,
              lineHeight: 24 * scale,
            }}
            tagsStyles={{
              p: { marginBottom: 12 },
              a: { color: theme.colors.secondary },
              h2: { color: theme.colors.text, fontSize: 20 * scale, fontWeight: '700' },
              h3: { color: theme.colors.text, fontSize: 18 * scale, fontWeight: '600' },
            }}
          />
        </View>

        {/* Genre Tags */}
        <View style={styles.tagsRow}>
          {game.game_genre.map((genreId) => (
            <View
              key={genreId}
              style={[styles.tag, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            >
              <Text style={[styles.tagText, { color: theme.colors.secondary, fontSize: 11 * scale }]}>
                Genre {genreId}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImage: {
    width: '100%',
    height: 220,
  },
  content: {
    padding: 16,
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  developer: {
    fontWeight: '600',
  },
  releaseDate: {
    fontWeight: '400',
  },
  scoreSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  platformRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  platformBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  platformText: {
    fontWeight: '500',
  },
  htmlContent: {
    marginVertical: 16,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
  },
  tagText: {
    fontWeight: '500',
  },
});
