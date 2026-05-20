import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { Post } from '@/types';

interface BreakingNewsTickerProps {
  posts: Post[];
  onPress?: (postId: number) => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const BreakingNewsTicker: React.FC<BreakingNewsTickerProps> = ({
  posts,
  onPress,
}) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const scrollX = useRef(new Animated.Value(0)).current;

  const totalWidth = posts.length * SCREEN_WIDTH;

  useEffect(() => {
    if (posts.length === 0) return;

    const animation = Animated.loop(
      Animated.timing(scrollX, {
        toValue: -totalWidth,
        duration: posts.length * 8000,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [posts, totalWidth, scrollX]);

  if (posts.length === 0) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={[styles.badge, { backgroundColor: theme.colors.primary }]}>
        <Text style={[styles.badgeText, { fontSize: 10 * scale }]}>
          {t('breaking')}
        </Text>
      </View>
      <View style={styles.tickerContainer}>
        <Animated.View
          style={[
            styles.tickerContent,
            { transform: [{ translateX: scrollX }] },
          ]}
        >
          {posts.concat(posts).map((post, index) => (
            <TouchableOpacity
              key={`${post.id}-${index}`}
              style={[styles.tickerItem, { width: SCREEN_WIDTH - 100 }]}
              onPress={() => onPress?.(post.id)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.tickerText,
                  { color: theme.colors.text, fontSize: 13 * scale },
                ]}
                numberOfLines={1}
              >
                {post.title.rendered}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    overflow: 'hidden',
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    marginLeft: 4,
    zIndex: 1,
  },
  badgeText: {
    color: '#ffffff',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  tickerContainer: {
    flex: 1,
    overflow: 'hidden',
    marginLeft: 8,
  },
  tickerContent: {
    flexDirection: 'row',
  },
  tickerItem: {
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  tickerText: {
    fontWeight: '500',
  },
});
