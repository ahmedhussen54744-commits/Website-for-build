import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { fetchBreakingNews, fetchTrendingPosts, fetchPosts } from '@/services/api';
import { Post } from '@/types';
import { BreakingNewsTicker } from '@/components/news/BreakingNewsTicker';
import { TrendingPosts } from '@/components/news/TrendingPosts';
import { PostCard } from '@/components/news/PostCard';
import { AdSlot } from '@/components/common/AdSlot';
import { ErrorView } from '@/components/common/ErrorView';

export const HomeScreen: React.FC = () => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  const [breakingNews, setBreakingNews] = useState<Post[]>([]);
  const [trendingPosts, setTrendingPosts] = useState<Post[]>([]);
  const [latestPosts, setLatestPosts] = useState<Post[]>([]);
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
      const [breakingRes, trendingRes, postsRes] = await Promise.all([
        fetchBreakingNews(),
        fetchTrendingPosts(1),
        fetchPosts(1),
      ]);
      setBreakingNews(breakingRes.data);
      setTrendingPosts(trendingRes.data.slice(0, 5));
      setLatestPosts(postsRes.data);
      setHasMore(1 < postsRes.totalPages);
      setPage(1);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadInitialData();
    setRefreshing(false);
  };

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const response = await fetchPosts(nextPage);
      setLatestPosts((prev) => [...prev, ...response.data]);
      setPage(nextPage);
      setHasMore(nextPage < response.totalPages);
    } catch (err) {
      setError('Failed to load more posts');
    } finally {
      setLoadingMore(false);
    }
  };

  const navigateToPost = (postId: number) => {
    navigation.navigate('PostDetail', { postId });
  };

  const renderHeader = () => (
    <View>
      <BreakingNewsTicker posts={breakingNews} onPress={navigateToPost} />
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text, fontSize: 18 * scale }]}>
          {t('trending')}
        </Text>
      </View>
      <TrendingPosts posts={trendingPosts} onPress={navigateToPost} />
      <AdSlot size="banner" />
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text, fontSize: 18 * scale }]}>
          {t('latest_news')}
        </Text>
      </View>
    </View>
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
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
      <FlatList
        data={latestPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostCard post={item} onPress={() => navigateToPost(item.id)} />
        )}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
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
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});
