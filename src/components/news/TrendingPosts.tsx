import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { Post } from '@/types';

interface TrendingPostsProps {
  posts: Post[];
  onPress: (postId: number) => void;
}

const CARD_WIDTH = Dimensions.get('window').width * 0.6;

export const TrendingPosts: React.FC<TrendingPostsProps> = ({ posts, onPress }) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      {posts.map((post, index) => (
        <TouchableOpacity
          key={post.id}
          style={[
            styles.card,
            {
              width: CARD_WIDTH,
              backgroundColor: theme.colors.card,
              ...theme.shadows.md,
            },
          ]}
          onPress={() => onPress(post.id)}
          activeOpacity={0.8}
        >
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: `https://infobd.online/wp-json/wp/v2/media/${post.featured_media}` }}
              style={styles.thumbnail}
              resizeMode="cover"
            />
            <View style={[styles.numberBadge, { backgroundColor: theme.colors.primary }]}>
              <Text style={styles.numberText}>{index + 1}</Text>
            </View>
          </View>
          <View style={styles.content}>
            <Text
              style={[styles.title, { color: theme.colors.text, fontSize: 14 * scale }]}
              numberOfLines={2}
            >
              {post.title.rendered}
            </Text>
            <Text style={[styles.views, { color: theme.colors.textMuted, fontSize: 11 * scale }]}>
              {post.meta._infobd_views} views
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  card: {
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 120,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  numberBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  content: {
    padding: 12,
  },
  title: {
    fontWeight: '600',
    marginBottom: 4,
  },
  views: {
    marginTop: 4,
  },
});
