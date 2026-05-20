import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { fetchGames, fetchGameGenres } from '@/services/api';
import { Game, GameGenre } from '@/types';
import { GenreFilter } from '@/components/gaming/GenreFilter';
import { GameCard } from '@/components/gaming/GameCard';
import { ErrorView } from '@/components/common/ErrorView';

export const GamesScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<any>();

  const [games, setGames] = useState<Game[]>([]);
  const [genres, setGenres] = useState<GameGenre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [gamesRes, genresData] = await Promise.all([
        fetchGames(1),
        fetchGameGenres(),
      ]);
      setGames(gamesRes.data);
      setGenres(genresData);
      setHasMore(1 < gamesRes.totalPages);
      setPage(1);
    } catch (err) {
      setError('Failed to load games');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadInitialData();
    setSelectedGenre(null);
    setRefreshing(false);
  };

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const response = await fetchGames(nextPage);
      setGames((prev) => [...prev, ...response.data]);
      setPage(nextPage);
      setHasMore(nextPage < response.totalPages);
    } catch (err) {
      setError('Failed to load more games');
    } finally {
      setLoadingMore(false);
    }
  };

  const handleGenreSelect = (genreId: number | null) => {
    setSelectedGenre(genreId);
  };

  const filteredGames = selectedGenre
    ? games.filter((game) => game.game_genre.includes(selectedGenre))
    : games;

  const navigateToGame = (gameId: number) => {
    navigation.navigate('GameDetail', { gameId });
  };

  if (error && !loading) {
    return <ErrorView message={error} onRetry={loadInitialData} />;
  }

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <GenreFilter
        genres={genres}
        selectedId={selectedGenre}
        onSelect={handleGenreSelect}
      />
      <FlatList
        data={filteredGames}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <GameCard game={item} onPress={() => navigateToGame(item.id)} />
        )}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footer}>
              <ActivityIndicator color={theme.colors.primary} />
            </View>
          ) : null
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});
