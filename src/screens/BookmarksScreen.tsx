import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { useBookmarks } from '@/hooks/useBookmarks';
import { fetchPost } from '@/services/api';
import { Post } from '@/types';
import { PostCard } from '@/components/news/PostCard';

export const BookmarksScreen: React.FC = () => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { bookmarks, removeBookmark, loading: bookmarksLoading } = useBookmarks();

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadBookmarkedPosts();
  }, [bookmarks]);

  const loadBookmarkedPosts = async () => {
    if (bookmarksLoading) return;
    setLoading(true);
    try {
      const postPromises = bookmarks.map((id) => fetchPost(id).catch(() => null));
      const results = await Promise.all(postPromises);
      setPosts(results.filter((p): p is Post => p !== null));
    } catch (error) {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId: number) => {
    await removeBookmark(postId);
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const navigateToPost = (postId: number) => {
    navigation.navigate('PostDetail', { postId });
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (posts.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.background }]}>
        <Text style={[styles.emptyIcon, { color: theme.colors.textMuted }]}>{'\u2606'}</Text>
        <Text style={[styles.emptyText, { color: theme.colors.textMuted, fontSize: 16 * scale }]}>
          {t('no_bookmarks')}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <View style={styles.cardWrapper}>
              <PostCard post={item} onPress={() => navigateToPost(item.id)} />
            </View>
            <TouchableOpacity
              style={[styles.deleteButton, { backgroundColor: theme.colors.error }]}
              onPress={() => handleDelete(item.id)}
            >
              <Text style={styles.deleteText}>X</Text>
            </TouchableOpacity>
          </View>
        )}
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontWeight: '500',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardWrapper: {
    flex: 1,
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  deleteText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});
