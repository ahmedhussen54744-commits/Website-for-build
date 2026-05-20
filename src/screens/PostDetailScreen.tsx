import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { fetchPost, fetchPostsByCategory, fetchAuthor, fetchTags } from '@/services/api';
import { Post, Author, Tag } from '@/types';
import { ReadingProgressBar } from '@/components/news/ReadingProgressBar';
import { ShareButtons } from '@/components/news/ShareButtons';
import { LikeBookmarkBar } from '@/components/news/LikeBookmarkBar';
import { AuthorBox } from '@/components/news/AuthorBox';
import { PostCard } from '@/components/news/PostCard';
import { AdSlot } from '@/components/common/AdSlot';
import { ErrorView } from '@/components/common/ErrorView';
import RenderHtml from 'react-native-render-html';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const PostDetailScreen: React.FC = () => {
  const route = useRoute<any>();
  const { postId } = route.params;
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();

  const [post, setPost] = useState<Post | null>(null);
  const [author, setAuthor] = useState<Author | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [imageZoomUri, setImageZoomUri] = useState<string | null>(null);
  const [heroImageUrl, setHeroImageUrl] = useState<string | null>(null);

  useEffect(() => {
    loadPost();
  }, [postId]);

  const loadPost = async () => {
    setLoading(true);
    setError(null);
    try {
      const postData = await fetchPost(postId);
      setPost(postData);

      // Extract hero image from _embedded data
      const embeddedMedia = postData._embedded?.['wp:featuredmedia']?.[0];
      if (embeddedMedia?.source_url) {
        setHeroImageUrl(embeddedMedia.source_url);
      }

      // Load tags
      if (postData.tags.length > 0) {
        try {
          const tagData = await fetchTags(postData.tags);
          setTags(tagData);
        } catch (e) {
          // Tags are non-critical, continue without them
        }
      }

      // Load author
      if (postData.author) {
        try {
          const authorData = await fetchAuthor(postData.author);
          setAuthor(authorData);
        } catch (e) {
          // Author is non-critical
        }
      }

      // Load related posts
      if (postData.categories.length > 0) {
        try {
          const related = await fetchPostsByCategory(postData.categories[0], 1, 3);
          setRelatedPosts(related.data.filter((p) => p.id !== postId));
        } catch (e) {
          // Related posts are non-critical
        }
      }
    } catch (err) {
      setError('Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const scrollPercentage =
      contentOffset.y / (contentSize.height - layoutMeasurement.height);
    setProgress(Math.max(0, Math.min(1, scrollPercentage)));
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const estimateReadingTime = (content: string): number => {
    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / 200));
  };

  if (error) {
    return <ErrorView message={error} onRetry={loadPost} />;
  }

  if (loading || !post) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const postUrl = `https://infobd.online/?p=${post.id}`;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ReadingProgressBar progress={progress} />
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image */}
        {heroImageUrl && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setImageZoomUri(heroImageUrl)}
          >
            <View style={styles.heroContainer}>
              <Image
                source={{ uri: heroImageUrl }}
                style={styles.heroImage}
                resizeMode="cover"
              />
              <View style={[styles.categoryOverlay, { backgroundColor: theme.colors.primary }]}>
                <Text style={[styles.categoryText, { fontSize: 11 * scale }]}>
                  {t('news')}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}

        <View style={styles.contentContainer}>
          {/* Title */}
          <Text style={[styles.title, { color: theme.colors.text, fontSize: 22 * scale }]}>
            {post.title.rendered}
          </Text>

          {/* Meta Row */}
          <View style={styles.metaRow}>
            {author && (
              <View style={styles.authorMeta}>
                <Image
                  source={{ uri: author.avatar_urls['48'] }}
                  style={styles.authorAvatar}
                />
                <Text style={[styles.metaText, { color: theme.colors.textSecondary, fontSize: 12 * scale }]}>
                  {author.name}
                </Text>
              </View>
            )}
            <Text style={[styles.metaText, { color: theme.colors.textMuted, fontSize: 11 * scale }]}>
              {formatDate(post.date)}
            </Text>
            <Text style={[styles.metaText, { color: theme.colors.textMuted, fontSize: 11 * scale }]}>
              {estimateReadingTime(post.content.rendered)} min read
            </Text>
            <Text style={[styles.metaText, { color: theme.colors.textMuted, fontSize: 11 * scale }]}>
              {post.meta._infobd_views} views
            </Text>
          </View>

          {/* HTML Content */}
          <View style={styles.htmlContent}>
            <RenderHtml
              contentWidth={SCREEN_WIDTH - 32}
              source={{ html: post.content.rendered }}
              baseStyle={{
                color: theme.colors.text,
                fontSize: 15 * scale,
                lineHeight: 24 * scale,
              }}
              tagsStyles={{
                p: { marginBottom: 12 },
                a: { color: theme.colors.secondary },
                img: { borderRadius: 8 },
                h2: { color: theme.colors.text, fontSize: 20 * scale, fontWeight: '700' },
                h3: { color: theme.colors.text, fontSize: 18 * scale, fontWeight: '600' },
              }}
            />
          </View>

          {/* Ad Slot */}
          <AdSlot size="rectangle" />

          {/* Tags */}
          {tags.length > 0 && (
            <View style={styles.tagsRow}>
              {tags.map((tag) => (
                <View
                  key={tag.id}
                  style={[styles.tag, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
                >
                  <Text style={[styles.tagText, { color: theme.colors.textSecondary, fontSize: 11 * scale }]}>
                    #{tag.name}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Share Buttons */}
          <ShareButtons title={post.title.rendered} url={postUrl} />

          {/* Like & Bookmark Bar */}
          <LikeBookmarkBar postId={post.id} initialLikes={post.meta._infobd_likes} />

          {/* Author Box */}
          {author && (
            <AuthorBox
              author={{
                name: author.name,
                description: author.description,
                avatar_url: author.avatar_urls['96'],
              }}
            />
          )}

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <View style={styles.relatedSection}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text, fontSize: 18 * scale }]}>
                {t('related_posts')}
              </Text>
              {relatedPosts.map((related) => (
                <PostCard
                  key={related.id}
                  post={related}
                  onPress={() => {}}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Image Zoom Modal */}
      <Modal
        visible={imageZoomUri !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setImageZoomUri(null)}
      >
        <TouchableOpacity
          style={styles.zoomOverlay}
          activeOpacity={1}
          onPress={() => setImageZoomUri(null)}
        >
          {imageZoomUri && (
            <Image
              source={{ uri: imageZoomUri }}
              style={styles.zoomImage}
              resizeMode="contain"
            />
          )}
        </TouchableOpacity>
      </Modal>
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
  heroContainer: {
    position: 'relative',
    width: '100%',
    height: 240,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  categoryOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    color: '#ffffff',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontWeight: '700',
    lineHeight: 30,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  authorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  authorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  metaText: {
    fontWeight: '400',
  },
  htmlContent: {
    marginBottom: 16,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 12,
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
  relatedSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontWeight: '700',
    marginBottom: 12,
  },
  zoomOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
  },
});
