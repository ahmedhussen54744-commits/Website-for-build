import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
  onPress: () => void;
  categoryName?: string;
  categoryColor?: string;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onPress,
  categoryName,
  categoryColor = '#ff2d55',
}) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const estimateReadingTime = (content: string): number => {
    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / 200));
  };

  const thumbnailUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.colors.card, ...theme.shadows.sm }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {thumbnailUrl && (
        <Image
          source={{ uri: thumbnailUrl }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
      )}
      <View style={styles.content}>
        {categoryName && (
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor + '20' }]}>
            <Text style={[styles.categoryText, { color: categoryColor, fontSize: 10 * scale }]}>
              {categoryName}
            </Text>
          </View>
        )}
        <Text
          style={[styles.title, { color: theme.colors.text, fontSize: 14 * scale }]}
          numberOfLines={2}
        >
          {post.title.rendered}
        </Text>
        <Text
          style={[styles.excerpt, { color: theme.colors.textSecondary, fontSize: 12 * scale }]}
          numberOfLines={2}
        >
          {post.excerpt.rendered.replace(/<[^>]*>/g, '')}
        </Text>
        <View style={styles.meta}>
          <Text style={[styles.metaText, { color: theme.colors.textMuted, fontSize: 10 * scale }]}>
            {formatDate(post.date)}
          </Text>
          <Text style={[styles.metaText, { color: theme.colors.textMuted, fontSize: 10 * scale }]}>
            {estimateReadingTime(post.content.rendered)} min
          </Text>
          <Text style={[styles.metaText, { color: theme.colors.textMuted, fontSize: 10 * scale }]}>
            {post.meta._infobd_views} views
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  content: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  categoryText: {
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  title: {
    fontWeight: '600',
    lineHeight: 20,
  },
  excerpt: {
    marginTop: 2,
    lineHeight: 16,
  },
  meta: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 8,
  },
  metaText: {
    fontWeight: '400',
  },
});
