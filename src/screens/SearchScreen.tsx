import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { searchPosts } from '@/services/api';
import { Post } from '@/types';
import { useDebounce } from '@/hooks/useDebounce';
import { PostCard } from '@/components/news/PostCard';
import { ErrorView } from '@/components/common/ErrorView';

const RECENT_SEARCHES_KEY = 'recent_searches';

export const SearchScreen: React.FC = () => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<Post[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    loadRecentSearches();
  }, []);

  useEffect(() => {
    if (debouncedQuery.trim().length > 0) {
      performSearch(debouncedQuery);
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);

  const loadRecentSearches = async () => {
    try {
      const stored = await AsyncStorage.getItem(RECENT_SEARCHES_KEY);
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch (error) {
      // Silently fail
    }
  };

  const saveRecentSearch = async (searchQuery: string) => {
    try {
      const updated = [searchQuery, ...recentSearches.filter((s) => s !== searchQuery)].slice(0, 10);
      setRecentSearches(updated);
      await AsyncStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    } catch (error) {
      // Silently fail
    }
  };

  const performSearch = async (searchQuery: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await searchPosts(searchQuery, 1, 20);
      setResults(response.data);
      saveRecentSearch(searchQuery);
    } catch (err) {
      setError('Failed to search');
    } finally {
      setLoading(false);
    }
  };

  const handleRecentSearchPress = (search: string) => {
    setQuery(search);
  };

  const navigateToPost = (postId: number) => {
    navigation.navigate('PostDetail', { postId });
  };

  const renderRecentSearches = () => (
    <View style={styles.recentContainer}>
      <Text style={[styles.recentTitle, { color: theme.colors.text, fontSize: 16 * scale }]}>
        {t('recent_searches')}
      </Text>
      {recentSearches.map((search, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.recentItem, { borderBottomColor: theme.colors.border }]}
          onPress={() => handleRecentSearchPress(search)}
        >
          <Text style={[styles.recentText, { color: theme.colors.textSecondary, fontSize: 14 * scale }]}>
            {search}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Search Input */}
      <View style={[styles.searchContainer, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <Text style={[styles.searchIcon, { color: theme.colors.textMuted }]}>{'\u{1F50D}'}</Text>
        <TextInput
          style={[styles.searchInput, { color: theme.colors.text, fontSize: 15 * scale }]}
          value={query}
          onChangeText={setQuery}
          placeholder={t('search_placeholder')}
          placeholderTextColor={theme.colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : error ? (
        <ErrorView message={error} onRetry={() => performSearch(debouncedQuery)} />
      ) : query.trim().length === 0 ? (
        renderRecentSearches()
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard post={item} onPress={() => navigateToPost(item.id)} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: theme.colors.textMuted, fontSize: 14 * scale }]}>
                {t('no_results')}
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    height: 48,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recentContainer: {
    padding: 16,
  },
  recentTitle: {
    fontWeight: '700',
    marginBottom: 12,
  },
  recentItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  recentText: {
    fontWeight: '400',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontWeight: '500',
  },
});
